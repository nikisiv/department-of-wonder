{
  const $ = s => document.querySelector(s);

  // Tabs: each has its own address (#games, #videos, #zines), so it can be shared
  const sections = [...document.querySelectorAll('.explore')], tabs = [...document.querySelectorAll('.tabs a')];
  const show = () => {
    const open = sections.find(s => '#' + s.id === location.hash) || sections[0];
    sections.forEach(s => s.hidden = s !== open);
    tabs.forEach(t => t.hash === '#' + open.id ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
  };
  tabs.forEach(t => t.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); // switch without the page jumping
    history.pushState(null, '', t.hash);
    show();
  }));
  addEventListener('popstate', show);
  addEventListener('hashchange', show);
  show();

  // Class and topic menus, filled from the cards in each section
  for (const section of sections) {
    const cards = [...section.querySelectorAll('.pack')], menus = [...section.querySelectorAll('select')];
    const values = (card, key) => (card.dataset[key] || '').split(',').map(v => v.trim()).filter(Boolean);
    const filter = () => {
      cards.forEach(c => c.hidden = menus.some(m => m.value && !values(c, m.dataset.by).includes(m.value)));
      section.querySelector('.none').hidden = cards.some(c => !c.hidden);
    };
    for (const menu of menus) {
      [...new Set(cards.flatMap(c => values(c, menu.dataset.by)))]
        .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
        .forEach(v => menu.add(new Option(v, v)));
      menu.addEventListener('change', filter);
    }
    filter();
  }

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
