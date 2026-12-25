# Alex Poon's personal site

A one-page site in plain HTML, CSS, and JavaScript. There is no build step: The files here are the site.

- `index.html`: All of the page's text, plus the search and social details in its `<head>`
- `css/styles.css`: Colors, type, and layout
- `js/main.js`: The mobile menu and the contact form
- `404.html`: Shown when an address does not exist

## Preview it

Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Before launch

This command lists everything still to fill in or remove. It should print nothing on launch day.

```sh
grep -nE "WEB3FORMS-ACCESS-KEY|PLACEHOLDER|PRE-LAUNCH" index.html
```

1. Delete the `noindex` line in `index.html`. Until then, search engines are told to skip the site.
2. Replace `WEB3FORMS-ACCESS-KEY` in `index.html` with the access key from [Web3Forms](https://web3forms.com), and send a test message. The key is safe to publish. Don't add an email address: This repository is public.
3. Delete the `PLACEHOLDER` and `PRE-LAUNCH` comments.

## Bring back "Featured work"

The section is still in `index.html`, inside a comment that starts with `HIDDEN`.

1. Delete that line and the `-->` line that closes the comment.
2. Replace the `project__media` div with the client site screenshot: `<img class="project__media" src="images/…" width="…" height="…" alt="…" loading="lazy">`.
3. Add `<li><a href="#work">Work</a></li>` to the main menu.

## Accessibility

The target is the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. When you add an image, describe it in `alt`. When you change a color, keep text at a contrast of at least 4.5:1.

## Credits

The Inter typeface is used under the SIL Open Font License, in `fonts/LICENSE.txt`. The product icon was drawn for this site. The other service icons come from [Lucide](https://lucide.dev) under the ISC License, in `images/LICENSE-lucide.txt`.

The Stellate Communications logo comes from its [website](https://www.stellatecomms.com/). The ezCater logo comes from its [website](https://www.ezcater.com/). Company names and logos are trademarks of their owners, whatever the license on the file.
