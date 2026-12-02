# 019: every phone number off the site except OMH's own

Asked for by the CEO, 2 December 2026, through Rafiul.

## What is being removed, and what is not

The site shows OMH's real number, `020 3489 3934`, in 243 `tel:` links, and
that stays exactly as it is. Alongside it the voice-agent pages carry about 125
**fictional** numbers from Ofcom's reserved drama ranges (`0161 496 0xxx`,
`0121 496 0xxx`, `0117 496 0xxx`, `0113 496 0xxx`, `020 7946 0xxx`). Nobody
holds those numbers, so a visitor who rings one gets a dead line. They go.

Deliberately **not** touched, each for a reason:

| Kept | Why |
|---|---|
| `020 3489 3934` everywhere | It is OMH's own number. The instruction exempts it. |
| `0800 111 999` (14 places, HVAC and plumbing demos) | The real National Gas Emergency Service. The demo transcript says "if you smell gas, call the National Gas Emergency Service now on 0800 111 999". Cutting the number leaves a safety instruction a reader cannot act on. Its own decision, not this one. |
| `07700 900111` in `components/dashboard/CampaignStart.tsx` | The example row in the reactivation CSV box, on the internal dashboard, not the public site. The row has to carry a phone column or it stops being a usable example, and a real number there would enrol a real person. |
| `07700 900123` in four `widget/convex/*.ts` files | Code comments explaining phone-number normalisation. Not rendered anywhere. |

## The five shapes, and what each becomes

| # | Shape | Count | Becomes |
|---|---|---|---|
| 1 | `"num":"0161 496 0123"` inside the `data-biz` JSON | 49 | key deleted |
| 2 | `<span class="tnum" data-brand-num>0121 496 0147</span>, ` in the demo card | 16 | span and its trailing comma deleted, city alone remains |
| 3 | `set('[data-brand-num]', b.num)` in the two demo scripts | 2 | line deleted, and `num` dropped from the TS type |
| 4 | `"Enter a UK phone number, for example 0161 496 0123."` | 5 | `"Enter a UK phone number."` |
| 5 | `<p …>For example <span class="tnum">0121 496 0147</span></p>` in the "cities we cover" grid | ~40 | whole `<p>` deleted, city heading stays |
| 6 | the missed-call row's caller number | 2 | reads `Missed call` instead |

## Judgement calls worth Rafiul's eye

**Shape 5, the cities grid.** Each city tile is a heading plus "For example
0121 496 0147". The number was the tile's content; after this the tile is the
city name alone. That is a visible change to that section, and it is the one
place where removing the numbers takes something away rather than tidying up.

**Shape 6.** A missed-call card showing an icon, a number and a time becomes an
icon, the words "Missed call" and the time. New copy, three words, written here
rather than taken from anywhere.

## Done means

- No drama-range number left under `lib/`, `app/` or `components/`.
- `020 3489 3934` count unchanged: 104 in source, 243 `tel:` links.
- `npm run build` clean, and `tsc` with no new source error.
- `/ai-voice-agents`, `/ai-voice-agents/dental` and one `[industry]/[city]`
  page opened in a real browser and looked at, both the demo card and the
  cities grid, before this is called done.

## Tasks

- [x] 1. Shapes 1 to 3: the demo card and its two scripts
- [x] 2. Shape 4: the form error messages
- [x] 3. Shape 5: the cities grid
- [x] 4. Shape 6: the two missed-call rows
- [x] 5. Build, tsc, and the grep count
- [x] 6. Browser: three pages, screenshotted and looked at

---

## What actually happened

Three shapes turned up that the first survey missed, found by grepping again
after each pass rather than trusting the first inventory:

| Extra shape | Count | Became |
|---|---|---|
| `Call <span class="tnum">0117 496 0135</span>` chip on the two archived pages | 2 | `Call` |
| `<p …>020 7946 0321</p>`, the caller card's number line | 4 | line deleted, card keeps "Incoming call" and the quote |
| `Incoming, 020 7946 0321` | 2 | `Incoming call` |
| `<span class="tnum">020 7946 0321</span> · Sun 19:12` | 2 | the time alone |
| `<p …tnum>0161 496 0123 · Albion Square Dental</p>` caption | 3 | the business name alone |

Totals removed: **123** across **27 files**, plus the `data-brand-num` setter
in both demo scripts and the now-unused `num: string` on the TS type.

`020 3489 3934` untouched: 196 occurrences in source, every `tel:` link still
`+442034893934`.

## Evidence

- `npm run build` exit 0.
- `tsc --noEmit`: 0 source errors. The 18 that remain are all in the stale
  generated `.next/types/validator.ts` and predate this change.
- Served the production build on :3100 and swept **27 routes**, every industry
  page, both city pages, the three archived variants, the receptionist page,
  the home page and Contact Us: **zero** drama-range numbers in the rendered
  HTML, `020 3489 3934` still present.
- Looked at four of them in a real browser, not only at the HTML:
  the demo phone card now reads "Albion Square Dental / Manchester" with no
  dangling comma; the local-cover grid is unchanged because its badges carry a
  dialling code, not a number; the area panel reads "Local numbers with 020 /
  London"; the caller card reads "Incoming call" above the quote; the
  missed-call tile reads "Missed call / Sun 19:12, branch closed".

## Still open for a decision

1. **`0800 111 999`**, 14 places in the HVAC and plumbing demos. Left in. It is
   the real National Gas Emergency Service and the line it sits in is safety
   advice. Removing it is a content decision, not a tidy-up.
2. **The dialling-code badges** ("Local 020 number", "Local 0121 number") and
   the big `020` in the area panel. These are area codes, not phone numbers,
   and nobody can ring them. Left in, because they are what that whole section
   is about.
3. **Nothing is deployed.** Local build only, no push.
