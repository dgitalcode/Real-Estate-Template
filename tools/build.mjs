// Writes every page from the files in content/. Usage: node tools/build.mjs
// No packages needed. The pages are plain HTML and can be hosted anywhere.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { areaOf, drawLevel, isIndoor, size, totals } from './plan.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => JSON.parse(readFileSync(join(root, 'content', `${name}.json`), 'utf8'));
/** Every plan in the list is drawn on a sheet of this size in metres, which is what keeps them to one scale. */
export const SHEET = { w: 36, h: 18, left: 0.5, top: 1.6, between: 2.5 };
const LANGUAGES = ['en', 'fr', 'ar'];

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);
const ltr = (value) => `<bdi dir="ltr">${esc(value)}</bdi>`;
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function photo(base, name, alt, sizes, attributes = 'loading="lazy"') {
  const set = [640, 1024, 1536].map((w) => `${base}images/${name}-${w}.webp ${w}w`).join(', ');
  return `<img src="${base}images/${name}-1024.webp" srcset="${set}" sizes="${sizes}" width="1536" height="1024" alt="${esc(alt)}" decoding="async" ${attributes}>`;
}

const width = (home) => home.levels.reduce((sum, level) => sum + size(level.rooms).w, (home.levels.length - 1) * SHEET.between);
const start = (home, rtl) => (rtl ? SHEET.w - SHEET.left - width(home) : SHEET.left);

/** All levels of a home side by side on the common sheet. */
export function sheet(home, rtl) {
  let x = start(home, rtl);
  return home.levels.map((level, i) => {
    const drawn = drawLevel(level, { x, y: SHEET.top, entry: i === 0 });
    x += size(level.rooms).w + SHEET.between;
    return drawn;
  }).join('');
}

function tools(t, agency) {
  const money = new Intl.NumberFormat(t.locale, { style: 'currency', currency: agency.currency, maximumFractionDigits: 0 });
  const metres = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 });
  const plural = new Intl.PluralRules(t.code);
  const unit = t.code === 'ar' ? 'م²' : 'm²';
  return {
    count: (forms, n) => fill(forms[plural.select(n)] ?? forms.other, { n }),
    area: (n) => `<bdi>${metres.format(n)}\u00a0${unit}</bdi>`,
    price: (home) => `<bdi>${esc(home.kind === 'rent' ? fill(t.home.month, { price: money.format(home.price) }) : money.format(home.price))}</bdi>`,
  };
}

function shell({ t, agency, homes, languages, path, depth, title, description, image, data, structured, main }) {
  const base = '../'.repeat(depth);
  const home = t.code === 'en' ? base : `${base}${t.code}/`;
  const folder = (code) => (code === 'en' ? '' : `${code}/`);
  const { price, count } = tools(t, agency);
  const front = path ? home : '';
  const plans = homes.map((h) => `
    <a href="${home}homes/${h.id}/"${path === `homes/${h.id}/` ? ' aria-current="page"' : ''}>
      <svg class="plan" viewBox="0 0 ${SHEET.w} ${SHEET.h}" aria-hidden="true">${sheet(h, t.dir === 'rtl')}</svg>
      <b>${esc(t.list[h.id].name)}</b>
      <span>${price(h)}</span>
      <span>${esc(count(t.count.bedrooms, totals(h).bedrooms))}</span>
    </a>`).join('');
  const switcher = Object.values(languages).map((l) =>
    `<a href="${base}${folder(l.code)}${path}${!base && !folder(l.code) && !path ? './' : ''}" lang="${l.code}" hreflang="${l.code}"${l.code === t.code ? ' aria-current="true"' : ''} aria-label="${esc(l.short)}, ${esc(l.label)}">${esc(l.short)}</a>`).join('');
  const address = (code) => `${agency.url}/${folder(code)}${path}`;
  return `<!doctype html>
<html lang="${t.code}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${agency.demo ? '<meta name="robots" content="noindex">\n' : ''}<meta name="theme-color" content="#f1f4f2">
<link rel="canonical" href="${address(t.code)}">
${LANGUAGES.map((c) => `<link rel="alternate" hreflang="${c}" href="${address(c)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${address('en')}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${address(t.code)}">
<meta property="og:image" content="${agency.url}/images/${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}images/icon.svg" type="image/svg+xml">
<link rel="preload" href="${base}fonts/${t.code === 'ar' ? 'readex-arabic' : 'archivo-latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css">
<script type="application/ld+json">${json(structured)}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="top">
  <a class="logo" href="${home || './'}">${esc(agency.name)}</a>
  <nav class="wide">
    <button type="button" class="homes-button" popovertarget="site-menu">${esc(t.nav.homes)}</button>
    <a href="${front}#sell">${esc(t.nav.sell)}</a>
  </nav>
  <a class="call wide" href="tel:${agency.phone.replace(/[^\d+]/g, '')}">${ltr(agency.phone)}</a>
  <nav class="languages wide" aria-label="${esc(t.languages)}">${switcher}</nav>
  <a class="button" href="#visit">${esc(t.nav.visit)}</a>
  <button type="button" class="menu-button" popovertarget="site-menu">${esc(t.menuButton)}</button>
</header>
<div id="site-menu" class="site-menu" popover>
  <nav class="plans" aria-label="${esc(t.nav.homes)}">${plans}
  </nav>
  <nav class="more"><a href="${front}#homes">${esc(t.hero.action)}</a><a class="narrow" href="${front}#sell">${esc(t.nav.sell)}</a><a class="narrow" href="tel:${agency.phone.replace(/[^\d+]/g, '')}">${ltr(agency.phone)}</a></nav>
  <nav class="languages narrow" aria-label="${esc(t.languages)}">${switcher}</nav>
</div>
<main id="main">
${main(base, home)}
</main>
<footer>
  <p class="logo">${esc(agency.name)}</p>
  <address>${ltr(`${agency.address.street}, ${agency.address.postalCode} ${agency.address.city}`)}<br><a href="tel:${agency.phone.replace(/[^\d+]/g, '')}">${ltr(agency.phone)}</a><br><a href="mailto:${esc(agency.email)}">${ltr(agency.email)}</a></address>
  <div>${agency.demo ? `<p>${esc(t.footer.demo)}</p>` : ''}<p><a href="https://www.dgitalcode.com">${esc(t.footer.credit)}</a></p></div>
</footer>
<script type="application/json" id="data">${json({
    agency: agency.name, demo: agency.demo, whatsapp: agency.whatsapp.replace(/\D/g, ''), endpoint: agency.formEndpoint, phone: agency.phone,
    closedDays: agency.closedDays, currency: agency.currency, locale: t.locale, visit: t.visit, ...data })}</script>
<script type="module" src="${base}site.js"></script>
</body>
</html>
`;
}

function visitForm(t, agency, homes, chosen) {
  const v = t.visit;
  const field = (name, control) => `<div class="field"><label for="${name}">${esc(v[name])}</label>${control}</div>`;
  const name = (home) => `${t.list[home.id].name}${t.code === 'ar' ? '،' : ','} ${t.list[home.id].place}`;
  return `
  <section id="visit" class="visit">
    <div>
      <h2>${esc(chosen ? v.titleHome : v.title)}</h2>
      <p>${esc(v.text)}</p>
    </div>
    <form id="visit-form" method="post"${agency.formEndpoint ? ` action="${esc(agency.formEndpoint)}"` : ''}>
      ${chosen ? `<input type="hidden" name="home" value="${esc(name(chosen))}">` : field('home', `<select id="home" name="home">${homes.map((home) => `<option>${esc(name(home))}</option>`).join('')}</select>`)}
      <div class="pair">
        ${field('date', '<input type="date" id="date" name="date" required>')}
        ${field('part', `<select id="part" name="part"><option>${esc(v.morning)}</option><option>${esc(v.afternoon)}</option></select>`)}
      </div>
      <div class="pair">
        ${field('name', '<input id="name" name="name" autocomplete="name" maxlength="80" required>')}
        ${field('phone', '<input type="tel" id="phone" name="phone" autocomplete="tel" maxlength="30" dir="ltr" required>')}
      </div>
      ${field('note', '<textarea id="note" name="note" rows="3" maxlength="500"></textarea>')}
      <input class="trap" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="button">${esc(agency.whatsapp ? v.sendWhatsapp : v.send)}</button>
      <p class="answer" role="status"></p>
    </form>
  </section>`;
}

export function indexPage(agency, homes, languages, code) {
  const t = languages[code];
  const { count, area, price } = tools(t, agency);
  const first = homes.find((home) => home.id === agency.firstScreen) ?? homes[0];
  const heroSize = size(first.levels[0].rooms);
  const phone = agency.phone;

  const row = (base) => (home, i) => {
    const text = t.list[home.id];
    const sum = totals(home);
    return `
      <li class="home" data-kind="${home.kind}" data-bedrooms="${sum.bedrooms}" data-area="${sum.area}">
        <a class="home-photo" href="homes/${home.id}/" tabindex="-1" aria-hidden="true">${photo(base, home.photos[0], '', '(min-width: 62rem) 40vw, 100vw')}</a>
        <div class="home-text">
          <h3><a href="homes/${home.id}/">${esc(text.name)}</a></h3>
          <p class="place">${esc(text.place)}</p>
          <p class="price">${price(home)}</p>
          <p class="facts"><span>${area(sum.area)}</span> <span>${esc(count(t.count.bedrooms, sum.bedrooms))}</span> <span>${esc(count(t.count.levels, sum.levels))}</span></p>
        </div>
        <div class="home-plan">
          <p class="ratio"></p>
          <svg class="plan" viewBox="0 0 ${SHEET.w} ${SHEET.h}" aria-hidden="true">${sheet(home, t.dir === 'rtl')}<rect class="yours" x="${start(home, t.dir === 'rtl')}" y="${SHEET.top}" width="0" height="0"/></svg>
        </div>
      </li>`;
  };

  return shell({
    t, agency, homes, languages, path: '', depth: code === 'en' ? 0 : 1, title: t.title, description: t.description, image: 'share.jpg',
    data: { count: t.count.homes, code, ratio: t.homes.ratio },
    structured: { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: agency.name, description: t.description, url: agency.url, image: `${agency.url}/images/share.jpg`, telephone: agency.phone, email: agency.email, address: { '@type': 'PostalAddress', streetAddress: agency.address.street, postalCode: agency.address.postalCode, addressLocality: agency.address.city, addressCountry: agency.address.country } },
    main: (base) => `
  <section class="hero">
    <h1>${esc(t.hero.title)}</h1>
    <a class="hero-photo" href="homes/${first.id}/">${photo(base, first.photos[0], t.list[first.id].photos[0], '(min-width: 62rem) 58vw, 100vw', 'fetchpriority="high"')}</a>
    <div class="hero-side">
      <svg class="plan draw" viewBox="-0.3 -1.4 ${heroSize.w + 0.6} ${heroSize.h + 1.6}" aria-hidden="true">${drawLevel(first.levels[0], { entry: true })}</svg>
      <p>${esc(t.hero.text)}</p>
      <a class="button" href="#homes">${esc(t.hero.action)}</a>
    </div>
  </section>

  <section id="homes" class="homes">
    <h2>${esc(t.homes.title)}</h2>
    <div class="tools" hidden>
    <form id="filter" class="filter">
      <div><label for="kind">${esc(t.homes.kind)}</label><select id="kind" name="kind"><option value="">${esc(t.homes.all)}</option><option value="sale">${esc(t.homes.sale)}</option><option value="rent">${esc(t.homes.rent)}</option></select></div>
      <div><label for="bedrooms">${esc(t.homes.bedrooms)}</label><select id="bedrooms" name="bedrooms"><option value="">${esc(t.homes.any)}</option>${[2, 3, 4].map((n) => `<option value="${n}">${esc(fill(t.homes.atLeast, { n }))}</option>`).join('')}</select></div>
      <p class="found" role="status"></p>
    </form>
    <div class="yours-field"><label for="yours">${esc(t.homes.yours)} <output for="yours"></output></label><input type="range" id="yours" form="filter" name="yours" min="20" max="300" step="5" value="80"></div>
    </div>
    <ul>${homes.map(row(base)).join('')}
    </ul>
    <p class="none" hidden>${esc(t.homes.none)} <button type="button" class="link">${esc(t.homes.reset)}</button></p>
  </section>

  <section id="sell" class="sell">
    <h2>${esc(t.sell.title)}</h2>
    <ol>${t.sell.steps.map((step) => `<li><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`).join('')}</ol>
    <a class="button" href="tel:${phone.replace(/[^\d+]/g, '')}">${esc(t.sell.action).replace('{phone}', ltr(phone))}</a>
  </section>
${visitForm(t, agency, homes)}`,
  });
}

export function homePage(agency, homes, languages, code, home) {
  const t = languages[code];
  const { count, area, price } = tools(t, agency);
  const text = t.list[home.id];
  const sum = totals(home);
  const next = homes[(homes.indexOf(home) + 1) % homes.length];
  const widest = Math.max(...home.levels.map((level) => size(level.rooms).w));
  let number = 1;

  const levels = home.levels.map((level, i) => {
    const start = number;
    number += level.rooms.length;
    const { h } = size(level.rooms);
    const up = i === 0 ? 1.5 : 0.3;
    const name = home.levels.length > 1 ? fill(t.home.level, { n: i + 1 }) : '';
    return `
      <div class="level">
        ${name ? `<h3>${esc(name)}</h3>` : ''}
        <svg class="plan" viewBox="-0.3 ${-up} ${widest + 0.6} ${h + up + 0.3}" aria-hidden="true">${drawLevel(level, { first: start, entry: i === 0 })}</svg>
        <table>
          <thead class="quiet"><tr><th scope="col">${esc(t.home.room)}</th><th scope="col">${esc(t.home.size)}</th></tr></thead>
          <tbody>${level.rooms.map((room, j) => `<tr data-room="${start + j}"${isIndoor(room) ? '' : ' class="out"'}><th scope="row"><span>${start + j}</span>${esc(t.rooms[room.type])}</th><td>${area(areaOf(room))}</td></tr>`).join('')}</tbody>
        </table>
      </div>`;
  }).join('');

  const fact = (label, value) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`;
  const loan = home.kind === 'sale' ? `
  <section class="loan" data-price="${home.price}" hidden>
    <h2>${esc(t.loan.title)}</h2>
    <form>
      <div><label for="down">${esc(t.loan.down)} <output for="down"></output></label><input type="range" id="down" min="0" max="90" step="5" value="${agency.loan.downPayment}"></div>
      <div><label for="years">${esc(t.loan.years)} <output for="years"></output></label><input type="range" id="years" min="5" max="30" step="1" value="${agency.loan.years}"></div>
      <div><label for="rate">${esc(t.loan.rate)} <output for="rate"></output></label><input type="range" id="rate" min="0" max="10" step="0.1" value="${agency.loan.rate}"></div>
    </form>
    <div><p class="result" role="status"></p><p>${esc(t.loan.note)}</p></div>
  </section>` : '';

  return shell({
    t, agency, homes, languages, path: `homes/${home.id}/`, depth: code === 'en' ? 2 : 3,
    title: `${text.name}, ${text.place} | ${agency.name}`, description: text.text, image: `${home.photos[0]}-1024.webp`,
    data: { code, loan: t.loan },
    structured: {
      '@context': 'https://schema.org', '@type': 'RealEstateListing', name: `${text.name}, ${text.place}`, description: text.text, url: `${agency.url}/${code === 'en' ? '' : `${code}/`}homes/${home.id}/`,
      image: home.photos.map((p) => `${agency.url}/images/${p}-1536.webp`),
      offers: { '@type': 'Offer', price: home.price, priceCurrency: agency.currency, businessFunction: `http://purl.org/goodrelations/v1#${home.kind === 'rent' ? 'LeaseOut' : 'Sell'}` },
      about: { '@type': 'Accommodation', numberOfBedrooms: sum.bedrooms, numberOfBathroomsTotal: sum.bathrooms, yearBuilt: home.year, floorSize: { '@type': 'QuantitativeValue', value: sum.area, unitCode: 'MTK' } },
    },
    main: (base, start) => `
  <section class="sheet">
    <div class="sheet-head">
      <a href="${start}#homes">${esc(t.home.back)}</a>
      <h1>${esc(text.name)}</h1>
      <p class="place">${esc(text.place)}</p>
      <p class="price"><span>${esc(home.kind === 'rent' ? t.home.toRent : t.home.forSale)}</span> ${price(home)}</p>
      <p class="intro">${esc(text.text)}</p>
      <a class="button" href="#visit">${esc(t.visit.titleHome)}</a>
    </div>
    <div class="photos photos-${home.photos.length}">${home.photos.map((name, i) => `
      <button type="button" data-photo="${base}images/${name}-1536.webp" aria-label="${esc(t.home.enlarge)}: ${esc(text.photos[i])}">${photo(base, name, text.photos[i], i ? '(min-width: 62rem) 30vw, 50vw' : '(min-width: 62rem) 60vw, 100vw', i ? 'loading="lazy"' : 'fetchpriority="high"')}</button>`).join('')}
    </div>
    <dl class="numbers">${fact(t.home.area, area(sum.area))}${sum.terrace ? fact(t.home.terrace, area(sum.terrace)) : ''}${fact(t.homes.bedrooms, sum.bedrooms)}${fact(t.home.bathrooms, sum.bathrooms)}${fact(t.home.built, home.year)}${fact(t.home.energy, esc(home.energy))}</dl>
  </section>

  <section class="planned">
    <h2>${esc(t.home.plan)}</h2>
    <p>${esc(t.home.planText)}</p>
    <div class="levels levels-${home.levels.length}">${levels}
    </div>
  </section>
${loan}
${visitForm(t, agency, homes, home)}
  <a class="next" href="../${next.id}/"><span>${esc(t.home.next)}</span> <strong>${esc(t.list[next.id].name)}</strong></a>
  <dialog id="viewer" class="viewer"><button type="button" data-close>${esc(t.close)}</button><figure><img alt=""><figcaption></figcaption></figure></dialog>`,
  });
}

export function build() {
  const agency = read('agency');
  const homes = read('homes');
  const languages = Object.fromEntries(LANGUAGES.map((code) => [code, read(code)]));
  const files = {};
  const paths = [];
  for (const code of LANGUAGES) {
    const folder = code === 'en' ? '' : `${code}/`;
    paths.push(folder);
    files[`${folder}index.html`] = indexPage(agency, homes, languages, code);
    for (const home of homes) {
      paths.push(`${folder}homes/${home.id}/`);
      files[`${folder}homes/${home.id}/index.html`] = homePage(agency, homes, languages, code, home);
    }
  }
  files['robots.txt'] = `User-agent: *\nAllow: /\n${agency.demo ? '' : `Sitemap: ${agency.url}/sitemap.xml\n`}`;
  files['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${agency.url}/${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return files;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = build();
  // Pages of homes that left the list go away with their folder.
  for (const folder of ['homes', 'fr/homes', 'ar/homes']) rmSync(join(root, folder), { recursive: true, force: true });
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), text);
  }
  console.log(`${Object.keys(files).length} files written`);
}
