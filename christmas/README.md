# Yoga Tribe · Christmas + New Year landing page

Design preview for the Christmas + New Year offer page (suggested URL `/holiday-offer`). Same offer
as Black Friday, the 4-Week Mobility Reset, with the price raised to $250 (worth $499+).

- `index.html` is **version 1 (calm)**: one responsive page. Mobile is the main design (most
  traffic is from Meta ads); the desktop layout starts at 960px wide.
- `festive.html` is **version 2 (festive)**: the same content and layout with a stronger
  Christmas look (see "Festive version" below).
- `wreath.html` is **version 3 (wreath)**: a sunny Christmas-morning version with a new, centred
  hero (see "Wreath version" below).
- Open `index.html` in a browser to preview. No build step.

## Design direction

An Australian summer Christmas: no snow or snowflakes. It keeps the Black Friday brand, layout and
fonts, plus three festive touches:

1. **Coral gift ribbon.** A bow ties the hero video arch like a present, the price card is a gift
   tag, and the gift section shows a wrapped voucher.
2. **Gold sparkles** (`images/sparkle.svg`), used sparingly.
3. **A January 2027 calendar page** in the New Year section that holds the "easy to keep" resolution.

| Colour | Hex | Use |
|---|---|---|
| Ink | `#0D2B33` | headings, dark sections |
| Teal | `#007C89` | buttons, highlighted words, Pramod and final sections |
| Pale aqua | `#EDF8F7` | hero background |
| Cream | `#FFFBF5` | page background |
| Peach | `#FDEBDC` | gift and location sections |
| Coral | `#FF7A50` (fold `#E8603A`) | ribbon, bow, gift tag, "Gift the Reset" button |
| Gold | `#E2B547` | sparkles only (decoration, never text) |
| Mint | `#7FF0E6` | highlights on dark backgrounds |

Fonts are unchanged: Montserrat (headings) and Plus Jakarta Sans (body).

## Sections

1. Top banner
2. Hero
3. Offer strip
4. Problem
5. What's included
6. Gift (new)
7. New Year (new)
8. Your 4 weeks
9. Meet Pramod
10. Reviews
11. Location
12. FAQ
13. Final CTA (anchor `claim`)
14. Footer
15. Mobile sticky bar

## Festive version (`festive.html`)

It's still an Australian Christmas: no snow, with gum leaves and red NSW Christmas bush instead of
holly.

- **Hero:** a Christmas-night evergreen background with fairy lights along the top and three
  hanging baubles. A garland of gum leaves, Christmas bush and berries wraps the video arch, tied
  with a red bow, with a gold "15 SPOTS" tag. The headline has "2027" in gold.
- **Buttons:** Christmas red `#D4343F`. "Gift the Reset" is gold `#F2C14E`.
- **Offer strip:** red with gold sparkles.
- **Problem:** a gum-leaf and Christmas bush sprig on the photo arch.
- **Gift section:** red "wrapping paper" with a gold star pattern, and the voucher tied with a gold
  ribbon and bow.
- **New Year:** gold and mint fireworks, and a red calendar header.
- **Final CTA:** Christmas night with fairy lights and a red bow.

Extra vector art for Wix, all in `images/`:

| File | Use |
|---|---|
| `lights.svg` | Fairy lights. Tile it horizontally as a strip background. |
| `garland-arch.svg` | Garland. Same 480×660 frame as the hero visual; place it over the arch video. |
| `bauble-red.svg`, `bauble-gold.svg`, `bauble-mint.svg` | Hanging baubles |
| `bow-red.svg`, `bow-gold.svg` | Bows |
| `sprig.svg` | Gum leaves and Christmas bush |
| `firework-gold.svg`, `firework-mint.svg` | Fireworks |
| `star-pattern.svg` | Tiling background for the gift section |

## Wreath version (`wreath.html`)

A bright Aussie Christmas morning, in daylight rather than at night.

- **Hero:** a warm cream background (`#FFF6EA`) with a soft gold sun glow and gum-leaf sprigs in the
  top corners. The headline is centred, with "2027" in red. Below it, the exercise video sits in a
  round wreath of gum leaves, Christmas bush, berries and gold lights, tied with a red bow and a
  gold "15 SPOTS" tag. On desktop the $250 gift-tag card is on the left of the wreath and the
  button on the right. On mobile they stack: wreath, price, then button.
- **Offer strip and What's included:** eucalyptus green (`#2F6B4F` / `#1F4D3A`) with gold
  highlights.
- **Gift section:** red wrapping paper with a gold-ribboned voucher.
- **New Year:** fireworks and a red calendar.
- **Final CTA:** red with gold stars, a gold bow and a cream button.
- **Top banner:** says "NEW YEAR", as in the festive version.

Extra vector art: `images/wreath.svg` (520×520). Place the 400px round video at 60px from the
top and left inside it.

## Still to confirm (shown with a yellow dashed highlight on the page)

- Offer end date: banner, hero (tag and urgency line), final CTA
- Last start date: FAQ "When can I start?"
- Studio closure dates: FAQ and the Location card
- Gifting in Momence: if Momence can't sell gifts, delete the gift section and the gift FAQ
- Momence checkout URL: every "Claim my spot" button points to `#claim` for now, and "Gift the
  Reset" needs its own link if gifting goes ahead
- Offer video: the Black Friday talking-head video mentions Black Friday, so the What's included
  section shows a placeholder slot

## Notes for the Wix build

Everything is made from standard Wix elements: boxes and shapes, text, images, video boxes and
vector art.

- **Vector art to upload:** `images/bow.svg` and `images/sparkle.svg`
- **Logo:** `images/yoga-tribe-logo-ink.png` (dark teal) for the light hero, and
  `images/yoga-tribe-logo-white.png` for the footer
- **Gift tag and price tag:** a rounded box with a small circle for the hole. The string is a thin
  coral line.
- **Wrapped voucher:** a white box rotated −3°, two coral strips crossing it, and the bow on top
- **Calendar card:** a cream box rotated 2°, with a coral top strip and two small ink circles for
  the rings
- **Sticky bar:** on mobile, pin it to the screen on this page only. Do not use the site-wide
  Mobile Action Bar.
- **Sparkle twinkle:** optional. Skip it in Wix if it gets fiddly.

## Differences from the copy doc to check with Oshara

- The brief says "What's included list stays the same", but the copy doc has a new list (it adds a
  women's health workshop and drops Yin yoga and sound healing). The page uses the copy doc.
  Per-item prices are removed because the new items have no prices.
- The Black Friday "Before and after" section isn't in the copy doc, so it's left out. It can be
  added back if wanted.
- Black Friday terms (one per person, not refundable and so on) aren't in the copy doc, so the
  final CTA has no small print yet.
- Meet Pramod uses the full Black Friday heading and bio ("Guided by a yoga therapist, not just an
  instructor"), not the shorter "Meet your teacher" copy in the doc. Sachinthya asked for this.
- No "Your 4 weeks" headline is given, so the page keeps the Black Friday one: "What your 4 weeks
  look like".
