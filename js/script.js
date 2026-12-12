"use strict";

// Навигация: мобильное меню и выпадающий пункт Services.
function initMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const dropdown = document.querySelector('[data-dropdown]');
  if (!toggle || !menu || !dropdown) return;
  const panel = document.getElementById(dropdown.getAttribute('aria-controls'));
  function setDropdown(open) {
    dropdown.setAttribute('aria-expanded', String(open));
    dropdown.classList.toggle('is-open', open);
    panel.hidden = !open;
  }
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-menu-label]').textContent = open ? 'Close' : 'Menu';
    if (!open) setDropdown(false);
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  dropdown.addEventListener('click', () => setDropdown(dropdown.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', event => { if (!event.target.closest('.header') && !event.target.closest('dialog')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (dropdown.getAttribute('aria-expanded') === 'true') { setDropdown(false); dropdown.focus(); }
    else if (toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
  // При открытии диалога из мобильной навигации не скрываем кнопку до возврата фокуса.
}

// Одна вкладка и одна соответствующая панель; поддержка стрелок, Home и End.
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(block => {
    const tabs = [...block.querySelectorAll('[data-tab]')];
    const panels = [...block.querySelectorAll('[data-panel]')];
    function activate(tab, focus = false) {
      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.panel !== tab.dataset.tab; });
      if (focus) tab.focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault(); activate(tabs[next], true);
      });
    });
  });
}

// FAQ: закрываем все ответы и открываем только выбранный, если он был закрыт.
function initAccordion() {
  document.querySelectorAll('[data-accordion]').forEach(block => {
    const buttons = [...block.querySelectorAll('[data-accordion-button]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const willOpen = button.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(item => {
        const open = item === button && willOpen;
        item.setAttribute('aria-expanded', String(open));
        item.querySelector('span').textContent = open ? '−' : '+';
        item.closest('.accordion-item').classList.toggle('is-open', open);
        document.getElementById(item.getAttribute('aria-controls')).hidden = !open;
      });
    }));
  });
}

// Слайдер с циклическим переходом в обе стороны и счётчиком.
function initSlider() {
  document.querySelectorAll('[data-slider]').forEach(block => {
    const slides = [...block.querySelectorAll('[data-slide]')];
    if (!slides.length) return;
    let index = 0;
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => { slide.hidden = n !== index; });
      block.querySelector('[data-counter]').textContent = `${index + 1} / ${slides.length}`;
    }
    block.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
    block.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
    show(0);
  });
}

// Нативный dialog: крестик, Esc, backdrop; после закрытия возвращаем фокус.
function initModal() {
  const modal = document.querySelector('[data-modal]');
  if (!modal) return;
  let opener = null;
  let goToForm = false;
  const content = {
    brief: ['Start your project', 'Tell us about your goals, preferred service and creative direction. Fill in the project brief to try the local form validation.'],
    reel: ['From idea to impact', 'Our concept workflow connects research, visual exploration, prototyping and production. Explore the portfolio or describe your own idea in the project brief.']
  };
  document.querySelectorAll('[data-modal-open]').forEach(button => button.addEventListener('click', () => {
    opener = button; goToForm = false;
    const [title, description] = content[button.dataset.modalOpen] || content.brief;
    modal.querySelector('[data-modal-title]').textContent = title;
    modal.querySelector('[data-modal-text]').textContent = description;
    modal.showModal();
    modal.querySelector('[data-modal-close]').focus();
  }));
  modal.querySelector('[data-modal-close]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
  });
  modal.querySelector('[data-modal-action]').addEventListener('click', () => { goToForm = true; modal.close(); });
  modal.addEventListener('close', () => {
    if (goToForm) {
      const mobileToggle = document.querySelector('[data-menu-toggle]');
      if (mobileToggle.getAttribute('aria-expanded') === 'true') mobileToggle.click();
      document.querySelector('#contact input').focus();
    } else if (opener && opener.getClientRects().length) opener.focus();
    else document.querySelector('[data-menu-toggle]').focus();
    opener = null; goToForm = false;
  });
}

// Форма проверяется в браузере, данные не отправляются и не сохраняются.
function initForm() {
  const form = document.querySelector('[data-form]');
  if (!form) return;
  const message = form.querySelector('[data-message]');
  function resetState() {
    message.textContent = '';
    message.classList.remove('is-error', 'is-success');
    form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
  }
  form.addEventListener('input', resetState);
  form.addEventListener('change', resetState);
  form.addEventListener('submit', event => {
    event.preventDefault(); resetState();
    const {name, email, details, agreement} = form.elements;
    const errors = [];
    if (!name.value.trim()) errors.push([name, 'Enter your name.']);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) errors.push([email, 'Enter a valid email address.']);
    if (!details.value.trim()) errors.push([details, 'Describe your project.']);
    if (!agreement.checked) errors.push([agreement, 'Confirm the demonstration consent.']);
    if (errors.length) {
      errors.forEach(([field]) => field.setAttribute('aria-invalid', 'true'));
      message.textContent = errors.map(([, text]) => text).join(' ');
      message.classList.add('is-error'); errors[0][0].focus(); return;
    }
    const firstName = name.value.trim();
    form.reset();
    message.textContent = `Thank you, ${firstName}! Validation passed. No data was sent.`;
    message.classList.add('is-success');
  });
}

// Согласие запоминается локально; при блокировке storage уведомление всё равно закрывается.
function initCookies() {
  const notice = document.querySelector('[data-cookie]');
  if (!notice) return;
  const key = 'longman-demo-notice-v1';
  let accepted = false;
  try { accepted = localStorage.getItem(key) === 'yes'; } catch (_) { /* storage disabled */ }
  notice.hidden = accepted;
  notice.querySelector('[data-cookie-accept]').addEventListener('click', () => {
    try { localStorage.setItem(key, 'yes'); } catch (_) { /* storage disabled */ }
    notice.hidden = true;
  });
}

initMenu();
initTabs();
initAccordion();
initSlider();
initModal();
initForm();
initCookies();
