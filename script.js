/**
 * @file Search, country filtering and card navigation for the profile directory.
 * Author: Eoin Murphy
 * Date: 10/12/26
 */

/** Treat spaced APT designations such as “APT 44” as a single search term. */
function normalise(value = "") {
  return value.toLowerCase().replace(/\bapt\s+(?=\d)/g, 'apt');
}

function initialiseDirectory() {
  const search = document.querySelector('#search');
  const country = document.querySelector('#country');
  const results = document.querySelector('#results');
  const reset = document.querySelector('#clear');
  const form = document.querySelector('#search-controls');

  const row = document.querySelector('#articles');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');

  // Leave touch gestures to the browser. A short mouse movement is still a click.
  let startX = null;
  let startScroll = 0;
  let dragged = false;

  row.addEventListener('mousedown', event => {
    if (event.button !== 0) return;
    startX = event.clientX;
    startScroll = row.scrollLeft;
    dragged = false;
  });
  row.addEventListener('dragstart', event => event.preventDefault());

  function endDrag() {
    startX = null;
    row.classList.remove('dragging');
  }

  window.addEventListener('mousemove', event => {
    if (startX === null) return;
    if (!(event.buttons & 1)) {
      endDrag();
      return;
    }
    const distance = event.clientX - startX;
    if (!dragged && Math.abs(distance) < 6) return;
    dragged = true;
    row.classList.add('dragging');
    row.scrollLeft = startScroll - distance;
  });
  window.addEventListener('mouseup', endDrag);
  window.addEventListener('blur', endDrag);
  row.addEventListener('click', event => {
    if (dragged && event.detail > 0) event.preventDefault();
    dragged = false;
  }, true);

  function updateButtons() {
    previous.disabled = row.scrollLeft <= 1;
    next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1;
  }

  function moveOneCard(direction) {
    const card = row.querySelector('li:not([hidden])');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(row).columnGap);
    row.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap) });
  }

  previous.addEventListener('click', () => moveOneCard(-1));
  next.addEventListener('click', () => moveOneCard(1));
  row.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);

  // Build the searchable text once so typing only needs to filter the cards.
  const profiles = Array.from(document.querySelectorAll('#articles li'), preview => {
    const { name, aliases, country, topics } = preview.dataset;
    const text = [name, aliases, country, topics, preview.textContent].map(normalise).join(' ');
    return { preview, country, text };
  });

  const countries = new Set(profiles.map(profile => profile.country).filter(Boolean));
  for (const name of [...countries].sort((a, b) => a.localeCompare(b, 'en-GB'))) {
    country.add(new Option(name, name));
  }

  /** Show cards that match the selected country and every search term. */
  function filterProfiles() {
    const terms = normalise(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const profile of profiles) {
      const matchesCountry = !country.value || profile.country === country.value;
      const matches = matchesCountry && terms.every(term => profile.text.includes(term));
      profile.preview.hidden = !matches;
      if (matches) count++;
    }
    results.textContent = count ? count + (count === 1 ? ' profile' : ' profiles') : 'No matching fact sheets.';
    row.scrollTo({ left: 0, behavior: 'instant' });
    updateButtons();
    reset.hidden = !country.value && !search.value;
  }

  search.addEventListener('input', filterProfiles);
  country.addEventListener('change', filterProfiles);
  form.addEventListener('submit', event => {
    event.preventDefault();
    filterProfiles();
  });
  reset.addEventListener('click', () => {
    form.reset();
    filterProfiles();
    search.focus();
  });
  form.hidden = false;
  row.parentElement.classList.add('drag-enabled');
  previous.hidden = false;
  next.hidden = false;
  filterProfiles();
}

initialiseDirectory();
