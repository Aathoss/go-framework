package wayfinder

import (
	"slices"
	"strconv"
	"strings"
)

// These functions write exactly what PHP Wayfinder's Blade templates render,
// since CleanUp's output depends on their whitespace.

// view holds the variables a method template sees.
type view struct {
	controller string
	see        string
	// method names the const being written. docMethod, when set, names the
	// method in the @see tag instead.
	method    string
	docMethod string
	invokable bool
	export    bool
	path      string
	line      int
	params    []Parameter
	verbs     []string
	uri       string
	withForm  bool
	names     argNames
}

// argNames are the generated functions' argument names, which change when
// the method itself has one of them, as PHP Wayfinder's safeParamNames does.
type argNames struct {
	args, options, parsedArgs string
}

func namesFor(method string) argNames {
	pick := func(name, renamed string) string {
		if method == name {
			return renamed
		}

		return name
	}

	return argNames{pick("args", "routeArgs"), pick("options", "routeOptions"), pick("parsedArgs", "routeParsedArgs")}
}

func (v *view) allOptional() bool {
	for _, p := range v.params {
		if !p.Optional {
			return false
		}
	}

	return true
}

// when returns s if condition holds, as Laravel's when() helper does.
func when(condition bool, s string) string {
	if condition {
		return s
	}

	return ""
}

func (v *view) docblock(w *strings.Builder) {
	w.WriteString("/**")
	if v.see != "" {
		w.WriteString("\n * @see " + v.see)
	} else if !strings.Contains(v.controller, `\Closure`) {
		method := v.method
		if v.docMethod != "" {
			method = v.docMethod
		}
		if v.invokable {
			method = "__invoke"
		}
		w.WriteString("\n * @see " + v.controller + "::" + method)
	}
	w.WriteString("\n * @see " + v.path + ":" + strconv.Itoa(v.line) + "\n")
	for _, p := range v.params {
		if p.Default != nil {
			w.WriteString(" * @param " + p.Name + " - Default: " + jsString(*p.Default, true) + "\n")
		}
	}
	w.WriteString(" * @route " + v.uri + "\n */\n")
}

func (v *view) functionArguments(w *strings.Builder) {
	if len(v.params) > 0 {
		all := v.allOptional()
		w.WriteString(v.names.args + when(all, "?") + ": {\n    ")
		for _, p := range v.params {
			w.WriteString("        " + htmlEscaper.Replace(p.Name) + when(p.Optional, "?") + ": " + p.Types + "\n        ")
			if p.Key != "" {
				w.WriteString("            | { " + p.Key + ": " + p.Types + " }\n        ")
			}
			w.WriteString(",\n    ")
		}
		w.WriteString("}\n\n| [\n    ")
		for i, p := range v.params {
			w.WriteString("        " + htmlEscaper.Replace(SafeMethod(p.Name, "Param")) + ": " + p.Types + "\n        ")
			if p.Key != "" {
				w.WriteString("            | { " + p.Key + ": " + p.Types + " }\n         ")
			}
			w.WriteString("        " + when(i < len(v.params)-1, ", ") + "\n    ")
		}
		w.WriteString("]\n\n")
		if len(v.params) == 1 {
			first := v.params[0]
			w.WriteString(" | " + first.Types + "\n    ")
			if first.Key != "" {
				w.WriteString(" | { " + first.Key + ": " + first.Types + " }")
			}
		}
		w.WriteString(",\n")
	}
	w.WriteString(v.names.options + "?: RouteQueryOptions\n")
}

// signature writes "(<arguments>)", the parameter list of a generated
// function.
func (v *view) signature(w *strings.Builder) {
	w.WriteByte('(')
	v.functionArguments(w)
	w.WriteByte(')')
}

// urlArgs is what a generated function passes on to the url function.
func (v *view) urlArgs() string {
	return when(len(v.params) > 0, v.names.args+", ")
}

func (v *view) render(w *strings.Builder) {
	n := v.names
	m := v.method
	first := v.verbs[0]

	v.docblock(w)
	w.WriteString(when(v.export, "export ") + "const " + m + " = ")
	v.signature(w)
	w.WriteString(": RouteDefinition<" + jsString(first, true) + "> => ({\n    url: " + m + ".url(" + v.urlArgs() + n.options + "),\n    method: " + jsString(first, true) + ",\n})\n\n")

	verbs := jsonList(v.verbs)
	w.WriteString(m + ".definition = {\n    methods: " + verbs + ",\n    url: " + v.uri + ",\n} satisfies RouteDefinition<" + verbs + ">\n\n")

	v.docblock(w)
	w.WriteString(m + ".url = ")
	v.signature(w)
	w.WriteString(" => {\n")
	v.urlBody(w)

	for _, verb := range v.verbs {
		v.docblock(w)
		w.WriteString(m + "." + verb + " = ")
		v.signature(w)
		w.WriteString(": RouteDefinition<" + jsString(verb, true) + "> => ({\n    url: " + m + ".url(" + v.urlArgs() + n.options + "),\n    method: " + jsString(verb, true) + ",\n})\n")
	}
	w.WriteString("\n")

	if v.withForm {
		v.form(w)
	}
}

func (v *view) urlBody(w *strings.Builder) {
	n := v.names
	params := v.params

	if len(params) == 1 {
		first := params[0]
		w.WriteString("    if (typeof " + n.args + " === 'string' || typeof " + n.args + " === 'number') {\n        " + n.args + " = { " + first.Name + ": " + n.args + " }\n    }\n\n    ")
		if first.Key != "" {
			w.WriteString("        if (typeof " + n.args + " === 'object' && !Array.isArray(" + n.args + ") && " + jsString(first.Key, true) + " in " + n.args + ") {\n            " + n.args + " = { " + first.Name + ": " + n.args + "." + first.Key + " }\n        }\n    ")
		}
	}
	w.WriteString("\n")

	if len(params) > 0 {
		w.WriteString("    if (Array.isArray(" + n.args + ")) {\n        " + n.args + " = {\n        ")
		for i, p := range params {
			w.WriteString("            " + p.Name + ": " + n.args + "[" + strconv.Itoa(i) + "],\n        ")
		}
		w.WriteString("        }\n    }\n\n    " + n.args + " = applyUrlDefaults(" + n.args + ")\n")
	}
	w.WriteString("\n")

	if slices.ContainsFunc(params, func(p Parameter) bool { return p.Optional }) {
		w.WriteString("    validateParameters(" + n.args + ", [\n    ")
		for _, p := range params {
			if p.Optional {
				w.WriteString("        \"" + p.Name + "\",\n    ")
			}
		}
		w.WriteString("    ])\n")
	}
	w.WriteString("\n")

	if len(params) > 0 {
		optional := when(v.allOptional(), "?")
		w.WriteString("    const " + n.parsedArgs + " = {\n    ")
		for _, p := range params {
			w.WriteString("        ")
			fallback := ""
			if p.Default != nil {
				fallback = jsString(*p.Default, true)
			}
			if p.Key != "" {
				w.WriteString("            " + p.Name + ": " + when(p.Default != nil, "(") + "typeof " + n.args + optional + "." + p.Name + " === 'object'\n                ? " +
					n.args + "." + p.Name + "." + p.Key + "\n                : " + n.args + optional + "." + p.Name + when(p.Default != nil, ") ?? ") + fallback + ",\n        ")
			} else {
				w.WriteString("            " + p.Name + ": " + n.args + optional + "." + p.Name + when(p.Default != nil, " ?? ") + fallback + ",\n        ")
			}
			w.WriteString("    ")
		}
		w.WriteString("    }\n")
	}
	w.WriteString("\n")

	w.WriteString("    return " + v.method + ".definition.url\n")
	for i, p := range params {
		w.WriteString("            .replace(" + jsString(p.placeholder(), true) + ", " + n.parsedArgs + "." + p.Name + when(p.Optional, "?") + ".toString()" + when(p.Optional, " ?? ''") + ")\n    ")
		if i == len(params)-1 {
			w.WriteString("            .replace(/\\/+$/, '')\n    ")
		}
	}
	w.WriteString(" + queryParams(" + n.options + ")\n}\n\n")
}

func (v *view) form(w *strings.Builder) {
	m := v.method
	v.formVariant(w, "const "+m+"Form", v.verbs[0])
	for _, verb := range v.verbs {
		v.formVariant(w, m+"Form."+verb, verb)
	}
	w.WriteString("\n" + m + ".form = " + m + "Form\n")
}

// formVariant writes one RouteFormDefinition function, spoofing verb with
// _method when an HTML form can't send it.
func (v *view) formVariant(w *strings.Builder, target, verb string) {
	n := v.names
	safe := formSafe(verb)
	v.docblock(w)
	w.WriteString(target + " = ")
	v.signature(w)
	w.WriteString(": RouteFormDefinition<" + jsString(safe, true) + "> => ({\naction: " + v.method + ".url(\n" + v.urlArgs() + "\n")
	if safe == verb {
		w.WriteString(n.options + "\n")
	} else {
		w.WriteString("{\n[" + n.options + "?.mergeQuery ? 'mergeQuery' : 'query']: {\n_method: " + jsString(strings.ToUpper(verb), true) +
			",\n...(" + n.options + "?.query ?? " + n.options + "?.mergeQuery ?? {}),\n}\n}\n")
	}
	w.WriteString("),\nmethod: " + jsString(safe, true) + ",\n})\n\n")
}
