/* Optional guide: selectors connect the help to the form; no data is submitted. */
(() => {
  'use strict';
  const script = document.currentScript;
  const key = script?.dataset.formGuide;
  const content = window.VsiFormGuides?.[key];
  if (!content) return;
  function showUnavailable(state) {
    document.body.classList.add('vsi-form-page');
    const card = document.createElement('main'); card.className = 'vfg-access-card'; card.id = 'vfg-access-card';
    const brand = document.createElement('p'); brand.className = 'vfg-access-brand'; brand.textContent = 'Vänskapsförbundet Sverige–Israel';
    const title = document.createElement('h1'); title.id = 'vfg-access-title';
    title.textContent = state.reason === 'missing-link' ? 'Öppna formuläret via ditt mejl' : 'Formuläret kan inte öppnas just nu';
    card.setAttribute('aria-labelledby', title.id);
    const message = document.createElement('p'); message.setAttribute('role', 'status');
    message.textContent = state.reason === 'missing-link' ? 'Det här är ett personligt formulär. Den vanliga webbadressen räcker inte för att visa dina uppgifter.' : 'Länken kan ha gått ut eller återkallats, eller så gick det inte att läsa formuläret.';
    const steps = document.createElement('ol');
    for (const text of ['Gå tillbaka till mejlet från VSI:s administration.', 'Öppna den fullständiga länken i mejlet.', 'Om länken fortfarande inte fungerar, be administrationen om en ny.']) {
      const item = document.createElement('li'); item.textContent = text; steps.append(item);
    }
    const contact = document.createElement('a'); contact.href = 'mailto:administration@sverigeisrael.se'; contact.textContent = 'Kontakta VSI:s administration';
    card.append(brand, title, message, steps, contact);
    document.body.replaceChildren(card);
  }
  function init() {
    if (document.getElementById('vfg-dialog')) return;
    document.body.classList.add('vsi-form-page');
    for (const label of document.querySelectorAll('label:not([for])')) {
      const field = label.nextElementSibling;
      if (field?.matches('input, textarea, select') && field.id && !field.labels?.length) label.htmlFor = field.id;
    }
    const make = (tag, text, cls) => {
      const element = document.createElement(tag);
      if (text) element.textContent = text;
      if (cls) element.className = cls;
      return element;
    };
    const button = (text, cls) => { const element = make('button', text, cls); element.type = 'button'; return element; };
    const host = key === 'arende' ? document.querySelector('#innehall') :
      document.querySelector('#blankett, main, .kort');
    if (!host) return;
    const dialog = make('dialog', null, 'vfg-dialog'); dialog.id = 'vfg-dialog';
    dialog.setAttribute('aria-labelledby', 'vfg-title');
    const head = make('div', null, 'vfg-head'), title = make('h2', content.title); title.id = 'vfg-title';
    const close = button('Stäng ×', 'vfg-close'); close.setAttribute('aria-label', 'Stäng hjälpen');
    close.addEventListener('click', () => dialog.close()); head.append(title, close);
    const body = make('div', null, 'vfg-body');
    const message = make('p', null, 'vfg-message'); message.setAttribute('role', 'status');
    const foot = make('div', null, 'vfg-foot'), done = button('Jag förstår – stäng hjälpen', 'vfg-done');
    done.addEventListener('click', () => dialog.close()); foot.append(done); dialog.append(head, body, foot);
    const status = make('p', null, 'vfg-status'); status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    document.body.append(dialog, status);
    let active = null, timer = null;
    const clear = () => { clearTimeout(timer); active?.classList.remove('vfg-highlight'); active = null; };
    const blocked = element => {
      for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
        if (ancestor.hidden || getComputedStyle(ancestor).display === 'none' || getComputedStyle(ancestor).visibility === 'hidden') return true;
      }
      return false;
    };
    const find = selector => { try { return document.querySelector(selector); } catch { return null; } };
    const currentContent = () => {
      const notice = content.readOnly && find(content.readOnly.selector);
      return notice && !blocked(notice) ? {...content, ...content.readOnly} : content;
    };
    function showTarget(target, label) {
      if (!target || blocked(target)) { message.textContent = 'Det här steget är inte tillgängligt i den aktuella vyn.'; return; }
      clear();
      for (let ancestor = target.parentElement; ancestor; ancestor = ancestor.parentElement) {
        if (ancestor.tagName === 'DETAILS') ancestor.open = true;
      }
      dialog.close();
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({behavior: reduced ? 'instant' : 'smooth', block: 'center'});
      let focus = target;
      if (target.disabled) focus = target.closest('fieldset, .steg-rad, .sektion') || target.parentElement;
      if (!focus.matches('input, textarea, select, button, a[href], summary, [tabindex]')) focus.tabIndex = -1;
      focus.focus({preventScroll:true});
      target.classList.add('vfg-highlight'); active = target; timer = setTimeout(clear, 3000);
      status.textContent = 'Nu visas: ' + label + '.';
    }
    function open() {
      const current = currentContent(); title.textContent = current.title;
      clear(); body.replaceChildren();
      body.append(make('p', current.intro, 'vfg-lead'), make('p', 'Välj Visa mig för att gå till rätt ställe på sidan.', 'vfg-explain'));
      const short = make('div', null, 'vfg-short'), list = make('ol');
      short.append(make('strong', 'Kortversion'));
      current.short.forEach(text => list.append(make('li', text))); short.append(list); body.append(short);
      const steps = make('ol', null, 'vfg-steps');
      for (const [heading, text, selector] of current.steps) {
        const target = find(selector);
        if (!target || blocked(target)) continue;
        const step = make('li'); step.append(make('h3', heading), make('p', text));
        const show = button('Visa mig', 'vfg-show'); show.dataset.vfgTarget = selector;
        show.setAttribute('aria-label', 'Visa mig: ' + heading);
        show.addEventListener('click', () => showTarget(find(selector), heading)); step.append(show); steps.append(step);
      }
      body.append(steps);
      if (!steps.children.length) body.append(make('p', 'Fälten är inte tillgängliga i den här vyn. Öppna din aktuella personliga länk från mejlet eller kontakta administrationen.', 'vfg-notice'));
      const faq = make('div', null, 'vfg-faq'); faq.append(make('h3', 'Vanliga frågor'));
      current.faq.forEach(([question, answer]) => { const detail = make('details'); detail.append(make('summary', question), make('p', answer)); faq.append(detail); });
      message.textContent = ''; body.append(faq, message);
      if (!dialog.open) dialog.showModal();
    }
    const trigger = () => {
      const row = make('div', null, 'vfg-trigger-row'), help = button('Hjälp – så fyller du i', 'vfg-trigger');
      help.setAttribute('aria-haspopup', 'dialog'); help.setAttribute('aria-controls', dialog.id);
      help.addEventListener('click', open); row.append(help); return row;
    };
    const introduction = make('section', null, 'vfg-introduction');
    introduction.setAttribute('aria-label', 'Så använder du formuläret');
    introduction.append(make('p', content.intro), trigger());
    // Keep guide controls outside actual forms: existing submit handlers may select their first button.
    const header = host.querySelector(':scope > .header, :scope > header, :scope > #bl-header, :scope > h1');
    if (header) header.after(introduction); else host.prepend(introduction);
    const finish = make('section', null, 'vfg-finish'); finish.setAttribute('aria-label', 'Efter inskickning');
    finish.append(make('h2', 'Vad händer sedan?'), make('p', content.after), trigger());
    const footer = host.querySelector(':scope > .footer');
    if (footer) footer.before(finish); else host.append(finish);
    const refreshCopy = () => {
      const current = currentContent();
      introduction.querySelector('p').textContent = current.intro;
      finish.querySelector('p').textContent = current.after;
    };
    refreshCopy();
    const readOnlyNotice = content.readOnly && find(content.readOnly.selector);
    if (readOnlyNotice) new MutationObserver(refreshCopy).observe(readOnlyNotice, {attributes:true, attributeFilter:['style','hidden']});
    const invalidPost = key === 'inlagg' && document.getElementById('ogiltig');
    if (invalidPost) {
      const refreshVisibility = () => { const unavailable = !blocked(invalidPost); introduction.hidden = unavailable; finish.hidden = unavailable; };
      refreshVisibility();new MutationObserver(refreshVisibility).observe(invalidPost, {attributes:true,attributeFilter:['style','hidden']});
    }
  }
  function start() {
    const state = window.VsiSecure?.getState?.();
    if (state?.status === 'loading') return;
    if (state?.status === 'unavailable') { showUnavailable(state); return; }
    init();
  }
  // The form's existing rejection handler may replace the body. Wait until it has run.
  window.addEventListener('vsi-form-status', () => setTimeout(start, 0));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true}); else start();
})();
