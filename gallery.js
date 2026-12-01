const viewer = document.querySelector(".viewer");
const title = document.querySelector("#viewer-title");
const image = document.querySelector("#viewer-image");
const fileLink = document.querySelector("#viewer-file");

let selectedWork;

if (typeof viewer?.showModal === "function") {
  document.querySelectorAll(".piece-image").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      selectedWork = link;
      title.textContent = link.getAttribute("aria-label").slice("Enlarge ".length);
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      fileLink.href = link.href;
      viewer.showModal();
      viewer.scrollTop = 0;
    });
  });

  viewer.addEventListener("close", () => {
    image.removeAttribute("src");
    selectedWork?.focus({ preventScroll: true });
    selectedWork = null;
  });
}
