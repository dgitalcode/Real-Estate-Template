const data = JSON.parse(document.getElementById('data').textContent);
const $ = (selector, from = document) => from.querySelector(selector);
const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);
const number = (value, options) => new Intl.NumberFormat(data.locale, options).format(value);

/* Dialogs: the browser handles focus and the Escape key */
for (const button of $$('[data-open]')) button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
for (const dialog of $$('dialog')) dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('[data-close], a')) dialog.close();
});
for (const button of $$('[data-photo]')) button.addEventListener('click', () => {
  const viewer = $('#viewer');
  const alt = $('img', button).alt;
  Object.assign($('img', viewer), { src: button.dataset.photo, alt });
  $('figcaption', viewer).textContent = alt;
  viewer.showModal();
});

/* The menu of homes: it closes when a link leads to a part of the same page */
$('#site-menu').addEventListener('click', (event) => { if (event.target.closest('a')) event.currentTarget.hidePopover(); });

/* List: filters are kept in the address, so a search can be shared */
const filter = $('#filter');
if (filter) {
  const { kind, bedrooms, yours } = filter.elements;
  const homes = $$('.home');
  const plural = new Intl.PluralRules(data.code);
  const unit = data.code === 'ar' ? 'م²' : 'm²';
  const wanted = new URLSearchParams(location.search);
  for (const field of [kind, bedrooms, yours]) {
    const before = field.value;
    if (wanted.has(field.name)) field.value = wanted.get(field.name);
    if (field.value === '' && field !== yours && wanted.get(field.name)) field.value = before;
  }

  function show() {
    let found = 0;
    const size = Number(yours.value);
    for (const home of homes) {
      const fits = (!kind.value || home.dataset.kind === kind.value) && Number(home.dataset.bedrooms) >= Number(bedrooms.value);
      home.hidden = !fits;
      found += fits;
      const square = $('.yours', home);
      for (const side of ['width', 'height']) square.setAttribute(side, Math.sqrt(size).toFixed(2));
      $('.ratio', home).textContent = fill(data.ratio, { x: number(home.dataset.area / size, { maximumFractionDigits: 1 }) });
    }
    $('.yours-field output').textContent = `${number(size)}\u00a0${unit}`;
    $('.found', filter).textContent = fill(data.count[plural.select(found)] ?? data.count.other, { n: found });
    $('.none').hidden = found > 0;
  }
  function remember() {
    const search = new URLSearchParams();
    for (const field of [kind, bedrooms, yours]) if (field.value && field.value !== field.defaultValue) search.set(field.name, field.value);
    history.replaceState(null, '', `${location.pathname}${search.size ? `?${search}` : ''}${location.hash}`);
  }
  const tools = $('.tools');
  tools.addEventListener('input', show);
  tools.addEventListener('change', remember);
  filter.addEventListener('submit', (event) => event.preventDefault());
  $('.none button').addEventListener('click', () => { kind.value = ''; bedrooms.value = ''; show(); remember(); kind.focus(); });
  tools.hidden = false;
  show();
}

/* Plan and list of rooms light up together */
for (const part of $$('[data-room]')) {
  const both = $$(`[data-room="${part.dataset.room}"]`);
  part.addEventListener('pointerenter', () => both.forEach((el) => el.classList.add('lit')));
  part.addEventListener('pointerleave', () => both.forEach((el) => el.classList.remove('lit')));
}

/* Monthly payment */
const loan = $('.loan');
if (loan) {
  const { down, years, rate } = $('form', loan).elements;
  const text = data.loan;
  const money = (value) => number(value, { style: 'currency', currency: data.currency, maximumFractionDigits: 0 });
  const show = () => {
    const price = Number(loan.dataset.price);
    const borrowed = price * (1 - down.value / 100);
    const months = years.value * 12;
    const monthly = rate.value / 1200;
    const payment = monthly ? (borrowed * monthly) / (1 - (1 + monthly) ** -months) : borrowed / months;
    const [downOut, yearsOut, rateOut] = $$('output', loan);
    downOut.textContent = `${money(price - borrowed)} (${number(down.value / 100, { style: 'percent' })})`;
    yearsOut.textContent = fill(text.yearsValue, { n: years.value });
    rateOut.textContent = number(rate.value / 100, { style: 'percent', minimumFractionDigits: 1 });
    $('.result', loan).textContent = fill(text.result, { amount: money(payment) });
  };
  loan.addEventListener('input', show);
  $('form', loan).addEventListener('submit', (event) => event.preventDefault());
  loan.hidden = false;
  show();
}

/* Request a visit */
{
  const form = $('#visit-form');
  const text = data.visit;
  const { date, phone } = form.elements;
  const answer = $('.answer', form);
  const button = $('button', form);
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const isClosed = (day) => data.closedDays.includes(DAYS[new Date(`${day}T12:00:00Z`).getUTCDay()]);
  const later = (days) => {
    const day = new Date();
    day.setDate(day.getDate() + days);
    return [day.getFullYear(), day.getMonth() + 1, day.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
  };
  form.noValidate = true;
  const start = () => { date.min = later(1); date.value = [1, 2, 3, 4, 5, 6, 7].map(later).find((day) => !isClosed(day)) ?? ''; };
  start();

  function say(message, field) {
    answer.textContent = message;
    for (const control of form.elements) control.removeAttribute('aria-invalid');
    if (field) { field.setAttribute('aria-invalid', 'true'); field.focus(); }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.elements._gotcha.value) return;
    for (const name of ['date', 'name', 'phone']) {
      if (!form.elements[name].value.trim()) return say(fill(text.required, { field: text[name] }), form.elements[name]);
    }
    if (date.value < later(1)) return say(text.past, date);
    if (isClosed(date.value)) return say(text.closed, date);
    if (phone.value.replace(/\D/g, '').length < 8) return say(text.badPhone, phone);

    if (data.whatsapp) {
      const values = Object.fromEntries(new FormData(form));
      const day = new Date(`${values.date}T12:00:00Z`).toLocaleDateString(data.locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
      const message = fill(text.whatsapp, { ...values, agency: data.agency, date: day, part: values.part.toLowerCase() }) + (values.note ? `\n${values.note}` : '');
      open(`https://wa.me/${data.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      return say('');
    }
    if (!data.endpoint) return say(data.demo ? text.demo : fill(text.fail, { phone: data.phone }));

    button.disabled = true;
    say(text.sending);
    try {
      const response = await fetch(data.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      start();
      say(text.ok);
    } catch {
      say(fill(text.fail, { phone: data.phone }));
    }
    button.disabled = false;
  });
}
