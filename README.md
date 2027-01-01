# Alex Poon's personal site

A one-page site in plain HTML, CSS, and JavaScript. There is no build step: The files here are the site.

- `index.html`: All of the page's text, plus the search and social details in its `<head>`
- `css/styles.css`: Colors, type, and layout
- `js/main.js`: The mobile menu and the contact form
- `404.html`: Shown when an address does not exist

## Preview it

Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Contact form

The form uses [Web3Forms](https://web3forms.com), and its access key in `index.html` is safe to publish. Do not add an email address: This repository is public. After changing the form, send a test message from the published site.

## Bring back "Featured work"

The section is still in `index.html`, inside a comment that starts with `HIDDEN`.

1. Delete that line and the `-->` line that closes the comment.
2. Replace the `project__media` div with the client site screenshot: `<img class="project__media" src="images/…" width="…" height="…" alt="…" loading="lazy">`.
3. Add `<li><a href="#work">Work</a></li>` to the main menu.

## Accessibility

The target is the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. When you add an image, describe it in `alt`. When you change a color, keep text at a contrast of at least 4.5:1.

## Credits

The Inter typeface is used under the SIL Open Font License, in `fonts/LICENSE.txt`. The product icon was drawn for this site. The other service icons come from [Lucide](https://lucide.dev) under the ISC License, in `images/LICENSE-lucide.txt`. The LinkedIn and GitHub icons come from [Bootstrap Icons](https://icons.getbootstrap.com) under the MIT License, in `images/LICENSE-bootstrap-icons.txt`.

The Stellate Communications logo comes from its [website](https://www.stellatecomms.com/). The ezCater logo comes from its [website](https://www.ezcater.com/). The IBM logo comes from IBM's [Carbon for IBM.com](https://github.com/carbon-design-system/carbon-for-ibm-dotcom) package. Company names and logos are trademarks of their owners, whatever the license on the file.
