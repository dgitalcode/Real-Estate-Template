# Aurelia Estates, a real estate website with plans drawn to scale

A website for an estate agency in English, French and Arabic. Every home has a floor plan, and all plans share one scale, so visitors can compare sizes before they ask for a visit. Plain HTML, CSS and JavaScript: no framework, no packages, nothing to install on the server.

**[See the live demo](https://dgitalcode-real-estate.netlify.app/)**, also in [French](https://dgitalcode-real-estate.netlify.app/fr/) and [Arabic](https://dgitalcode-real-estate.netlify.app/ar/).

![The first screen: a photo of a house beside its floor plan](docs/home.webp)

| All homes, from every page | A home | Arabic, right to left |
|---|---|---|
| ![](docs/list.webp) | ![](docs/plan.webp) | ![](docs/arabic.webp) |

## What it does

- **Draws the plans.** You type the rooms in metres. Walls, doors, windows, beds and stairs are drawn for you, and the living area and number of bedrooms are counted from the same list.
- **Compares.** Visitors enter the size of their own home and see it on every plan.
- **A bar that stays.** Every home is one click away from every page, with its plan, price and bedrooms, and the visit button is always in reach.
- **Filters.** Buy or rent, and bedrooms. The search stays in the address, so it can be shared.
- **One page per home.** Photos, plan, list of rooms, monthly payment estimate, and an A4 sheet when printed.
- **Visit requests.** Sent to WhatsApp, or to any form service that accepts a POST. Closed days are refused.
- **Three languages.** Each page has its own address for search engines. Arabic is laid out right to left.
- **Accessible.** Works with the keyboard, respects reduced motion, and passes the automatic axe checks at 320 and 1300 pixels.

## Make it yours

You need [Node.js](https://nodejs.org) 20 or later on your computer, only to write the pages.

1. Edit the files in `content/`:
   - `agency.json`: name, address, phone, closed days, WhatsApp number
   - `homes.json`: price, rooms and pictures of each home
   - `en.json`, `fr.json`, `ar.json`: all texts, with the homes under `list`
2. Put your own pictures in `images/`. See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md).
3. Run `node tools/build.mjs`, then `node --test`.
4. Upload everything to your host.

To look at it on your computer: `python -m http.server 8080`, then open http://localhost:8080.

## Before you put it online

- Set `"demo": false`. Until then search engines are told to stay away, and the form says that nothing was sent.
- Set `whatsapp` or `formEndpoint` and send yourself a test request.
- Replace the homes and pictures. They are invented.
- Add what your country asks for: legal pages, fees, energy certificate, licence number.

## Limits

Plans are made of rectangles: a sloping wall or a round room is not possible. The payment is an estimate, not an offer. Homes are added in a file, not in an admin screen. Fonts are under the SIL Open Font License (see `fonts/`). The code and texts are under the [MIT License](LICENSE). The pictures are samples for the demo and are not part of it: replace them with your own.

Made by [D-GITALCODE](https://www.dgitalcode.com).
