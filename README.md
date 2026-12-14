# BOB ARG

A fictional, editable mystery archive built with HTML, CSS and vanilla JavaScript. It has no build step, backend, database or external library dependency. It is designed to work as a GitHub Pages project site, including when hosted under a repository subdirectory.

## Customize the site

Start with [`js/config.js`](js/config.js). Change the site title, subtitle, description, logo/favicon paths, status, footer, email address, social links, colors, fonts, optional background image, navigation, page visibility and ARG settings there. The included palette is charcoal with a restrained red accent. Set `animations.enabled` to `false` to disable configured transitions.

Add and edit content in the JSON files under `data/`:

- `announcements.json` — homepage notices (`date`, `title`, `body`, optional `label`).
- `archive.json` — searchable archive records (`id`, `date`, `title`, `summary`, `tags`, optional `classification`).
- `documents.json` — document cards (`id`, `title`, `date`, `description`, `type`, optional `image` and `alt`).
- `media.json` — image, audio and video records (`type`, `file`, `title`, `description`); leave `file` empty to show a catalog placeholder.
- `terminal-commands.json` — terminal command names and responses. Optional actions are `reveal` and `open` (with an `href`).

Put your own images/audio/video in `assets/images/` or `assets/audio/`, then reference them with relative paths such as `./assets/audio/recording.mp3`. Do not add media or fonts you do not have permission to publish.

## Add a page

1. Copy one of the existing top-level HTML files and update its `<title>`, description, and `body` `data-page`.
2. Keep the shared header/footer containers and script includes. Use relative paths (`./...`) so the site also works at `https://OWNER.github.io/REPOSITORY/`.
3. Add a navigation entry in `js/config.js` with its label, relative `href` and matching `page` key. Set `pages.yourPage` to `true`; set it to `false` to hide the link and close the page.
4. Add page-specific behavior in a file under `js/` and include it after `site.js`.

The shared navigation and footer are built by `js/navigation.js`. Page behavior lives in the small scripts under `js/`; styles are split into theme, layout and component files under `css/`.

## ARG features

- The small footer mark reveals a hidden message and a link to the restricted record.
- The terminal supports `help`, `clear`, command history, custom data-driven responses and a hidden-message command.
- The restricted record requires the query string in `arg.unlockQuery` and the puzzle phrase in `arg.restrictedPhrase`.
- Set `arg.easterEggsEnabled` to `false` to remove optional discoveries.

These are **story/puzzle gates only**. All site files and client-side phrases are public to visitors and can be inspected or bypassed. Never store real passwords, private clues, personal data or anything that must remain secret in this repository.

The contact form opens the visitor's email application with a draft; it does not send mail or store messages. Set `site.contactEmail` in `js/config.js` to enable it. It displays setup instructions until an address is configured.

## Publish with GitHub Pages

The repository includes `.github/workflows/pages.yml`, which deploys the static files whenever a commit is pushed to `main`.

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source. GitHub requires a repository owner to enable Pages the first time.
3. Open the **Actions** tab, select “Deploy static site to GitHub Pages,” and choose **Run workflow** on `main` (or re-run the latest failed run).
4. Wait for the deployment to finish.
5. GitHub will show the live URL in **Settings → Pages**. For this repository it is `https://ertu4537.github.io/bob-arg/`.

No Node.js install or local build is needed. The site uses `fetch()` for the JSON catalogs, so preview it through GitHub Pages or a local web server rather than opening an HTML file directly with `file://`.
