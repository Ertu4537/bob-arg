(function () {
  "use strict";

  const config = window.BOB_CONFIG;
  const list = document.getElementById("archive-list");
  if (!config || !list) return;

  let entries = [];
  const search = document.getElementById("archive-search");
  const count = document.getElementById("archive-count");

  function render() {
    const query = (search.value || "").trim().toLowerCase();
    const matches = entries.filter((entry) => {
      const searchable = [entry.id, entry.title, entry.date, entry.summary, ...(entry.tags || [])]
        .join(" ").toLowerCase();
      return searchable.includes(query);
    });
    list.replaceChildren();
    count.textContent = `${matches.length} ${matches.length === 1 ? "record" : "records"}`;
    if (matches.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No records match that search.";
      list.append(empty);
      return;
    }

    matches.forEach((entry) => {
      const article = document.createElement("article");
      article.className = "record-row";
      const id = document.createElement("p");
      id.className = "record-meta";
      id.textContent = `${entry.id} / ${entry.classification || "ARCHIVE"} / ${entry.date || "UNDATED"}`;
      const heading = document.createElement("h2");
      heading.textContent = entry.title;
      const summary = document.createElement("p");
      summary.textContent = entry.summary;
      const tags = document.createElement("p");
      tags.className = "tag-list";
      tags.textContent = (entry.tags || []).map((tag) => `#${tag}`).join("   ");
      article.append(id, heading, summary, tags);
      list.append(article);
    });
  }

  search.addEventListener("input", render);
  fetch(config.content.archive)
    .then((response) => {
      if (!response.ok) throw new Error(`Archive request failed (${response.status})`);
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) throw new TypeError("Archive data must be an array.");
      entries = data;
      render();
    })
    .catch((error) => {
      console.error(error);
      list.textContent = "The archive index could not be loaded. Check data/archive.json.";
    });
})();
