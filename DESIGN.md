# EyeLevel website: design rules

These rules keep every public page looking like one site. Follow them for any new page or section. Where `brand_guidelines.md` says something different, this file wins.

The text styles live in one place: `frontend/src/index.css`, under "Type and spacing system". Change a size there and it changes on every page.

## 1. Fonts

| Font | Class | Use it for |
|---|---|---|
| Dela Gothic One | `font-dela` | Headings, item names, step numbers |
| Bricolage Grotesque | `font-bricolage` | Paragraphs, quotes, buttons, links, forms, FAQ questions |

Never set body text in Dela. Never add a third font.

## 2. Text styles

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

## 3. Colours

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

## 4. Spacing and layout

- Every section uses `section-pad` (64 px top and bottom on phones, 112 px on desktop).
- Content sits in `mx-auto max-w-6xl`.
- Headings are left-aligned. The gap from heading to content is `mt-12 md:mt-16`.
- Large panels use `rounded-3xl` with `border border-white/10`. Lists are split by thin lines: `border-white/15`.
- Do not build a section as a row of identical cards. Use a list, split columns, stacked panels or tabs that suit the content.
- Check every page at 360, 820 and 1440 px. Nothing may scroll sideways or get cut off.

## 5. Headings and copy

- Copy comes from the content doc, word for word. Do not add small labels above headings unless the doc has them.
- One wavy underline per heading, using `WavyUnderline`. Put it on the last words where you can, so it does not touch a line below.
- Use numbers (1, 2, 3) only for real steps.
- No prices, timelines or em dashes. No "By … / Last updated" lines.

## 6. Mascot and people

- Use the `Mascot` component (`components/shared/Mascot.tsx`). It loads late, plays only on screen and stays still for people who turn motion off.
- The mascot must act out what the text says: the office chair for "has sat in your chair", building bricks for "plan it and do it". If no animation fits, leave the mascot out.
- One mascot per panel, standing on the bottom edge.
- People use the `PersonPanel` component: a cut-out photo in a green panel, head above the top edge. No star shape behind people. Photos should be at least 900 px wide.

## 7. Movement and interaction

- One main movement per section. Text must be readable before and after it.
- Everything that works on hover also works with tap and keyboard.
- Links and buttons need a visible focus ring: `focus-visible:ring-2 focus-visible:ring-primary`.
- Main button: `<Button size="lg">` with an arrow. Second button: `variant="outline"`.

## 8. Use what exists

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

## Not finished yet

Contact, Careers and the main Services page already use these text sizes, colours and spacing. Their layouts are still the older centred design and will be redone page by page.
