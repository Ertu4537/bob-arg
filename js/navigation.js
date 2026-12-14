(function () {
  "use strict";

  const config = window.BOB_CONFIG;
  const currentPage = document.body.dataset.page || "";
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  if (!config || !header || !footer) return;

  function makeLink(item) {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.label;
    if (item.page === currentPage) {
      link.setAttribute("aria-current", "page");
    }
    return link;
  }

  const visibleLinks = config.navigation.filter((item) => config.pages[item.page] !== false);
  const headerElement = document.createElement("header");
  headerElement.className = "site-header";
  const headerInner = document.createElement("div");
  headerInner.className = "header-inner";

  const brand = document.createElement("a");
  brand.className = "brand";
  brand.href = "./index.html";
  brand.setAttribute("aria-label", `${config.site.title} home`);
  const logo = document.createElement("img");
  logo.src = config.site.logo;
  logo.alt = "";
  logo.width = 30;
  logo.height = 30;
  const brandText = document.createElement("span");
  brandText.textContent = config.site.title;
  const brandSub = document.createElement("small");
  brandSub.textContent = config.site.subtitle;
  brand.append(logo, brandText, brandSub);

  const menuButton = document.createElement("button");
  menuButton.className = "menu-toggle";
  menuButton.type = "button";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "primary-navigation");
  menuButton.textContent = "Menu";

  const nav = document.createElement("nav");
  nav.className = "primary-nav";
  nav.id = "primary-navigation";
  nav.setAttribute("aria-label", "Main navigation");
  visibleLinks.forEach((item) => nav.append(makeLink(item)));
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  headerInner.append(brand, menuButton, nav);
  headerElement.append(headerInner);
  header.append(headerElement);

  const footerElement = document.createElement("footer");
  footerElement.className = "site-footer";
  const footerInner = document.createElement("div");
  footerInner.className = "footer-inner";
  const footerText = document.createElement("p");
  footerText.textContent = config.site.footer;
  const hiddenMark = document.createElement("button");
  hiddenMark.type = "button";
  hiddenMark.className = "footer-mark";
  hiddenMark.setAttribute("aria-label", "A small mark on the record");
  hiddenMark.dataset.easterEgg = "";
  hiddenMark.textContent = "B";
  footerInner.append(footerText, hiddenMark);
  footerElement.append(footerInner);
  footer.append(footerElement);

  if (config.pages[currentPage] === false) {
    const main = document.querySelector("main");
    if (main) {
      main.innerHTML = "";
      const notice = document.createElement("section");
      notice.className = "panel prose";
      const heading = document.createElement("h1");
      heading.textContent = "Record unavailable";
      const message = document.createElement("p");
      message.textContent = "This page is currently closed in the site configuration.";
      notice.append(heading, message);
      main.append(notice);
    }
  }
})();
