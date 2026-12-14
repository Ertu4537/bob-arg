(function () {
  "use strict";

  const config = window.BOB_CONFIG;
  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const output = document.getElementById("terminal-output");
  if (!config || !form || !input || !output) return;

  let commands = [];
  let history = [];
  let historyIndex = 0;

  function writeLine(text, className) {
    const line = document.createElement("p");
    if (className) line.className = className;
    line.textContent = text;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  }

  function showHelp() {
    const names = ["help", "clear", ...commands.map((command) => command.name)];
    writeLine(`AVAILABLE: ${names.join(" / ")}`);
    writeLine("Commands are local to this page. No input is sent anywhere.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;
    history.push(raw);
    historyIndex = history.length;
    writeLine(`guest@bob:~$ ${raw}`, "terminal-command");
    const [name, ...args] = raw.split(/\s+/);
    const commandName = name.toLowerCase();

    if (commandName === "clear") {
      output.replaceChildren();
      input.value = "";
      return;
    }
    if (commandName === "help") {
      showHelp();
      input.value = "";
      return;
    }

    const command = commands.find((item) => item.name.toLowerCase() === commandName);
    if (!command) {
      writeLine("Command not found. Type help to see the public commands.");
    } else {
      writeLine(command.response || "");
      if (command.action === "reveal" && config.arg.easterEggsEnabled) {
        writeLine(config.arg.hiddenMessage, "terminal-secret");
      }
      if (command.action === "open" && command.href) {
        const link = document.createElement("a");
        link.href = command.href;
        link.textContent = "Open the referenced record";
        link.className = "terminal-link";
        output.append(link);
      }
      if (args.length > 0) writeLine(`Arguments received: ${args.join(" ")}`);
    }
    input.value = "";
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && history.length) {
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
    } else if (event.key === "ArrowDown" && history.length) {
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
    }
  });

  fetch(config.content.terminalCommands)
    .then((response) => {
      if (!response.ok) throw new Error(`Terminal command request failed (${response.status})`);
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) throw new TypeError("Terminal command data must be an array.");
      commands = data.filter((item) => item && typeof item.name === "string");
    })
    .catch((error) => {
      console.error(error);
      writeLine("Custom commands are unavailable. Check data/terminal-commands.json.");
    });
})();
