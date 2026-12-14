(function () {
  "use strict";

  const config = window.BOB_CONFIG;

  function appendText(parent, tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  }

  function showError(target, fileName) {
    target.textContent = `This catalog could not be loaded. Check ${fileName}.`;
  }

  const documentTarget = document.getElementById("document-list");
  if (config && documentTarget) {
    fetch(config.content.documents)
      .then((response) => {
        if (!response.ok) throw new Error(`Document request failed (${response.status})`);
        return response.json();
      })
      .then((items) => {
        if (!Array.isArray(items)) throw new TypeError("Document data must be an array.");
        documentTarget.replaceChildren();
        items.forEach((item) => {
          const article = document.createElement("article");
          article.className = "document-card panel";
          if (item.image) {
            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.alt || "";
            image.loading = "lazy";
            article.append(image);
          } else {
            const placeholder = document.createElement("div");
            placeholder.className = "document-placeholder";
            placeholder.setAttribute("aria-hidden", "true");
            placeholder.textContent = item.type || "DOCUMENT";
            article.append(placeholder);
          }
          appendText(article, "p", "record-meta", `${item.id} / ${item.type || "DOCUMENT"} / ${item.date || "UNDATED"}`);
          appendText(article, "h2", "", item.title || "Untitled document");
          appendText(article, "p", "", item.description || "");
          documentTarget.append(article);
        });
      })
      .catch((error) => {
        console.error(error);
        showError(documentTarget, "data/documents.json");
      });
  }

  const mediaTarget = document.getElementById("media-list");
  if (config && mediaTarget) {
    fetch(config.content.media)
      .then((response) => {
        if (!response.ok) throw new Error(`Media request failed (${response.status})`);
        return response.json();
      })
      .then((items) => {
        if (!Array.isArray(items)) throw new TypeError("Media data must be an array.");
        mediaTarget.replaceChildren();
        items.forEach((item) => {
          const type = (item.type || "file").toLowerCase();
          const article = document.createElement("article");
          article.className = "media-card panel";
          appendText(article, "p", "record-meta", `${item.id} / ${type.toUpperCase()} / ${item.date || "UNDATED"}`);
          appendText(article, "h2", "", item.title || "Untitled media");
          appendText(article, "p", "", item.description || "");
          if (type === "audio" && item.file) {
            const player = document.createElement("audio");
            player.controls = true;
            player.preload = "none";
            player.src = item.file;
            player.textContent = "Your browser does not support audio playback.";
            article.append(player);
          } else if (type === "video" && item.file) {
            const player = document.createElement("video");
            player.controls = true;
            player.preload = "metadata";
            player.src = item.file;
            if (item.poster) player.poster = item.poster;
            player.textContent = "Your browser does not support video playback.";
            article.append(player);
          } else if (type === "image" && item.file) {
            const image = document.createElement("img");
            image.src = item.file;
            image.alt = item.alt || item.title || "Archive image";
            image.loading = "lazy";
            article.append(image);
          } else {
            const placeholder = document.createElement("div");
            placeholder.className = "media-placeholder";
            placeholder.setAttribute("aria-hidden", "true");
            placeholder.textContent = `${type.toUpperCase()} / NO FILE ATTACHED`;
            article.append(placeholder);
          }
          mediaTarget.append(article);
        });
      })
      .catch((error) => {
        console.error(error);
        showError(mediaTarget, "data/media.json");
      });
  }
})();
