// load-nav.js
document.addEventListener("DOMContentLoaded", () => {
  fetch("nav.html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to load navigation");
      }
      return response.text();
    })
    .then(html => {
      const header = document.getElementById("header");
      if (!header) return;

      header.outerHTML = html;

      const currentPage =
        window.location.pathname.split("/").pop().toLowerCase() || "index.html";

      document.querySelectorAll(".navbar a").forEach(link => {
        const linkPage = (link.getAttribute("href") || "")
          .split("/")
          .pop()
          .toLowerCase();

        if (linkPage === currentPage) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    })
    .catch(error => console.error(error));
});
