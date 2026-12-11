// Tarayıcı eklentilerinden gelen zararsız PerformanceServerTiming DataCloneError hatasını bastırır.
// (Daha önce index.html içinde inline script olarak duruyordu; CSP'de 'unsafe-inline'
// gerektirmemek için ayrı dosyaya taşındı.)
window.addEventListener(
  "error",
  function (e) {
    if (
      e.error instanceof DOMException &&
      e.error.name === "DataCloneError" &&
      e.message &&
      e.message.includes("PerformanceServerTiming")
    ) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },
  true,
);
