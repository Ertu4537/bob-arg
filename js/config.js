/* Central site settings. Edit this file to customize the project. */
window.BOB_CONFIG = {
  site: {
    title: "BOB",
    subtitle: "Bureau of Broadcasts",
    description: "An incomplete public index of transmissions, correspondence and material recovered from the margins.",
    logo: "./assets/icons/mark.svg",
    favicon: "./assets/icons/favicon.svg",
    status: "PUBLIC SYSTEM / ONLINE",
    footer: "BOB ARCHIVE · PUBLIC ACCESS · FICTIONAL PROJECT",
    contactEmail: "",
    socialLinks: [
      // { label: "Project updates", url: "https://example.com" }
    ]
  },
  theme: {
    accent: "#9b493f",
    background: "#111211",
    surface: "#181a18",
    surfaceRaised: "#202220",
    text: "#deded7",
    muted: "#92958d",
    border: "#343733",
    font: "'Courier New', Courier, monospace",
    bodyFont: "Arial, Helvetica, sans-serif",
    backgroundImage: ""
  },
  animations: {
    enabled: true
  },
  navigation: [
    { label: "Home", href: "./index.html", page: "home" },
    { label: "About", href: "./about.html", page: "about" },
    { label: "Archive", href: "./archive.html", page: "archive" },
    { label: "Documents", href: "./documents.html", page: "documents" },
    { label: "Media", href: "./media.html", page: "media" },
    { label: "Terminal", href: "./terminal.html", page: "terminal" },
    { label: "Contact", href: "./contact.html", page: "contact" }
  ],
  pages: {
    home: true,
    about: true,
    archive: true,
    documents: true,
    media: true,
    terminal: true,
    contact: true,
    restricted: true
  },
  announcements: {
    source: "./data/announcements.json"
  },
  content: {
    archive: "./data/archive.json",
    documents: "./data/documents.json",
    media: "./data/media.json",
    terminalCommands: "./data/terminal-commands.json"
  },
  arg: {
    easterEggsEnabled: true,
    // Puzzle gates are visible in client-side source. Never put private credentials here.
    restrictedPhrase: "LANTERN-04",
    secretUrl: "./restricted.html?record=04",
    hiddenMessage: "There is a second copy in the place where signals end.",
    unlockQuery: "record=04"
  }
};
