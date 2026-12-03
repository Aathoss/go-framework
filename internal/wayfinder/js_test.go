package wayfinder

import "testing"

// The expected values come from Laravel 13's Js::from and Collection::toJson.
func TestJSStringMatchesLaravel(t *testing.T) {
	tests := []struct{ in, escaped, unescapedSlashes string }{
		{"a/b", `'a\/b'`, `'a/b'`},
		{"it's", `'it\u0027s'`, `'it\u0027s'`},
		{`<a href="x">&`, `'\u003Ca href=\u0022x\u0022\u003E\u0026'`, `'\u003Ca href=\u0022x\u0022\u003E\u0026'`},
		{"é ü 😀", `'é ü 😀'`, `'é ü 😀'`},
		{"tab\there\n\\", `'tab\there\n\\'`, `'tab\there\n\\'`},
		{"\x01\x7f", `'\u0001` + "\x7f'", `'\u0001` + "\x7f'"},
		{"bad\xff", "'bad\uFFFD'", "'bad\uFFFD'"},
		{"x\u2028y", `'x\u2028y'`, `'x\u2028y'`},
	}
	for _, test := range tests {
		if got := jsString(test.in, true); got != test.escaped {
			t.Errorf("jsString(%q, true) = %s, want %s", test.in, got, test.escaped)
		}
		if got := jsString(test.in, false); got != test.unescapedSlashes {
			t.Errorf("jsString(%q, false) = %s, want %s", test.in, got, test.unescapedSlashes)
		}
	}
}

func TestJSONListEscapesUnicode(t *testing.T) {
	if got, want := jsonList([]string{"get", "é/😀"}), `["get","\u00e9\/\ud83d\ude00"]`; got != want {
		t.Errorf("jsonList = %s, want %s", got, want)
	}
}
