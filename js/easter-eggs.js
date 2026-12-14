(function () {
  "use strict";

  const config = window.BOB_CONFIG;
  if (!config) return;

  const markers = document.querySelectorAll("[data-easter-egg]");
  if (!config.arg.easterEggsEnabled) {
    markers.forEach((marker) => marker.remove());
    return;
  }

  markers.forEach((marker) => {
    marker.addEventListener("click", () => {
      if (document.getElementById("secret-reveal")) return;
      const reveal = document.createElement("aside");
      reveal.id = "secret-reveal";
      reveal.className = "secret-reveal";
      reveal.setAttribute("role", "status");
      const message = document.createElement("p");
      message.textContent = config.arg.hiddenMessage;
      const link = document.createElement("a");
      link.href = config.arg.secretUrl;
      link.textContent = "Open the attached record";
      reveal.append(message, link);
      document.body.append(reveal);
    });
  });

  const gate = document.getElementById("gate-form");
  if (gate) {
    const expectedQuery = new URLSearchParams(config.arg.unlockQuery);
    const queryMatches = [...expectedQuery.entries()].every(([key, value]) => new URLSearchParams(location.search).get(key) === value);
    const gatePanel = document.getElementById("gate-panel");
    const restrictedContent = document.getElementById("restricted-content");
    const feedback = document.getElementById("gate-feedback");
    if (!queryMatches) {
      gatePanel.textContent = "This record is not indexed at this address.";
    }
    gate.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!queryMatches) return;
      const entered = document.getElementById("gate-password").value.trim().toLowerCase();
      if (entered === config.arg.restrictedPhrase.trim().toLowerCase()) {
        gatePanel.hidden = true;
        restrictedContent.hidden = false;
        restrictedContent.focus();
      } else {
        feedback.textContent = "The phrase does not match the record.";
      }
    });
  }
})();
