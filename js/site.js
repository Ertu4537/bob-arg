(function () {
  "use strict";

  const config = window.BOB_CONFIG;
  if (!config) return;

  document.querySelectorAll("[data-site-status]").forEach((element) => {
    element.textContent = config.site.status;
  });
  document.querySelectorAll("[data-site-description]").forEach((element) => {
    element.textContent = config.site.description;
  });
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon) favicon.href = config.site.favicon;

  const pageTitles = {
    home: config.site.subtitle,
    about: "About",
    archive: "Archive",
    documents: "Documents",
    media: "Media",
    terminal: "Terminal",
    contact: "Contact",
    restricted: "Restricted record",
    "not-found": "Record not found"
  };
  const pageTitle = pageTitles[document.body.dataset.page];
  const title = document.querySelector("title");
  if (title && pageTitle) {
    title.textContent = pageTitle === config.site.subtitle
      ? `${config.site.title} — ${config.site.subtitle}`
      : `${pageTitle} — ${config.site.title}`;
  }
  if (document.body.dataset.page === "home") {
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.content = config.site.description;
  }

  const root = document.documentElement;
  const theme = config.theme;
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--background", theme.background);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--surface-raised", theme.surfaceRaised);
  root.style.setProperty("--text", theme.text);
  root.style.setProperty("--muted", theme.muted);
  root.style.setProperty("--border", theme.border);
  root.style.setProperty("--mono-font", theme.font);
  root.style.setProperty("--body-font", theme.bodyFont);
  root.style.setProperty("--motion", config.animations.enabled ? "1" : "0");
  if (theme.backgroundImage) {
    document.body.style.backgroundImage = `linear-gradient(rgba(17, 18, 17, .92), rgba(17, 18, 17, .96)), url("${theme.backgroundImage}")`;
  }

  const announcementTarget = document.getElementById("announcements");
  if (announcementTarget) {
    fetch(config.announcements.source)
      .then((response) => {
        if (!response.ok) throw new Error(`Announcement request failed (${response.status})`);
        return response.json();
      })
      .then((items) => {
        announcementTarget.replaceChildren();
        if (!Array.isArray(items) || items.length === 0) {
          announcementTarget.textContent = "No current notices.";
          return;
        }
        items.forEach((item) => {
          const article = document.createElement("article");
          article.className = "announcement";
          const meta = document.createElement("p");
          meta.className = "record-meta";
          meta.textContent = `${item.label || "NOTICE"} / ${item.date || "UNDATED"}`;
          const heading = document.createElement("h2");
          heading.textContent = item.title || "Untitled notice";
          const body = document.createElement("p");
          body.textContent = item.body || "";
          article.append(meta, heading, body);
          announcementTarget.append(article);
        });
      })
      .catch((error) => {
        console.error(error);
        announcementTarget.textContent = "Notices are temporarily unavailable.";
      });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = document.getElementById("contact-feedback");
      if (!config.site.contactEmail) {
        feedback.textContent = "The project has not added a contact email yet. Edit site.contactEmail in js/config.js.";
        return;
      }
      const formData = new FormData(contactForm);
      const subject = encodeURIComponent("Message for the BOB archive");
      const details = [
        `Name or handle: ${formData.get("name") || "Not provided"}`,
        `Reply email: ${formData.get("email") || "Not provided"}`,
        "",
        formData.get("message")
      ].join("\n");
      window.location.href = `mailto:${encodeURIComponent(config.site.contactEmail)}?subject=${subject}&body=${encodeURIComponent(details)}`;
      feedback.textContent = "Your email app should open with the message ready to review.";
    });
  }

  const socialTarget = document.getElementById("social-links");
  if (socialTarget && Array.isArray(config.site.socialLinks)) {
    config.site.socialLinks.forEach((item) => {
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = item.label;
      link.rel = "noopener noreferrer";
      link.target = "_blank";
      socialTarget.append(link);
    });
  }

})();
