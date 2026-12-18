'use strict';
const ideaFilters = Array.from(document.querySelectorAll('[data-filter]'));
const ideas = Array.from(document.querySelectorAll('.idea-card'));
ideaFilters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  let count = 0;
  ideaFilters.forEach(item => {
    const active = item === button;
    item.classList.toggle('selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
  ideas.forEach(card => {
    const visible = category === 'all' || (card.dataset.category || '').split(/\s+/).includes(category);
    card.hidden = !visible;
    if (visible) count++;
  });
  const status = document.getElementById('idea-count');
  if (status) status.textContent = `${count} ${count === 1 ? 'idea' : 'ideas'} to explore`;
}));
for (const group of document.querySelectorAll('.data-filter-group')) {
  const selects = Array.from(group.querySelectorAll('select[data-field]'));
  const records = Array.from(group.querySelectorAll('.filter-record'));
  const status = group.querySelector('.results-count');
  const empty = group.querySelector('.empty-state');
  const storageKey = `steam-day-filters:${group.dataset.group}`;
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
    selects.forEach(select => {
      const value = saved[select.dataset.field];
      if (Array.from(select.options).some(option => option.value === value)) select.value = value;
    });
  } catch { /* Filters still work when private browsing blocks storage. */ }
  const quickField = group.dataset.group === 'schedule' ? 'room' : 'grade';
  const quickSelect = selects.find(select => select.dataset.field === quickField);
  const quickButtons = [];
  if (quickSelect) {
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'quick-filter';
    const legend = document.createElement('legend');
    legend.textContent = quickField === 'room' ? 'Choose your classroom' : 'Choose a grade';
    fieldset.append(legend);
    const choices = document.createElement('div');
    choices.className = 'quick-options';
    for (const option of quickSelect.options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quick-choice';
      button.textContent = option.value === 'all' ? 'All' : quickField === 'room' ? `Room ${option.value}` : ({ K: 'K', '1': '1st', '2': '2nd', '3': '3rd', '4/5': '4th / 5th', All: 'Schoolwide' }[option.value] || option.textContent);
      if (quickField === 'room' && option.value !== 'all') {
        const roomLabel = document.createElement('span');
        roomLabel.textContent = button.textContent;
        const teacher = document.createElement('span');
        teacher.className = 'quick-help';
        teacher.textContent = option.textContent.split(' · ')[1] || '';
        button.replaceChildren(roomLabel, teacher);
      }
      button.setAttribute('aria-label', option.textContent);
      button.addEventListener('click', () => {
        quickSelect.value = quickSelect.value === option.value ? 'all' : option.value;
        applyFilters();
      });
      choices.append(button);
      quickButtons.push({ button, value: option.value });
    }
    fieldset.append(choices);
    group.querySelector('.data-filters').prepend(fieldset);
    quickSelect.closest('label').hidden = true;
  }
  function applyFilters() {
    let count = 0;
    for (const record of records) {
      const matches = selects.every(select => {
        const field = select.dataset.field;
        const value = select.value;
        const actual = record.dataset[field] || '';
        if (value === 'all') return true;
        if (field === 'grade' && group.dataset.group === 'schedule') return actual.split(' ').includes(value);
        return actual === value;
      });
      record.hidden = !matches;
      if (matches) count++;
    }
    const label = group.dataset.group === 'schedule' ? (count === 1 ? 'schedule entry' : 'schedule entries') : (count === 1 ? 'role group' : 'role groups');
    if (status) status.textContent = `${count} ${label}`;
    if (empty) empty.hidden = count > 0;
    quickButtons.forEach(({ button, value }) => button.setAttribute('aria-pressed', String(quickSelect.value === value)));
    const hasFilters = selects.some(select => select.value !== 'all');
    const resetButton = group.querySelector('.reset-filters');
    if (resetButton) resetButton.disabled = !hasFilters;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(selects.map(select => [select.dataset.field, select.value]))));
    } catch { /* Persistence is optional in restricted in-app browsers. */ }
  }
  selects.forEach(select => select.addEventListener('change', applyFilters));
  const reset = group.querySelector('.reset-filters');
  if (reset) reset.addEventListener('click', () => {
    selects.forEach(select => { select.value = 'all'; });
    applyFilters();
  });
  applyFilters();
}

// Preserve the reading position while Google Slides moves focus between slides.
// Wheel, touch, keyboard, and scrollbar input on the page release the guard.
const slideFrame = document.querySelector('.presentation-frame iframe');
if (slideFrame) {
  let position = { left: window.scrollX, top: window.scrollY };
  let userScrollUntil = 0;
  let checkFrame = 0;
  const rememberPosition = () => {
    position = { left: window.scrollX, top: window.scrollY };
  };
  const noteUserScroll = () => {
    userScrollUntil = performance.now() + 1200;
    rememberPosition();
  };
  slideFrame.addEventListener('pointerenter', () => {
    userScrollUntil = 0;
    rememberPosition();
  });
  window.addEventListener('wheel', noteUserScroll, { passive: true, capture: true });
  window.addEventListener('touchmove', noteUserScroll, { passive: true, capture: true });
  window.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) noteUserScroll();
  }, true);
  window.addEventListener('pointerdown', noteUserScroll, { passive: true, capture: true });
  window.addEventListener('scroll', () => {
    // Wait until focus has settled: some browsers scroll before focusing the frame.
    if (checkFrame) return;
    checkFrame = requestAnimationFrame(() => {
      checkFrame = 0;
      if (document.activeElement === slideFrame && performance.now() > userScrollUntil) {
        if (window.scrollY !== position.top || window.scrollX !== position.left) {
          window.scrollTo({ ...position, behavior: 'instant' });
        }
      } else {
        rememberPosition();
      }
    });
  }, { passive: true });
}

// Native dialogs handle focus containment, background interaction, and Escape.
for (const trigger of document.querySelectorAll('[data-role-dialog], [data-idea-dialog]')) {
  const dialog = document.getElementById(trigger.dataset.roleDialog || trigger.dataset.ideaDialog);
  if (!(dialog instanceof HTMLDialogElement)) continue;
  trigger.addEventListener('click', event => {
    event.preventDefault();
    if (!dialog.open) dialog.showModal();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = Array.from(dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]'));
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
}

const jrmfFilters = Array.from(document.querySelectorAll('[data-jrmf-filter]'));
const jrmfTiles = Array.from(document.querySelectorAll('[data-jrmf-k2]'));
for (const button of jrmfFilters) {
  button.addEventListener('click', () => {
    const onlyK2 = button.dataset.jrmfFilter === 'k2';
    let visible = 0;
    jrmfFilters.forEach(item => {
      item.classList.toggle('selected', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    jrmfTiles.forEach(tile => {
      tile.hidden = onlyK2 && tile.dataset.jrmfK2 !== 'true';
      if (!tile.hidden) visible++;
    });
    const status = document.getElementById('jrmf-count');
    if (status) status.textContent = `${visible} ${visible === 1 ? 'activity' : 'activities'}`;
  });
}
