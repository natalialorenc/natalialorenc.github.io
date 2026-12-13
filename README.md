# Natalia Lorenc — portfolio

Live at **https://natalialorenc.github.io**

A plain HTML/CSS site. No build step: what's in this folder is what's online. Any change you save on GitHub goes live within a minute or two.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `mockups.html` … `testing.html` | The seven capability pages |
| `lab.html` | The Lab (self-initiated projects) |
| `about.html` | About, experience, education |
| `contact.html` | Contact |

Shared look: `assets/css/style.css`. Menu, filters and contact form: `assets/js/main.js`.

## Quick edits you can do yourself on github.com

1. Open the file, click the ✏️ pencil, change the text between the tags, then click **Commit changes**.
2. **Your email:** change `CONTACT_EMAIL` at the top of `assets/js/main.js`. It updates everywhere.
3. **Add a photo:** upload the image to `assets/img/`. Then find the grey box you want to fill, for example
   `<figure class="photo photo--stone r-4x5" data-label="Portrait"></figure>`
   and put an image inside it:
   `<figure class="photo photo--stone r-4x5" data-label="Portrait"><img src="assets/img/portrait.jpg" alt="Natalia smiling at a café table"></figure>`
4. **Add a document:** upload it to `assets/docs/` and link to it, e.g. `<a href="assets/docs/my-deck.pdf">`.
5. **Labels:** a card's label is the `tag--pro` / `tag--aca` / `tag--lab` span, and `data-kind="pro|aca|lab"` on the card controls the filter.

Bigger changes: ask Claude. It edits these files and pushes the update.
