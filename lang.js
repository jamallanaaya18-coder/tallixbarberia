// Remembers the chosen language; on a first visit to the Spanish home page,
// sends the visitor to the page in their browser's language if there is one.
(function () {
  var KEY = "tallix-lang", local = location.protocol === "file:";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  var page = document.documentElement.lang;
  if (page === "es") {
    var want = get() || (navigator.language || "es").slice(0, 2);
    if (/^(ca|en|fr)$/.test(want)) {
      location.replace(want + "/" + (local ? "index.html" : "") + location.hash);
      return;
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang a").forEach(function (a) {
      if (local) a.href += "index.html";
      a.addEventListener("click", function () { set(a.hreflang); });
    });
  });
})();
