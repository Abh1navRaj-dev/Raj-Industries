// load-footer.js
document.addEventListener("DOMContentLoaded", () => {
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
