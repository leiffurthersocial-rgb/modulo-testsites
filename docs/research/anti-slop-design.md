# Designing sites that don't look like AI slop

Research notes for Modulo testsites, compiled 2026-12-06. Read this before `/new-site` or
`/polish-site`. The short rules digest is at the end; `CLAUDE.md` links here.

## 1. Why generated sites look the same

A model asked to "build a landing page" returns the statistical middle of everything it has seen:
a decade of Tailwind tutorials, shadcn starters and template sites. It does not choose indigo;
indigo-500 is the average. The same is true of Inter, the centered hero, the three icon cards and
the soft grey shadow. The problem people complain about most is not any single feature but that
the pages are **recognisable on sight**: "they all look the same" and "screams AI" each appear in
about 13% of on-topic Reddit posts in the largest study so far (3.2M posts, 47 subreddits).

Two consequences matter for us:

- **A tell is a default nobody chose, not proof a model made the page.** Designers shipped centered
  heroes long before LLMs. The fix is the same either way: replace the default with a decision.
- **Escaping a default lands on the next default.** Once everyone learned to avoid the purple
  gradient, the "tasteful" escapes converged too (section 3).

## 2. First-order tells (the median page)

Ranked roughly by how often people name them and how fast a layperson spots them (P0 = anyone
notices, P1 = designers notice, P2 = craft).

| Area       | Tell                                                                          | Sev.  |
| ---------- | ----------------------------------------------------------------------------- | ----- |
| Color      | Purple / indigo → blue diagonal gradient; indigo or violet buttons            | P0    |
| Color      | Gradient-filled headline text                                                 | P0    |
| Color      | Timid, evenly spread palette; one hue pretending to be two; one-note palettes | P0/P1 |
| Color      | Decorative orbs, bokeh and glow blobs; colored glow shadows                   | P1    |
| Color      | Muted grey text below WCAG AA                                                 | P1    |
| Type       | Inter or the system stack for everything; Geist untouched on a Next.js site   | P0/P1 |
| Type       | One family, one weight, a flat scale                                          | P2    |
| Layout     | Centered hero → three identical icon-topped feature cards → stat strip → CTA  | P0    |
| Layout     | Bento grid as the default composition; "How it works 1-2-3" by reflex         | P1/P2 |
| Components | `rounded-2xl shadow-lg` on everything; untouched `--radius`; cards in cards   | P1    |
| Components | Pill badge above the title ("✨ New: …"); icon in a tinted rounded square     | P1/P2 |
| Components | Check marks in tinted circles; status-chip soup; pulsing "live" dot           | P2    |
| Components | Stock effect-library pieces dropped in unchanged (Aceternity, Magic UI)       | P1    |
| Motion     | The same fade-up on every section; every card lifts on hover                  | P2    |
| Motion     | Count-up stats; self-typing headline; bounce/elastic easing; logo marquee     | P2    |
| Motion     | Any motion that ignores `prefers-reduced-motion`                              | P1    |
| Icons      | Emoji as bullets or nav icons; the default Lucide set (Zap, Shield, Sparkles) | P1    |
| Copy       | Vague aspirational h1 ("Supercharge your workflow"); superlatives; tricolons  | P1    |
| Copy       | "Not X. Y." slogans; Title Case Everything; "Get started" / "Learn more"      | P2    |
| Proof      | Unsourced numbers ("10,000+ teams"); five-star rows; invented testimonials    | P1    |
| Imagery    | Glossy AI 3D blobs; stock "team at a laptop"; placeholder avatars             | P1    |
| Code       | Generator signature left in; `{/* Hero Section */}` comments                  | P1/P2 |
| System     | Design drift: page two uses different buttons, radii or spacing than page one | P0    |

Over-blamed: **bento grids, glassmorphism and aurora/mesh backgrounds** sit near the bottom of the
Reddit ranking, and "aurora backgrounds" was rejected as a keyword artifact. They are fine when the
brief asks for them (Kilnlight's does). What gives a page away is the _stack_: in a 2026 count of
120 AI-built pages, 57 showed six or more tells and only 20 showed two or fewer. One rounded card is
nothing; rounded cards + Inter + gradient word + pill badge + stat strip + fade-ups is a template.

## 3. Second-order tells (the "tasteful" escape)

Anthropic's own `frontend-design` skill lists five clusters that AI design gathers around once it
avoids the purple gradient. All are legitimate for some briefs; none should be the reflex.

1. Warm cream ground (~`#F4F1EA`), high-contrast serif display, terracotta/clay accent (~`#D97757`).
2. Near-black ground with one acid-green or vermilion accent.
3. Broadsheet cosplay: hairline rules, zero radius, dense newspaper columns.
4. The SaaS card kit: identical rounded cards, one radius, one `rgba(0,0,0,.1)` shadow, gradient
   washes as decoration.
5. Template chrome: tracked ALL-CAPS eyebrow over every heading; `A · B · C` meta strings;
   `WORD — fragment` labels; tinted near-black (`#0B0B0B`, `#111`) for black; monospace for small
   data labels; `→` appended to links and buttons.

Also on the list now:

- **One word accented in the headline** (italic serif word, colored word, gradient word).
- **01 / 02 / 03 markers** on content that is not a sequence.
- **Fake window chrome** (traffic-light dots, fake terminal hero).
- **The "tasteful free font" cluster** (Space Grotesk, Instrument Serif, Fraunces, DM Sans used
  untuned) and the cream + serif + sage look.
- **Vendor-named palettes**: OpenAI's own frontend guide tells GPT-5.x to avoid purple gradients
  and also beige/cream/sand, dark blue/slate and brown/orange/espresso palettes, orbs, and cards
  as the default container. Anthropic's revision adds "a big number with a small label" as the
  default hero and hover transitions on every card.
- A third order is forming: the handmade "anti-AI" look (grain, scrapbook, hand-drawn type). It is
  right when the subject earns it and a reflex when used to look human.

The honest test for any choice: **would I have arrived here for any similar page?** If yes, it is
a default. Change it or justify it in `SITE.md`.

## 4. What good looks like (rules that hold up)

**The idea comes from the subject.** The taste-skill study of 247 gallery sites (One Page Love,
Awwwards SOTD) found that what separated memorable sites from forgettable ones was a concept taken
from the thing itself (its materials, tools, vocabulary, process), not the styling. A bakery site
and a payroll app should not be able to swap palettes.

**Typography carries the personality.**

- One or two families; if two, clearly different. Pick them for this brief, not from habit.
- A real scale (e.g. a 1.25-1.333 ratio), intentional weights, tight tracking on large display,
  normal or slightly open tracking on small text. Body 16-18px, line length 45-80 characters.
- Serif body text wants slightly more line-height than sans.
- Use the headline type as an active part of the design (size, cut, setting), not just a carrier.

**Color is a system with a job.** 4-6 named hex values. One dominant ground, one text color, one
accent used sparingly for action and emphasis; neutrals tinted toward the brand hue. Check every
pair for AA (4.5:1 body, 3:1 large text and UI).

**Hierarchy and space (Refactoring UI).** Start with too much white space and remove it. Use size,
weight and color together for hierarchy, de-emphasise secondary content rather than shouting the
primary. Use a spacing scale (4/8-based), not arbitrary values; related things sit closer than
unrelated things. Not everything needs a container: try a heading, a rule or space before a card.

**Structure encodes information.** Borders, numbers, labels and dividers must mean something.
Number only real sequences. Eyebrow labels only where they help navigation.

**Motion: one orchestrated moment.** One load sequence or one reveal lands better than scattered
effects. Motion that answers an action (open, expand, confirm, hover on something clickable) is
welcome. Everything respects `prefers-reduced-motion`.

**Spend boldness in one place.** One memorable thing per page (a type treatment, an interactive
hero, a photograph, a layout move); everything around it quiet. Before shipping, remove one
accessory.

**The quality floor is not optional and not a feature.** 360-1920px without overflow, visible
focus, AA contrast, reduced motion, real `<h1>`, fast LCP. Don't announce it in the copy.

## 5. Copy rules

Copy can make a page as templated as the design.

1. **The h1 names the category**, plus the buyer or place for an unknown brand, in 2-8 words.
   Not a riddle, mood or command. ("Kiln controllers for studio potters", not "Fire, perfected.")
2. **The first screen holds one hard fact**: a number, a price, a place or a date.
3. **Every heading has a noun** that names a thing (the product, a part, prices, questions).
4. **Buttons are a verb + what you get**, 1-5 words: "Get a quote", "Download the spec sheet".
   Never "Learn more", "Discover", "Explore", "Get started" without an object.
5. **Few actions with one wording each**: at most two in the hero; the main action reads the same
   in the nav, hero and closing section.
6. **Plain words.** No "seamless", "unlock", "elevate", "supercharge", "revolutionize", "effortless",
   "cutting-edge", "next-generation". No "It's not X, it's Y". Sentence case. Few exclamation marks.
7. **Nothing invented as proof.** On demo sites especially: no fake star ratings, review counts,
   "trusted by 10,000 teams", customer logos or named testimonials. Use facts about the product
   instead (specs, prices, materials, process, guarantees, dates).
8. Errors explain what happened and how to fix it; empty states invite the next action.

## 6. Process

1. **Brief → subject.** Write down what is sold, to whom, and one idea from the subject's world.
2. **Plan before code** (in `SITE.md`): 4-6 hex colors with roles; typefaces and roles; a layout
   concept with an ASCII wireframe and alignment; three principles; the one bold move.
3. **Review the plan against the defaults** in sections 2-3. For each axis ask "would I pick this
   for any similar page?" Revise and write down what changed and why.
4. **Build** with tokens only, one button style pair, one card style, one radius scale.
5. **Look at it.** Screenshots at 1440, 768 and 390. Count tells as a stack. Fix, look again.
6. **Remove one accessory** before shipping.

## 7. Checklist (use in `/new-site` step 5 and `/polish-site`)

- [ ] Palette is not purple/indigo, not cream+terracotta, not black+acid accent, not
      beige/slate/espresso by reflex; neutrals are tinted on purpose; all pairs pass AA.
- [ ] Typefaces are not Inter, Geist, Space Grotesk or Roboto by reflex; a real type scale exists.
- [ ] No gradient text; no single accented word in the h1; no glow shadows or decorative blobs
      unless the brief asked for them.
- [ ] Hero is not "centered h1 + sub + two buttons + three cards"; no pill badge above the h1.
- [ ] No identical icon-chip cards; containers used only where they group something.
- [ ] No ALL-CAPS eyebrow on every section; no `A · B · C` strings; no decorative 01/02/03;
      no `→` stapled to every link; mono only where it means code or data.
- [ ] One orchestrated motion moment; no fade-up on every section; no lift on every card;
      reduced motion respected.
- [ ] h1 names the category; first screen has a hard fact; buttons are verb + object.
- [ ] No invented proof: no stars, ratings, review counts, user counts, testimonials, client logos.
- [ ] Same buttons, radii and spacing on every page of the site.
- [ ] Fewer than three tells left in total, each one justified in `SITE.md`.

## Sources

Skills and catalogs:

- Anthropic, `frontend-design` skill (five clusters, typographic treatments to avoid, process):
  https://github.com/anthropics/skills/tree/main/skills/frontend-design and the revision adding the
  big-number hero and hover-on-every-card:
  https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda
- Anthropic, "Prompting for frontend aesthetics" (Claude Cookbook):
  https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- Leonxlnx, taste-skill (`design-taste-frontend` 2.5: house rules, copy rules, page plans by kind,
  study of 247 gallery sites): https://github.com/Leonxlnx/taste-skill and the older variants at
  https://github.com/Leonxlnx/taste-skill-classics
- funboy322 / avoid-ai-design (tells catalog with severity, second-order defaults, sources list):
  https://github.com/funboy322/avoid-ai-design
- J. Carter Johnson, vibecoded-design-tells (Reddit-mined ranking, 3.2M posts):
  https://github.com/JCarterJohnson/vibecoded-design-tells
- febbhav, Signs of AI design slop: https://github.com/febbhav/signs-of-ai-design
- Paul Bakaus, Impeccable (anti-pattern detector): https://github.com/pbakaus/impeccable

Studies and articles:

- Adrian Krebs, "Scoring Show HN submissions for AI design patterns" (~1,400 sites):
  https://adriankrebs.ch/blog/design-slop/ and the HN thread:
  https://news.ycombinator.com/item?id=47864393
- OpenAI, frontend prompt guide for GPT-5.5: https://developers.openai.com/api/docs/guides/frontend-prompt
- OpenAI, "Designing delightful frontends with GPT-5.4":
  https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4
- Build to Launch, "AI slop website design" (120 pages, the stack figures):
  https://buildtolaunch.substack.com/p/fix-ai-slop-website-design
- Sailop, "AI Slop in 2026": https://www.sailop.com/blog/ai-slop-2026-state-of-the-ai-generated-web
- "Why Every AI-Built Website Looks the Same (Blame Tailwind's Indigo-500)":
  https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p
- 925studios, "AI Slop Web Design": https://www.925studios.co/blog/ai-slop-web-design-guide
- Maxiality, "How to spot an AI-generated website":
  https://maxiality.com/how-to-spot-an-ai-generated-website/
- Superdesign, "Why AI breaks your design system": https://superdesign.dev/blog/ai-design-system-drift

Classic design rules:

- Adam Wathan & Steve Schoger, _Refactoring UI_: https://www.refactoringui.com/
- Robert Bringhurst, _The Elements of Typographic Style_ (measure, scale, leading).
- Butterick's Practical Typography: https://practicaltypography.com/
- WCAG 2.2 contrast minimums: https://www.w3.org/TR/WCAG22/#contrast-minimum

The skill files above were read as reference only; none of their code or scripts is vendored or
run in this repo.
