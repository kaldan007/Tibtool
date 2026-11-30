// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const { analyze } = require("../js/syllables.js");

const cases = [
  ["", 0],
  ["   \n ", 0],
  ["བོད", 1],
  ["བོད་", 1],
  ["བོད་ཡིག", 2],
  ["བོད་ཡིག།", 2],
  ["བཀྲ་ཤིས་བདེ་ལེགས།", 4],
  ["སངས་རྒྱས་ཆོས་དང་ཚོགས་ཀྱི་མཆོག་རྣམས་ལ། །བྱང་ཆུབ་བར་དུ་བདག་ནི་སྐྱབས་སུ་མཆི། །", 18],
  ["༄༅། །བོད་ཡིག", 2], // head marks are not syllables
  ["ཀ\nཁ", 2], // a line break ends a syllable too
  ["Tibetan བོད་ཡིག 123 ༡༢༣", 2], // Latin and digits are ignored
  ["ཀ༌ཁ", 2], // non-breaking tsek
  ["བཀྲ་ཤིས་༎", 2], // double shad
];

for (const [text, expected] of cases) {
  test(`${JSON.stringify(text)} has ${expected} syllables`, () => {
    assert.equal(analyze(text).syllables, expected);
  });
}

test("counts tsek and shad marks", () => {
  const r = analyze("བཀྲ་ཤིས་བདེ་ལེགས། །");
  assert.equal(r.tsek, 3);
  assert.equal(r.shad, 2);
});
