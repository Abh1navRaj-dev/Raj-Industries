// load-footer.js
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector('script[src*="53de9655d8.js"]')) {
    const faScript = document.createElement("script");
    faScript.src = "https://kit.fontawesome.com/53de9655d8.js";
    faScript.crossOrigin = "anonymous";
    document.head.appendChild(faScript);
  }

  fetch("footer.html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to load footer");
      }
      return response.text();
    })
    .then(html => {
      const footer = document.getElementById("footer");
      if (!footer) return;

      footer.outerHTML = html;
    })
    .catch(error => console.error(error));
});
