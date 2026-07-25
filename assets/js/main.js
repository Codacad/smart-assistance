const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const pageLoader = document.createElement("div");
pageLoader.className = "page-loader";
pageLoader.setAttribute("role", "status");
pageLoader.setAttribute("aria-live", "polite");
pageLoader.setAttribute("aria-label", "Loading page");
pageLoader.innerHTML = `
  <div class="page-loader__panel">
    <div class="page-loader__mark" aria-hidden="true">
      <span></span>
      <span></span>
    </div>
    <div class="page-loader__content">
      <strong>Smart Assistance</strong>
      <span>Loading your page</span>
    </div>
  </div>
`;

document.body.appendChild(pageLoader);

const showPageLoader = () => {
  pageLoader.classList.add("is-visible");
  document.documentElement.classList.add("is-loading-page");
};

const hidePageLoader = () => {
  pageLoader.classList.remove("is-visible");
  document.documentElement.classList.remove("is-loading-page");
};

window.addEventListener("pageshow", hidePageLoader);

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");

  if (!link) {
    return;
  }

  const url = new URL(link.href, window.location.href);
  const isInternalPage =
    url.origin === window.location.origin &&
    url.pathname !== window.location.pathname &&
    !link.hasAttribute("download") &&
    link.target !== "_blank" &&
    !link.href.startsWith("mailto:") &&
    !link.href.startsWith("tel:");

  if (!isInternalPage || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  showPageLoader();

  window.setTimeout(() => {
    window.location.href = url.href;
  }, 260);
});
