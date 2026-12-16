(function () {
  const mount = document.getElementById("footer");
  if (!mount) return;
  const base = new URL("./", window.location.href);
  const cssUrl = new URL("footer.css", base);
  const footerUrl = new URL("footer.html", base);

  if (!document.querySelector('link[data-shared-footer-style]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = cssUrl.href;
    link.setAttribute("data-shared-footer-style", "true");
    document.head.appendChild(link);
  }

  fetch(footerUrl.href, { cache: "no-store" })
    .then(response => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.text();
    })
    .then(markup => {
      mount.innerHTML = markup;
    })
    .catch(error => {
      console.error("Unable to load the shared footer:", error);
      mount.innerHTML = '<p style="padding:18px;text-align:center">The site footer is temporarily unavailable. Please refresh the page.</p>';
    });
})();