// Package wayfinder writes Wayfinder's TypeScript for a set of routes, byte
// for byte as PHP Wayfinder writes it for the same route data.
package wayfinder

import (
	"bytes"
	_ "embed"
	"regexp"
	"strings"
	"unicode"
	"unicode/utf8"

	"golang.org/x/text/cases"
	"golang.org/x/text/language"
)

// Helper is the runtime module written to wayfinder/index.ts, the same file
// that PHP Wayfinder ships.
//
//go:embed resources/wayfinder.ts
var Helper string

// reserved are the JavaScript words that can't name a const.
var reserved = map[string]bool{
	"await": true, "break": true, "case": true, "catch": true, "class": true,
	"const": true, "continue": true, "debugger": true, "default": true,
	"delete": true, "do": true, "else": true, "enum": true, "export": true,
	"extends": true, "false": true, "finally": true, "for": true,
	"function": true, "if": true, "implements": true, "import": true,
	"in": true, "instanceof": true, "interface": true, "let": true,
	"new": true, "null": true, "package": true, "private": true,
	"protected": true, "public": true, "return": true, "static": true,
	"super": true, "switch": true, "this": true, "throw": true, "true": true,
	"try": true, "typeof": true, "var": true, "void": true, "while": true,
	"with": true, "yield": true,
}

// SafeMethod returns name as a valid JavaScript identifier, as PHP Wayfinder's
// TypeScript::safeMethod does, using suffix for reserved words.
func SafeMethod(name, suffix string) string {
	method := strings.Map(func(r rune) rune {
		if unicode.IsLetter(r) || unicode.Is(unicode.Nd, r) || r == '_' || r == '$' || r == '-' {
			return r
		}

		return '_'
	}, name)
	if strings.Contains(method, "-") {
		method = camel(method)
	}

	suffix = strings.ToLower(suffix)
	if reserved[method] {
		return method + upperFirst(suffix)
	}
	if method == "" || !startsIdentifier(method[0]) {
		return suffix + method
	}

	return method
}

func startsIdentifier(c byte) bool {
	return c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c == '_' || c == '$'
}

// camel matches Laravel's Str::camel, which splits words on dashes,
// underscores, and spaces.
func camel(value string) string {
	words := strings.FieldsFunc(value, func(r rune) bool {
		return r == '-' || r == '_' || unicode.IsSpace(r)
	})
	for i, word := range words {
		words[i] = upperFirst(word)
	}

	return lowerFirst(strings.Join(words, ""))
}

// upperFirst matches PHP's mb_ucfirst, whose full case mapping turns ß into
// Ss, which unicode.ToTitle can't.
func upperFirst(s string) string {
	if s == "" {
		return s
	}
	if c := s[0]; c < utf8.RuneSelf {
		return strings.ToUpper(s[:1]) + s[1:]
	}

	_, size := utf8.DecodeRuneInString(s)

	return cases.Title(language.Und, cases.NoLower).String(s[:size]) + s[size:]
}

// lowerFirst matches PHP's mb_lcfirst, which uses full case mapping.
func lowerFirst(s string) string {
	if s == "" {
		return s
	}
	if c := s[0]; c < utf8.RuneSelf {
		return strings.ToLower(s[:1]) + s[1:]
	}

	_, size := utf8.DecodeRuneInString(s)

	return cases.Lower(language.Und).String(s[:size]) + s[size:]
}

// numeric matches what PHP's is_numeric accepts.
var numeric = regexp.MustCompile(`^[ \t\n\r\v\f]*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?[ \t\n\r\v\f]*$`)

// QuoteIfNeeded quotes an object key that starts with a digit unless the
// whole key is a number.
func QuoteIfNeeded(name string) string {
	if numeric.MatchString(name) || name == "" || name[0] < '0' || name[0] > '9' {
		return name
	}

	return `"` + name + `"`
}

// PCRE's \s, which also matches a vertical tab, unlike Go's.
const space = `[\t\n\v\f\r ]`

var collapsible = []*regexp.Regexp{
	regexp.MustCompile(`\.url\(` + space + `*args,` + space + `+\{`),
	regexp.MustCompile(`\.url\(` + space + `*args,` + space + `+options` + space + `*\)`),
	regexp.MustCompile(`\.url\(` + space + `*options` + space + `*\)`),
	regexp.MustCompile(`\(` + space + `+\{`),
	regexp.MustCompile(`\}` + space + `+\)`),
}

// tidy are the literal replacements CleanUp makes last, in order.
var tidy = [][2]string{
	{" ,", ","},
	{"[ ", "["},
	{", }", " }"},
	{"} )", "})"},
	{" )", ")"},
	{"( ", "("},
	{"\n +", " +"},
	{"})\n/**", "})\n\n/**"},
	{"}\n/**", "}\n\n/**"},
}

// CleanUp formats generated TypeScript as PHP Wayfinder's TypeScript::cleanUp
// does, collapsing argument lists and re-indenting by brace depth.
func CleanUp(view string) string {
	var c cleaner

	return string(c.clean([]string{view}))
}

// A cleaner runs CleanUp on one file after another, reusing its buffers, so
// cleaning a file allocates almost nothing.
type cleaner struct {
	a, b, scratch []byte
	matches       [][2]int
}

// clean joins pieces with newlines and cleans them up. The result is valid
// until the next call.
func (c *cleaner) clean(pieces []string) []byte {
	c.a = c.a[:0]
	for i, piece := range pieces {
		if i > 0 {
			c.a = append(c.a, '\n')
		}
		c.a = append(c.a, piece...)
	}

	// Each match replaces its first occurrence in the text edited so far, as
	// PHP's str_replace loop does, so the matches are read from the original.
	c.matches = balancedArguments(c.matches[:0], c.a)
	for _, pattern := range collapsible {
		for _, loc := range pattern.FindAllIndex(c.a, -1) {
			c.matches = append(c.matches, [2]int{loc[0], loc[1]})
		}
	}
	c.b = append(c.b[:0], c.a...)
	for _, match := range c.matches {
		old := c.a[match[0]:match[1]]
		c.scratch = collapseSpace(c.scratch[:0], old)
		if !bytes.Equal(c.scratch, old) {
			c.b = replaceFirst(c.b, old, c.scratch)
		}
	}
	c.a, c.b = c.b, c.a

	c.pass(reindent)
	c.pass(func(dst, src []byte) []byte { return replaceRuns(dst, src, "=> {\n", '\n', "=> {\n") })
	c.pass(func(dst, src []byte) []byte {
		return replaceSpaceBefore(dst, src, ".replace", "\n            .replace")
	})
	c.pass(func(dst, src []byte) []byte {
		return replaceSpaceBefore(dst, src, "+ queryParams(options)", " + queryParams(options)")
	})
	c.pass(func(dst, src []byte) []byte { return replaceRuns(dst, src, "\n\n", '\n', "\n\n") })
	for _, pair := range tidy {
		c.pass(func(dst, src []byte) []byte { return replaceAll(dst, src, pair[0], pair[1]) })
	}

	return c.a
}

// pass rewrites the text in a into b with f, then swaps the buffers.
func (c *cleaner) pass(f func(dst, src []byte) []byte) {
	c.b = f(c.b[:0], c.a)
	c.a, c.b = c.b, c.a
}

// isSpace reports whether c is in PCRE's \s.
func isSpace(c byte) bool {
	return c == ' ' || c >= '\t' && c <= '\r'
}

// collapseSpace appends s to dst with each run of \s replaced by one space.
func collapseSpace(dst, s []byte) []byte {
	for i := 0; i < len(s); i++ {
		if !isSpace(s[i]) {
			dst = append(dst, s[i])
			continue
		}
		dst = append(dst, ' ')
		for i+1 < len(s) && isSpace(s[i+1]) {
			i++
		}
	}

	return dst
}

// replaceFirst replaces the first old in buf with a replacement that is no
// longer, in place, as strings.Replace(s, old, replacement, 1) would.
func replaceFirst(buf, old, replacement []byte) []byte {
	at := bytes.Index(buf, old)
	if at < 0 {
		return buf
	}
	copy(buf[at:], replacement)
	copy(buf[at+len(replacement):], buf[at+len(old):])

	return buf[:len(buf)-len(old)+len(replacement)]
}

// replaceAll appends src to dst with every old replaced, as
// strings.ReplaceAll does for a non-empty old.
func replaceAll(dst, src []byte, old, replacement string) []byte {
	for {
		at := bytes.Index(src, []byte(old))
		if at < 0 {
			return append(dst, src...)
		}
		dst = append(dst, src[:at]...)
		dst = append(dst, replacement...)
		src = src[at+len(old):]
	}
}

// replaceRuns appends s to dst with each prefix followed by one or more c
// replaced, as the pattern prefix c+ would. The prefix must end in c.
func replaceRuns(dst, s []byte, prefix string, c byte, replacement string) []byte {
	last := 0
	for from := 0; ; {
		at := bytes.Index(s[from:], []byte(prefix))
		if at < 0 {
			break
		}
		start := from + at
		end := start + len(prefix)
		if end >= len(s) || s[end] != c {
			from = start + 1
			continue
		}
		for end < len(s) && s[end] == c {
			end++
		}
		dst = append(dst, s[last:start]...)
		dst = append(dst, replacement...)
		last, from = end, end
	}

	return append(dst, s[last:]...)
}

// replaceSpaceBefore appends s to dst with each run of \s followed by suffix,
// and the suffix, replaced, as the pattern \s+suffix would.
func replaceSpaceBefore(dst, s []byte, suffix, replacement string) []byte {
	last := 0
	for from := 0; ; {
		at := bytes.Index(s[from:], []byte(suffix))
		if at < 0 {
			break
		}
		end := from + at
		start := end
		for start > last && isSpace(s[start-1]) {
			start--
		}
		from = end + len(suffix)
		if start == end {
			continue
		}
		dst = append(dst, s[last:start]...)
		dst = append(dst, replacement...)
		last = from
	}

	return append(dst, s[last:]...)
}

// balancedArguments appends the bounds of each balanced parenthesized group
// after " = ", as PHP Wayfinder's recursive pattern
// / = (\((?:[^()]++|(?1))*\))/ captures.
func balancedArguments(found [][2]int, view []byte) [][2]int {
	for from := 0; ; {
		at := bytes.Index(view[from:], []byte(" = ("))
		if at < 0 {
			return found
		}

		open := from + at + len(" = ")
		closing := closingParen(view, open)
		if closing < 0 {
			from += at + 1
			continue
		}

		found = append(found, [2]int{open, closing + 1})
		from = closing + 1
	}
}

// closingParen returns the index of the parenthesis that closes the one at
// open, or -1 if it is never closed.
func closingParen(s []byte, open int) int {
	depth := 0
	for i := open; i < len(s); i++ {
		switch s[i] {
		case '(':
			depth++
		case ')':
			depth--
			if depth == 0 {
				return i
			}
		}
	}

	return -1
}

// reindent appends view to dst with every line trimmed and indented by four
// spaces per open brace or bracket.
func reindent(dst, view []byte) []byte {
	depth := 0
	for {
		line, rest, more := bytes.Cut(view, []byte("\n"))
		line = bytes.Trim(line, " \t\n\r\x00\x0B")
		if len(line) > 0 {
			if line[0] == '}' || line[0] == ']' {
				depth--
			}
			for range max(depth, 0) * 4 {
				dst = append(dst, ' ')
			}
			dst = append(dst, line...)
			if last := line[len(line)-1]; last == '{' || last == '[' {
				depth++
			}
		}
		if !more {
			return dst
		}
		dst = append(dst, '\n')
		view = rest
	}
}
