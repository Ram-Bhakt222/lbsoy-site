# Partners, logo and brand

## Partners

The partner list lives in `lib/partners.ts`. It feeds `/partners` (full grid by category, FAQ) and the logo strip on the home page.

Rules:

1. Only list an organization Ram has confirmed as a partner.
2. `show: false` keeps an entry in the file but off the site. Hyatt is held this way until Ram confirms, because the Hyatt / Qigong / International Day of Yoga plan is not public yet.
3. No `logo` means the name is shown as text. The Los Angeles County Public Health Nurses entry works this way so the county seal is not used.
4. Add a `url` only after checking it.
5. Do not describe what the school did for a partner unless Ram supplies and approves the wording.
6. `featured: true` puts a logo in the home page strip. Keep it to about eight.

To add a partner: drop a logo (about 420px on the long side, WebP or PNG, white margins trimmed) in `public/images/partners/`, then add an entry with `slug`, `name`, `category`, `logo`, `width` and `height`.

The first 18 logos came from the "lbsoy company logos" Drive folder. Two files were cleaned up: Westin had a fake transparency checkerboard baked in, and Bixby had a grey backdrop.

## Logo

- `public/images/lbsoy-logo.png` (512px, transparent) is the main logo. It is used in `localBusinessSchema` and on `/partners`.
- `public/images/lbsoy-logo-160.png` is the nav and footer size.
- `app/icon.png`, `app/apple-icon.png` and `app/favicon.ico` are generated from the same artwork.

## Brand colors

From the Drive file `Lbsoy-Logo-red-heart.jpg`:

| Name | Hex | Use |
| --- | --- | --- |
| Logo blue | `#0094DA` | Logo, decorative accents, accents on dark backgrounds |
| Heart red | `#FE0002` | Logo heart, small accents |
| Action blue | `#006FA8` | Buttons, links, labels. 5.5:1 on white |
| Deep blue | `#0B4F78` | Hover states, dark sections, link text. 8.7:1 on white |
| Heart red, text-safe | `#D60012` | Red text. 5.4:1 on white |

`#0094DA` is only 3.4:1 on white, so it is not used for body text or white-text buttons. The CSS variables are in `app/globals.css`. The old names (`--sage`, `--warm-cream`) were kept so existing pages pick up the new colors without edits.
