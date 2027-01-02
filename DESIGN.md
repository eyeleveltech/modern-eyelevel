# EyeLevel website: design rules

These rules keep every public page looking like one brand. Follow them for any new page, section or design file. Where `brand_guidelines.md` says something different, this file wins.

**Which part applies**

- **Part A** is the current design, used for Home, the main Services page, the case studies and the new About and Careers designs. Use it for every new design.
- **Part B** covers pages still in the older design, such as the single service pages. Use it only when editing those pages.

---

# Part A: current design

## 1. Colours

Use only these colours. They are the brand.

| Name | Code | Use it for |
|---|---|---|
| Lime `--lime` | `#e2fea5` | Theme colour: headings on green, section backgrounds, picture panels, founder photos |
| Cream `--cream` | `#f8ffe8` | Light section backgrounds, text on green |
| Forest deep `--forest-deep` | `#0e201b` | Darkest section background, footer |
| Forest `--forest` | `#173229` | Dark section background, headings on light sections, dark shapes in drawings |
| Forest mid `--forest-mid` | `#253e35` | Hero and closing section backgrounds |
| Mist `--mist` | `#cfe3c4` | Soft green picture panels and cards |
| Butter `--butter` | `#fcfac2` | Buttons, small tags, a picture panel now and then |
| Black `--black` | `#0a0a0a` | Outlines, hard shadows, body text on light sections |

- **Who We Grow (industry) pages stay green.** Use only the three greens (forest mid, forest, forest deep) as section backgrounds, with lime for headings and small highlights. A page may have one lime panel. No cream or lime sections. Cards and drawings there may also use moss `#3f5f51` and sage `#6f9478`.
- No bright yellow, blue, orange, red or purple in backgrounds, panels or drawings. The only bright yellow is the mascot. Client logos and photos keep their real colours.
- People's photos sit on lime. Use the same colour for everyone in a group.
- Headings are lime on green, and forest on cream, lime or mist.
- Text needs a contrast of at least 4.5 to 1.

## 2. Fonts

| Font | Use it for |
|---|---|
| Dela Gothic One | Headings, large numbers, short words inside drawings. Always uppercase. |
| Bricolage Grotesque | Everything else: paragraphs, buttons, links, forms, FAQ questions |

Never set paragraphs in Dela. Never add a third font.

## 3. Text sizes

Every heading of the same level is the same size on the whole page. Do not make one section's heading bigger or smaller to fit. If a heading is long, give it the full width.

| Text | Size (phone to desktop) | CSS |
|---|---|---|
| Section heading (H2) and big statements | 29 to 54 px | `clamp(1.8rem, 4.3vw, 3.4rem)`, line height 1.08 |
| Item heading (H3): founder names, card titles | 22 to 32 px | `clamp(1.35rem, 2.5vw, 2rem)`, line height 1.15 |
| Lead text: story, cards, intro and closing text | 18 to 22 px | `clamp(1.15rem, 1.6vw, 1.35rem)`, line height 1.55 |
| FAQ question | 18 to 21 px, weight 600 | `clamp(1.1rem, 1.7vw, 1.3rem)` |
| Normal text | 17 to 18 px | `1.125rem`, line height 1.65 |
| Large numbers (15, 12, 4, 0) | 58 to 102 px | `clamp(3.6rem, 7.4vw, 6.4rem)` |

- If a page has rows of four or five narrow columns, use the compact H3 for every H3 on that page: `clamp(1.35rem, 2vw, 1.6rem)`, 22 to 26 px. Never mix the two H3 sizes on one page.
- 16 px is the smallest size for reading text. Only words inside a drawing may be smaller, and only if the same words are in the text beside it.
- Keep paragraphs to about 65 characters a line.
- **The hero is the one exception.** It has one giant lime word, a white line under it and one hand-drawn underline. There is only one H1 on a page.

## 4. Spacing and layout

- Content is at most 1180 px wide, with 20 to 48 px at the sides: `--wrap: 1180px`, `--gut: clamp(20px, 4vw, 48px)`.
- Every section has the same space above and below: `--sec: clamp(72px, 9vw, 128px)`.
- The gap from a heading to its content is always `clamp(32px, 4vw, 56px)`.
- Headings are left-aligned. Only the hero is centred.
- Each section is a sheet with rounded top corners that overlaps the one above by `clamp(28px, 4vw, 56px)`.
- Sections next to each other use different backgrounds.
- Do not build a section as a row of identical small cards with icons. Choose a layout that suits the content.
- Check every page at 390, 820, 1366 and 1440 px. Nothing may scroll sideways, get cut off or overlap.

## 5. Shapes and buttons

- Outline: 3 px solid black on panels, cards and buttons.
- Corners: 28 px on panels and cards. Buttons are fully rounded.
- Shadows are hard and flat, such as `0 5px 0 #0a0a0a`. No blurred shadows, gradients or glass effects.
- Main button: butter fill, black text, black outline and hard shadow. It moves down when pressed.
- Second action: a plain underlined link. One main button per section.

## 6. Pictures and drawings

- Flat shapes with black outlines, in the brand colours only.
- A drawing must show what the text says: an office chair for "has sat in your chair", a scale for "we count what you count". If it does not explain the text, leave it out.
- Do not use the same drawing idea twice on a page.
- Do not invent numbers, results, client names or screens.

## 7. Mascot

- One in the hero and one in the closing section. A page may have one more in the middle, where it adds something, such as waving beside the address on About. Never one per card or one per section.
- All other sections use drawings, type or photos.
- Never use the realistic furry character with the bow tie.

## 8. People

- Keep photos small: a square lime panel, 132 px on phones and up to 232 px on desktop, with some space above the head.
- Heads are about the same size and height in every photo. The shoulders fill the panel from side to side, so no straight cut edges show.
- Name (H3), role and link sit beside the photo, with the short text below. No stars, stickers or patterns behind people.

## 9. Movement

- One main movement per section, and it must explain something. Text stays readable before, during and after it.
- Movement plays once when the section comes into view. It does not restart when the mouse passes over a heading.
- Anything that works with the mouse also works with touch and keyboard, with a visible focus outline.
- When a visitor has turned motion off, show the finished picture.

## 10. Copy

- Copy comes from the content document, word for word. Only hero text may be shortened.
- No small labels above headings, and no section numbers.
- No em dashes. No "By … / Last updated" lines.
- No prices or timelines, except the approved ranges in the cost calculator.

## 11. Where the styles live

| Page | File |
|---|---|
| Home | `frontend/src/components/sections/home/Home.module.css` |
| Main Services page | `frontend/src/styles/services.css` |
| Case studies | `frontend/src/styles/case-studies.css` |
| Who We Grow (industry pages) | `frontend/src/styles/industries.css` |
| About (design only) | `EyeLevel_About_Redesign.html` |
| Careers (design only) | `EyeLevel_Careers_Redesign.html` |

## 12. Not matching yet

- The live About and Careers pages still have the older design.
- Home and the main Services page were built from supplied designs before these rules. They have a few heading sizes of their own, brighter picture colours and more mascots than rule 7 allows. Do not copy those parts, and ask before changing them.

---

# Part B: pages in the older design

The text styles are in `frontend/src/index.css`, under "Type and spacing system". Change a size there and it changes on every older page. The rules on copy (section 10) also apply here.

## B1. Fonts

| Font | Class | Use it for |
|---|---|---|
| Dela Gothic One | `font-dela` | Headings, item names, step numbers |
| Bricolage Grotesque | `font-bricolage` | Paragraphs, quotes, buttons, links, forms, FAQ questions |

Never set body text in Dela. Never add a third font.

## B2. Text styles

Use the class. Do not write your own `text-3xl md:text-5xl leading-…` on headings or paragraphs.

| Class | Phone → desktop | Use it for |
|---|---|---|
| `type-section` | 27 → 48 px | The main heading (H2) of a section |
| `type-feature` | 26 → 36 px | A heading that sits in a narrow side column, or the name of a large item |
| `type-item` | 20 → 24 px | Names in a list or panel, such as a platform or a process stage |
| `type-label` | 18 → 20 px | Small headings: "What do clients say?", form titles, tab names |
| `type-label-sm` | 18 px | Item names where space is tight |
| `type-quote` | 20 → 28 px | Quotes and the About story |
| `type-spotlight` | 18 → 24 px | One short key statement |
| `type-lead` | 18 → 20 px | Intro text, call-to-action text, FAQ questions |
| `type-body` | 16 → 18 px | Normal paragraphs |
| `type-body-sm` | 16 px | Text inside lists, steps and cards |

- 16 px is the smallest size for reading text. Only tags, form help and legal lines may be 14 px.
- Dela styles are uppercase. Add `normal-case` when the heading is a spoken sentence, such as "I sat where you're sitting."
- Keep paragraphs to about 65 characters a line: `max-w-[60ch]` to `max-w-[65ch]`.

**The exception is the hero.** Each page's H1 may have its own size and layout. It still uses Dela and the brand colours, and there is only one H1 on a page.

## B3. Colours

| Class | Colour | Use it for |
|---|---|---|
| `bg-secondary` | Lighter green | Section background |
| `bg-background` | Dark green | Section background |
| `bg-forest-deep` | Darkest green | Section background |
| `text-primary` | Lime | Headings, links, small highlights |
| `text-foreground` | Cream | Main text. Paragraphs use `text-foreground/85` |

- Section and panel backgrounds are always green. Never cream, lime or white. The one exception is the client logo panel, which is cream (`#f5fbe4`) with white cards and logos in their real colours.
- Two sections next to each other use different greens.
- Lime may fill small things only: a dot, a step number, a selected date, a hover effect.
- Yellow is for the main button and the mascot.
- Text needs a contrast of at least 4.5 to 1.

## B4. Spacing and layout

- Every section uses `section-pad` (64 px top and bottom on phones, 112 px on desktop).
- Content sits in `mx-auto max-w-6xl`.
- One wavy underline per heading, using `WavyUnderline`. Put it on the last words where you can, so it does not touch a line below.
- Use numbers (1, 2, 3) only for real steps.
- Headings are left-aligned. The gap from heading to content is `mt-12 md:mt-16`.
- Large panels use `rounded-3xl` with `border border-white/10`. Lists are split by thin lines: `border-white/15`.
- Do not build a section as a row of identical cards. Use a list, split columns, stacked panels or tabs that suit the content.
- Check every page at 360, 820 and 1440 px. Nothing may scroll sideways or get cut off.

## B5. Mascot and people

- Use the `Mascot` component (`components/shared/Mascot.tsx`). It loads late, plays only on screen and stays still for people who turn motion off.
- The mascot must act out what the text says: the office chair for "has sat in your chair", building bricks for "plan it and do it". If no animation fits, leave the mascot out.
- One mascot per panel, standing on the bottom edge.
- People use the `PersonPanel` component: a cut-out photo in a green panel, head above the top edge. No star shape behind people. Photos should be at least 900 px wide.

## B6. Movement and interaction

- One main movement per section. Text must be readable before and after it.
- Everything that works on hover also works with tap and keyboard.
- Links and buttons need a visible focus ring: `focus-visible:ring-2 focus-visible:ring-primary`.
- Main button: `<Button size="lg">` with an arrow. Second button: `variant="outline"`.

## B7. Use what exists

| Need | Component |
|---|---|
| Whole service page | `ServicePage`, with its content in `src/data/services/` |
| Greens for a page's sections | `surfacesFor()` in `components/services/surfaces.ts` |
| Section heading with intro | `ServiceSectionHeading` |
| Heading with text, points or a quote | `ServiceStorySection` |
| List of services to click through | `ServiceExplorerSection` |
| What the client gets | `ServiceChecklistSection` |
| Large panels that stack on scroll | `ServiceFeatureStack` |
| Steps | `ServiceProcessSection` |
| Comparison table | `ServiceComparisonTable` |
| Client work, one case or several | `ServiceWorkSection` |
| What decides the cost | `ServiceCostSection` |
| FAQ, on every page | `ServiceFaqSection` |
| "Star service" label | `StarLabel` |
| Ring of the six AI agents with the mascot | `AgentOrbit` |
| Cards that jump to sections further down | `ServiceAgentIndex` |
| Several long items with a list that follows you | `ServiceAgentsSection` |
| One job passed between agents and people | `ServiceRelaySection` |
| Person photo | `PersonPanel`, `FounderPortrait` |
| Mascot | `Mascot` |
| Client logos on service pages | `components/services/ServiceClientStrip.tsx` |
| Buttons to the free tools that suit a service | `ServiceFreeTools`, with the names in `src/data/freeTools.ts` |
