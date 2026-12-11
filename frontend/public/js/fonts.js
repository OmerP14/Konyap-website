// Google Fonts stil dosyasını render'ı bloklamadan etkinleştirir.
// index.html'deki inline onload handler'ın CSP uyumlu karşılığıdır.
(function () {
  var link = document.getElementById("gfonts");
  if (!link) return;
  function enable() { link.media = "all"; }
  if (link.sheet) enable();
  else link.addEventListener("load", enable);
})();
