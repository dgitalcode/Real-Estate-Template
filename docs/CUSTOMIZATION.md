# Change the template

## Add a home

1. Copy a home in `content/homes.json` and give it a new `id` (letters and hyphens). It becomes the address of the page.
2. Describe its rooms:

```json
{ "type": "bedroom", "x": 0, "y": 5, "w": 4, "h": 3.5, "id": "main" }
```

`x` and `y` are the distance in metres from the top left corner of the plan. `w` and `h` are the inside size.

- Types: `hall`, `landing`, `corridor`, `living`, `dining`, `kitchen`, `bedroom`, `bathroom`, `office`, `laundry`, `store`, `terrace`
- The first room of a level is where people come in
- Rooms need a shared wall of about one metre for a door. To choose which room a door opens from, give that room an `id` and write `"door": "that-id"`
- `stairs` is a rectangle inside a hall or landing, the same on both levels
- A `terrace` is outdoors and is not counted in the living area

3. Add its name, place, text and picture descriptions under `list` in `en.json`, `fr.json` and `ar.json`.
4. Run `node tools/build.mjs` and `node --test`. The tests name rooms that overlap, rooms without a door, and homes too wide for the common sheet.

The titles that say "Six homes" are in the language files.

## Agency

| Setting in `agency.json` | Meaning |
|---|---|
| `whatsapp` | Number with country code, digits only: `212600000000`. The visitor's WhatsApp opens with the message written. |
| `formEndpoint` | Address of a form service, used when `whatsapp` is empty. It receives `home`, `date`, `part`, `name`, `phone`, `note`. |
| `closedDays` | `sun`, `mon`, `tue`, `wed`, `thu`, `fri`, `sat` |
| `firstScreen` | The `id` of the home at the top of the first page |
| `loan` | Starting values of the payment estimate, in percent and years |

## Pictures

Save each picture as WebP, 3:2, in three widths, and use its name in `photos`: `garden-640.webp`, `garden-1024.webp`, `garden-1536.webp`. `share.jpg` (1200 x 630) appears when the link is shared.

## Colours and type

The first lines of `style.css` hold them.
