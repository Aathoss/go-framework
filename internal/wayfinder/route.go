package wayfinder

import (
	"slices"
	"strings"
)

// Route is one route as PHP Wayfinder's Route class describes it. An adapter
// fills it from a framework's route table.
type Route struct {
	// Controller is the handler's qualified name, such as
	// \App\Http\Controllers\PostController, or \Closure.
	Controller string `json:"controller"`
	// See, when set, replaces Controller::method in the @see tag, such as
	// app/handlers/users.Show for a Go handler.
	See string `json:"see,omitempty"`
	// Namespace is the dotted path of the action's file, such as
	// App.Http.Controllers.PostController, or "" when there is no action.
	Namespace string `json:"namespace"`
	// Action groups the routes that share a handler method within a
	// namespace, such as show or __invoke.
	Action string `json:"action"`
	// Invokable reports whether the handler is the whole controller.
	Invokable bool `json:"invokable"`
	// Method is the action's JavaScript name and OriginalMethod the name it
	// was made safe from, such as deleteMethod and delete.
	Method         string `json:"method"`
	OriginalMethod string `json:"originalMethod"`
	// Name is the route's name, or "" when it has none. NamedMethod is the
	// JavaScript name of its last segment.
	Name        string `json:"name"`
	NamedMethod string `json:"namedMethod"`
	// Path and Line locate the handler's source for the @see tag.
	Path string `json:"path"`
	Line int    `json:"line"`
	// URI is the full URI, including its domain, with optional placeholders
	// such as {page?}.
	URI        string      `json:"uri"`
	Verbs      []string    `json:"verbs"`
	Parameters []Parameter `json:"parameters"`
}

// Parameter is one of a route's parameters.
type Parameter struct {
	Name     string `json:"name"`
	Optional bool   `json:"optional"`
	// Key is the bound model's attribute that fills the parameter, such as
	// slug, or "".
	Key string `json:"key"`
	// Default is the value used when the parameter is missing, or nil.
	Default *string `json:"default"`
	// Types is the parameter's TypeScript type, such as string | number.
	Types string `json:"types"`
}

func (p Parameter) placeholder() string {
	if p.Optional {
		return "{" + p.Name + "?}"
	}

	return "{" + p.Name + "}"
}

func (r Route) quotedURI() string {
	return jsString(r.URI, false)
}

// verbPrefixedURI is the dictionary key of a route that shares its URI with
// another route to the same action, such as 'get /exports/{report}'.
func (r Route) verbPrefixedURI() string {
	verbs := r.Verbs
	if slices.Contains(verbs, "get") {
		verbs = slices.DeleteFunc(slices.Clone(verbs), func(verb string) bool { return verb == "head" })
	}

	return jsString(strings.Join(verbs, "|")+" "+r.URI, false)
}

func (r Route) hasOptional() bool {
	return slices.ContainsFunc(r.Parameters, func(p Parameter) bool { return p.Optional })
}

// formSafe is the method an HTML form uses for verb.
func formSafe(verb string) string {
	if verb == "get" || verb == "head" || verb == "options" {
		return "get"
	}

	return "post"
}
