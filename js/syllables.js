// Tibetan syllable counting.
//
// A syllable (ཚེག་བར) ends at a tsek or a shad, the two main Tibetan
// punctuation marks. A space or line break also ends one, so a syllable
// that closes a line without a tsek is still counted once. A piece between
// breaks counts as a syllable only if it holds at least one Tibetan letter,
// so stray marks, digits and Latin text are ignored.
(function (root) {
  "use strict";

  // Tsek: ་ U+0F0B, non-breaking tsek ༌ U+0F0C.
  var TSEK = /[་༌]/g;
  // Shad family: ། ༎ ༏ ༐ ༑ ༒ (U+0F0D–U+0F12) and gter tsek ༔ (U+0F14).
  var SHAD = /[།-༒༔]/g;
  // Breaks between syllables: tsek, shad, and whitespace.
  var BREAK = /[་༌།-༒༔\s]+/;
  // Tibetan letters: base consonants and vowels U+0F40–U+0F6C, subjoined U+0F90–U+0FBC.
  var LETTER = /[ཀ-ཬྐ-ྼ]/;

  function count(re, text) {
    var m = text.match(re);
    return m ? m.length : 0;
  }

  function analyze(text) {
    text = String(text == null ? "" : text).normalize("NFC");
    var syllables = 0;
    text.split(BREAK).forEach(function (piece) {
      if (LETTER.test(piece)) syllables += 1;
    });
    return {
      syllables: syllables,
      tsek: count(TSEK, text),
      shad: count(SHAD, text),
      characters: Array.from(text.replace(/\s/g, "")).length
    };
  }

  var api = { analyze: analyze };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TibSyllables = api;
})(typeof self !== "undefined" ? self : this);
