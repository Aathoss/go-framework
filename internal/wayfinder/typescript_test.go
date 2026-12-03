package wayfinder

import (
	"regexp"
	"strings"
	"testing"
)

// The expected values come from running PHP Wayfinder's TypeScript class.
func TestSafeMethodMatchesPHPWayfinder(t *testing.T) {
	tests := []struct{ name, suffix, want string }{
		{"delete", "Method", "deleteMethod"},
		{"default", "Param", "defaultParam"},
		{"404", "Method", "method404"},
		{"2fa", "Method", "method2fa"},
		{"", "Method", "method"},
		{"invalid#js@name", "Method", "invalid_js_name"},
		{"my-package::store", "Method", "myPackageStore"},
		{"snake_case-x", "Method", "snakeCaseX"},
		{"ação", "Method", "ação"},
		{"a-ßb", "Method", "aSsb"},
		{"x-ﬁ", "Method", "xFi"},
		{"İ-x", "Method", "i̇X"},
		{"$ok", "Method", "$ok"},
		{"StudlyCase", "Param", "StudlyCase"},
	}
	for _, test := range tests {
		if got := SafeMethod(test.name, test.suffix); got != test.want {
			t.Errorf("SafeMethod(%q, %q) = %q, want %q", test.name, test.suffix, got, test.want)
		}
	}
}

func TestQuoteIfNeededQuotesKeysStartingWithADigit(t *testing.T) {
	tests := map[string]string{
		"404":   "404",
		"1.5e3": "1.5e3",
		" 12 ":  " 12 ",
		"2fa":   `"2fa"`,
		"0x1A":  `"0x1A"`,
		"index": "index",
	}
	for name, want := range tests {
		if got := QuoteIfNeeded(name); got != want {
			t.Errorf("QuoteIfNeeded(%q) = %q, want %q", name, got, want)
		}
	}
}

func TestCleanUpCollapsesArgumentsWithNestedParentheses(t *testing.T) {
	view := strings.Join([]string{
		"export const show = (",
		"    args: { project: import('@/types').Key<'Project', string> } | [project: string],",
		"    options?: RouteQueryOptions,",
		"): RouteDefinition<'get'> => ({",
		"    url: show.url(args, options),",
		"    method: 'get',",
		"})",
	}, "\n")

	want := strings.Join([]string{
		"export const show = (args: { project: import('@/types').Key<'Project', string> } | [project: string], options?: RouteQueryOptions,): RouteDefinition<'get'> => ({",
		"    url: show.url(args, options),",
		"    method: 'get',",
		"})",
	}, "\n")

	if got := CleanUp(view); got != want {
		t.Errorf("CleanUp returned:\n%s\nwant:\n%s", got, want)
	}
}

// PHP's replacement array repeats the "( " key, so it collapses one space.
func TestCleanUpCollapsesOneSpaceAfterAnOpeningParenthesis(t *testing.T) {
	if got, want := CleanUp("f(  a)"), "f( a)"; got != want {
		t.Errorf("CleanUp(%q) = %q, want %q", "f(  a)", got, want)
	}
}

func TestXXH128MatchesPHP(t *testing.T) {
	if got, want := xxh128("/posts"), "88da506a8a73ca0fbbd688049b7198ad"; got != want {
		t.Errorf("xxh128(/posts) = %s, want %s", got, want)
	}
}

// cleanUpWithRegexps is CleanUp written with the patterns of PHP Wayfinder's
// TypeScript::cleanUp, which CleanUp's scanners must match.
func cleanUpWithRegexps(view string) string {
	whitespace := regexp.MustCompile(space + `+`)
	var matches []string
	for _, bounds := range balancedArguments(nil, []byte(view)) {
		matches = append(matches, view[bounds[0]:bounds[1]])
	}
	for _, pattern := range collapsible {
		matches = append(matches, pattern.FindAllString(view, -1)...)
	}
	for _, match := range matches {
		view = strings.Replace(view, match, whitespace.ReplaceAllLiteralString(match, " "), 1)
	}

	lines := strings.Split(view, "\n")
	depth := 0
	for i, line := range lines {
		line = strings.Trim(line, " \t\n\r\x00\x0B")
		if line != "" && (line[0] == '}' || line[0] == ']') {
			depth--
		}
		if line != "" {
			lines[i] = strings.Repeat(" ", max(depth, 0)*4) + line
			if last := line[len(line)-1]; last == '{' || last == '[' {
				depth++
			}
		} else {
			lines[i] = line
		}
	}
	view = strings.Join(lines, "\n")
	view = regexp.MustCompile(`=> \{\n{2,}`).ReplaceAllLiteralString(view, "=> {\n")
	view = regexp.MustCompile(space+`+\.replace`).ReplaceAllLiteralString(view, "\n            .replace")
	view = regexp.MustCompile(space+`+\+ queryParams\(options\)`).ReplaceAllLiteralString(view, " + queryParams(options)")
	view = regexp.MustCompile(`\n{3,}`).ReplaceAllLiteralString(view, "\n\n")
	for _, pair := range tidy {
		view = strings.ReplaceAll(view, pair[0], pair[1])
	}

	return view
}

func FuzzCleanUpMatchesItsPatterns(f *testing.F) {
	for _, seed := range []string{
		"show.url = (args: {\n    post: string\n}, options?: RouteQueryOptions) => {\n\n\n    return show.definition.url\n\t\v.replace('{post}', x)\n  \n + queryParams(options)\n}\n/**",
		"x.url(\n  args,\n  {\n a }\n )\n=> {\n\n\n\n\n\n.replace .replace\t\t+ queryParams(options)+ queryParams(options)",
		"( \f{ } \r) = (a(b)c) = (unclosed",
		"\n\n\n\n => {\n\n  x.url( options )",
	} {
		f.Add(seed)
	}
	var reused cleaner
	f.Fuzz(func(t *testing.T, view string) {
		want := cleanUpWithRegexps(view)
		if got := CleanUp(view); got != want {
			t.Errorf("CleanUp(%q) =\n%q\nwant\n%q", view, got, want)
		}
		// A reused cleaner must not carry text over from the file before.
		if got := string(reused.clean([]string{view})); got != want {
			t.Errorf("a reused cleaner returned\n%q\nwant\n%q", got, want)
		}
	})
}
