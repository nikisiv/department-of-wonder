{
  const $ = s => document.querySelector(s);

  // Class and topic menus
  const packs = [...document.querySelectorAll('.pack')], menus = { class: $('#by-class'), topic: $('#by-topic') };
  const values = (pack, key) => pack.dataset[key].split(',').map(v => v.trim());
  for (const key in menus) {
    [...new Set(packs.flatMap(p => values(p, key)))]
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
      .forEach(v => menus[key].add(new Option(v, v)));
    menus[key].addEventListener('change', filter);
  }
  function filter() {
    packs.forEach(p => p.hidden = Object.keys(menus).some(k => menus[k].value && !values(p, k).includes(menus[k].value)));
    $('.none').hidden = packs.some(p => !p.hidden);
  }
  filter();

  // Mailing list: adds the address to the Google Form without leaving the page
  const form = $('.mail form'), note = $('.mail .note'), button = $('.mail button');
  const say = text => { note.textContent = text; note.hidden = false; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    button.disabled = true;
    try {
      // Google doesn't let other sites read its reply, so only a failed connection shows up as an error
      await fetch(form.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)) });
      form.reset();
      say('Thank you!');
    } catch {
      say("That didn't go through. Please check your connection and try again.");
    }
    button.disabled = false;
  });
}
