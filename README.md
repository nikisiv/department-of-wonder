# Department of Wonder

- `index.html`, `style.css`, `script.js`, `assets/`: the home page
- `weed-or-not/`: the Weed or not? lesson pack, with its own `assets/` and printable PDFs in `downloads/`

Live address: https://nikisiv.github.io/department-of-wonder/

## Adding something new
The home page has four sections: Lesson Packs, Games, Animated Videos and Printable Zines.
1. In `index.html`, find the section, copy a whole `<article class="pack">` block and change its picture, text and link.
2. Set `data-class` and `data-topic`. The two menus update themselves. Separate several classes or topics with commas, for example `data-class="Class 6, Class 7"`, or leave `data-class` out if there isn't one yet.
3. A new lesson pack goes in its own folder next to `weed-or-not/`.

Each section has its own address: add `#games`, `#videos` or `#zines` to the end of the page address.

## Mailing list
Sign-ups go to the Google Form "Wonder Yonder mailing list". To use another form, change the address and the `entry.` number on the form in `index.html`.

## If the repository has a different name
Links between the pages still work. Only the sharing previews use the full address: replace `nikisiv.github.io/department-of-wonder` in both `index.html` files.
