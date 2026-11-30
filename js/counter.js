// Syllable counter page: wires the textarea, buttons and result to TibSyllables.
(function () {
  "use strict";

  var i18n = window.TibI18n;
  var last = null; // last analysis, re-rendered when the language changes
  var state = "empty";

  function el(id) { return document.getElementById(id); }

  function render() {
    var result = el("result");
    var figure = el("figure");
    result.setAttribute("data-state", state);

    var n = last ? last.syllables : 0;
    figure.textContent = i18n.num(n);
    if (i18n.lang() === "bo") figure.setAttribute("data-tib", "");
    else figure.removeAttribute("data-tib");

    el("unit").textContent = i18n.t(n === 1 ? "result.unit.one" : "result.unit.other");
    el("stat-tsek").textContent = i18n.num(last ? last.tsek : 0);
    el("stat-shad").textContent = i18n.num(last ? last.shad : 0);
    el("stat-chars").textContent = i18n.num(last ? last.characters : 0);

    var message = { empty: "result.empty", "no-text": "result.noText", "no-tibetan": "result.noTibetan" }[state];
    el("message").textContent = message ? i18n.t(message) : "";
  }

  function run() {
    var text = el("text").value;
    if (!text.trim()) {
      last = null;
      state = "no-text";
      render();
      el("text").focus();
      return;
    }
    last = window.TibSyllables.analyze(text);
    state = last.syllables === 0 ? "no-tibetan" : "full";
    render();
  }

  function clear() {
    el("text").value = "";
    last = null;
    state = "empty";
    render();
    el("text").focus();
  }

  document.addEventListener("DOMContentLoaded", function () {
    el("count-form").addEventListener("submit", function (e) {
      e.preventDefault();
      run();
    });
    el("clear").addEventListener("click", clear);
    // Ctrl/Cmd + Enter counts from inside the textarea.
    el("text").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); run(); }
    });
    i18n.onChange(render);
    render();
  });
})();
