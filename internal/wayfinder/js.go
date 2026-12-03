package wayfinder

import (
	"strings"
	"unicode/utf16"
	"unicode/utf8"
)

const hexDigits = "0123456789abcdef"

// jsString quotes s as Laravel's Js::from does. escapeSlashes false matches
// JSON_UNESCAPED_SLASHES.
func jsString(s string, escapeSlashes bool) string {
	var b strings.Builder
	b.Grow(len(s) + 2)
	b.WriteByte('\'')
	encodeJSON(&b, s, true, escapeSlashes)
	b.WriteByte('\'')

	return b.String()
}

// jsonList encodes values as PHP's json_encode does with no flags.
func jsonList(values []string) string {
	var b strings.Builder
	b.WriteByte('[')
	for i, value := range values {
		if i > 0 {
			b.WriteByte(',')
		}
		b.WriteByte('"')
		encodeJSON(&b, value, false, true)
		b.WriteByte('"')
	}
	b.WriteByte(']')

	return b.String()
}

// encodeJSON writes a JSON string body as PHP's json_encode does. js selects
// Laravel 13 Js::from's flags: the HEX_* flags and UNESCAPED_UNICODE.
func encodeJSON(b *strings.Builder, s string, js, escapeSlashes bool) {
	hex := js
	for _, r := range s {
		switch {
		case r == '"' && hex:
			b.WriteString(`\u0022`)
		case r == '"':
			b.WriteString(`\"`)
		case r == '\\':
			b.WriteString(`\\`)
		case r == '/' && escapeSlashes:
			b.WriteString(`\/`)
		case r == '\b':
			b.WriteString(`\b`)
		case r == '\f':
			b.WriteString(`\f`)
		case r == '\n':
			b.WriteString(`\n`)
		case r == '\r':
			b.WriteString(`\r`)
		case r == '\t':
			b.WriteString(`\t`)
		case hex && r == '<':
			b.WriteString(`\u003C`)
		case hex && r == '>':
			b.WriteString(`\u003E`)
		case hex && r == '&':
			b.WriteString(`\u0026`)
		case hex && r == '\'':
			b.WriteString(`\u0027`)
		case r < 0x20:
			writeUnicodeEscape(b, r)
		case r < utf8.RuneSelf:
			b.WriteByte(byte(r))
		case r == '\u2028' || r == '\u2029':
			// PHP escapes these line terminators even with UNESCAPED_UNICODE.
			writeUnicodeEscape(b, r)
		case js:
			b.WriteRune(r)
		case r > 0xFFFF:
			high, low := utf16.EncodeRune(r)
			writeUnicodeEscape(b, high)
			writeUnicodeEscape(b, low)
		default:
			writeUnicodeEscape(b, r)
		}
	}
}

func writeUnicodeEscape(b *strings.Builder, r rune) {
	b.WriteString(`\u`)
	b.WriteByte(hexDigits[r>>12&0xF])
	b.WriteByte(hexDigits[r>>8&0xF])
	b.WriteByte(hexDigits[r>>4&0xF])
	b.WriteByte(hexDigits[r&0xF])
}

// htmlEscaper matches Blade's {{ }} echo, PHP's htmlspecialchars with
// ENT_QUOTES.
var htmlEscaper = strings.NewReplacer("&", "&amp;", "<", "&lt;", ">", "&gt;", `"`, "&quot;", "'", "&#039;")
