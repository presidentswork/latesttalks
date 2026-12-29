# Latest Talks website

Plain HTML, CSS and JavaScript. Nothing to install or build. Put the folder on any host.

| Page | Folder |
|---|---|
| Home | `/` |
| All episodes, and one page for each | `/episodes/` |
| All guests, and one page for each | `/guests/` |
| Latest Talks+ sign up | `/plus/` |
| Sponsors and deals | `/sponsors/` |
| Advertise | `/advertise/` |
| Become a guest | `/become-a-guest/` |
| On EL AL flights | `/flights/` |
| Contact | `/contact/` |

**Forms.** Put the address of your form service in `FORMS`, at the top of `assets/js/site.js`. Until then a form opens an email to ads@latesttalks.com.

**Hero photos.** They are `assets/img/h_*.webp`. The names under them are in `data-cues` in `index.html`.

**Next episode bar.** The day and time are in `NEXT` in the generator, and in `data-at` on `#soon` in `index.html`.

**EL AL cabin.** A 3D render, 157 frames for desktop and 157 for phones, in `assets/img/walk1/`. Scrolling walks through them.
