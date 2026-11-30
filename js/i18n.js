// TibTool localization: English (en) and Tibetan (bo).
// Elements carry data-i18n="key" (text) or data-i18n-attr="attr:key" (attribute).
(function () {
  "use strict";

  var STRINGS = {
    en: {
      "home.doc": "TibTool · Tibetan text tools",
      "home.tagline": "Tibetan text tools",
      "home.lead": "TibTool is a tool to handle Tibetan text, right in your browser.",
      "home.cta": "Open the syllable counter",
      "home.tools": "Tools",
      "tool.syllable.name": "Syllable counter",
      "tool.syllable.desc": "Count the syllables in a Tibetan text, split at every tsek and shad.",
      "tool.open": "Open the tool",
      "counter.doc": "Syllable counter · TibTool",
      "counter.back": "All tools",
      "counter.title": "Syllable counter",
      "counter.intro": "Paste your text and press the button. A syllable ends at every tsek",
      "counter.intro2": "or shad",
      "counter.intro3": ".",
      "counter.label": "Tibetan text",
      "counter.placeholder": "Paste Tibetan text here",
      "counter.count": "Get the syllable count",
      "counter.clear": "Clear",
      "result.label": "Result",
      "result.unit.one": "syllable",
      "result.unit.other": "syllables",
      "result.empty": "The count appears here.",
      "result.noText": "Paste some text first.",
      "result.noTibetan": "There are no Tibetan syllables in this text.",
      "stat.tsek": "Tsek",
      "stat.shad": "Shad",
      "stat.chars": "Characters",
      "foot.source": "Source on GitHub",
      "noscript": "The tools need JavaScript turned on."
    },
    bo: {
      "home.doc": "TibTool · བོད་ཡིག་ལག་ཆ།",
      "home.tagline": "བོད་ཡིག་ལག་ཆ།",
      "home.lead": "TibTool ནི་བོད་ཡིག་གི་ཡི་གེ་ལ་བཀོལ་སྤྱོད་བྱེད་པའི་ལག་ཆ་ཞིག་ཡིན།",
      "home.cta": "ཚེག་བར་གྲངས་རྩིས་ཁ་ཕྱེ།",
      "home.tools": "ལག་ཆ།",
      "tool.syllable.name": "ཚེག་བར་གྲངས་རྩིས།",
      "tool.syllable.desc": "ཚེག་དང་ཤད་ལ་གཞིགས་ནས་བོད་ཡིག་ཡི་གེའི་ཚེག་བར་གྱི་གྲངས་ཀ་རྩིས།",
      "tool.open": "ལག་ཆ་ཁ་ཕྱེ།",
      "counter.doc": "ཚེག་བར་གྲངས་རྩིས། · TibTool",
      "counter.back": "ལག་ཆ་ཡོངས།",
      "counter.title": "ཚེག་བར་གྲངས་རྩིས།",
      "counter.intro": "ཡི་གེ་འདིར་སྦྱར་ནས་མཐེབ་གནོན་རོགས། ཚེག",
      "counter.intro2": "དང་ཤད",
      "counter.intro3": "རེ་རེར་ཚེག་བར་རེ་རྫོགས།",
      "counter.label": "བོད་ཡིག་ཡི་གེ།",
      "counter.placeholder": "བོད་ཡིག་ཡི་གེ་འདིར་སྦྱར།",
      "counter.count": "ཚེག་བར་གྱི་གྲངས་ཀ་ལེན།",
      "counter.clear": "གཙང་སེལ།",
      "result.label": "གྲུབ་འབྲས།",
      "result.unit.one": "ཚེག་བར།",
      "result.unit.other": "ཚེག་བར།",
      "result.empty": "གྲངས་ཀ་འདིར་སྟོན།",
      "result.noText": "སྔོན་ལ་ཡི་གེ་སྦྱར་རོགས།",
      "result.noTibetan": "ཡི་གེ་འདིའི་ནང་བོད་ཡིག་གི་ཚེག་བར་མི་འདུག",
      "stat.tsek": "ཚེག",
      "stat.shad": "ཤད།",
      "stat.chars": "ཡིག་འབྲུ།",
      "foot.source": "GitHub ཐོག་གི་འབྱུང་ཁུངས།",
      "noscript": "ལག་ཆ་བེད་སྤྱོད་བྱེད་པར་ JavaScript དགོས།"
    }
  };

  var KEY = "tibtool.lang";
  var listeners = [];

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: keep it for this page only */ }
  }

  function initial() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl && STRINGS[fromUrl]) return fromUrl;
    var saved = stored();
    if (saved && STRINGS[saved]) return saved;
    return "en";
  }

  var current = initial();

  function t(key) {
    var table = STRINGS[current] || STRINGS.en;
    return key in table ? table[key] : STRINGS.en[key] || key;
  }

  // Tibetan numerals ༠–༩ for the Tibetan interface.
  function num(n) {
    var s = String(n);
    if (current !== "bo") return s;
    return s.replace(/[0-9]/g, function (d) { return String.fromCharCode(0x0f20 + Number(d)); });
  }

  function apply() {
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    var docKey = document.body.getAttribute("data-doc");
    if (docKey) document.title = t(docKey);
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === current));
    });
    listeners.forEach(function (fn) { fn(current); });
  }

  function set(lang) {
    if (!STRINGS[lang] || lang === current) return;
    current = lang;
    store(lang);
    apply();
  }

  document.documentElement.lang = current;

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { set(b.getAttribute("data-lang")); });
    });
    apply();
  });

  window.TibI18n = {
    t: t,
    num: num,
    lang: function () { return current; },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
