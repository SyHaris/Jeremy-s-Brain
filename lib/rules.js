// Jeremy's standards, distilled from his comments in the LWN Figma file (Nov 10 – Dec 4, 2026).
// Edit this file to add, change or remove rules. Both the page and the reviewer read it.

const RULES = [
  { c: "Layout & structure", id: "L1", s: "must", r: "Follow the copy doc's layout exactly: same sections, same order, same headline/subhead split. Don't merge or restructure sections.", q: "use the layout I have in the doc. I do all that very purposely… so always follow how it's laid out" },
  { c: "Layout & structure", id: "L2", s: "must", r: "Don't add sections, labels or elements on your own initiative. Save extra ideas in a separate file for CRO testing instead.", q: "Not sure why this section is in here" },
  { c: "Layout & structure", id: "L3", s: "should", r: "If you disagree with a layout, show 2 versions side by side (his layout + yours) rather than replacing his.", q: "feel free to give me 2 versions to look at so I can compare" },
  { c: "Layout & structure", id: "L4", s: "must", r: "Keep sections simple: headline, then copy. No confusing image collages or clutter at the top of a section.", q: "Follow the doc. Just a headline, then copy" },
  { c: "Layout & structure", id: "L5", s: "should", r: "Headline and intro text sit at the top of a section, never below its content.", q: "Headline/text at top not bottom" },
  { c: "Layout & structure", id: "L6", s: "should", r: "Tight section spacing: top/bottom padding about 40% of a typical large gap. No big empty bands between sections.", q: "Reduce spacing at the beginning/end of sections. I'd do roughly 40% of this spacing" },
  { c: "Layout & structure", id: "L7", s: "must", r: "Don't put normal body copy inside boxes or cards.", q: "I'm not a big fan of putting normal body copy into boxes like this" },
  { c: "Layout & structure", id: "L8", s: "should", r: "Text blocks match the width of the content below them (boxes, grids). No odd narrower or wider columns.", q: "the width looks weird compared to the boxes below" },
  { c: "Layout & structure", id: "L9", s: "should", r: "Benefit rows: 3-column rows with a GIF under each, so the page feels alive.", q: "3 column rows with gif's under each. It makes it feel more vibrant/alive" },
  { c: "Layout & structure", id: "L10", s: "should", r: "Remove redundant UI: progress counters like \"1 of 5\", repeated subheads already shown on an active tab, extra labels such as \"Key ingredients\".", q: "Remove the key ingredients part and 1 of 5 at the top" },
  { c: "Layout & structure", id: "L11", s: "consider", r: "Stat callouts: the number huge and centred with the copy directly underneath.", q: "The number should be huge and centered, with the copy underneath it" },
  { c: "Typography", id: "T1", s: "must", r: "All headlines are centre-aligned.", q: "All headlines should be center aligned" },
  { c: "Typography", id: "T2", s: "must", r: "Headlines in Title Case (capitalise the first letter of each word), with no trailing periods.", q: "remove the periods and make them all first-letter caps so they look like headlines" },
  { c: "Typography", id: "T3", s: "must", r: "Body copy is left-aligned, never centred and never justified.", q: "I wouldn't ever do justified, that's more for books (universal)" },
  { c: "Typography", id: "T4", s: "should", r: "Body text must be effortless to read: true black (or near) on white and a weight that isn't too thin.", q: "We may want to thicken it slightly… Or maybe it's not fully black?" },
  { c: "Typography", id: "T5", s: "should", r: "Use bold sparingly. Trust claims and badges (e.g. \"Doctor Recommended\") are big and bold to match the other badges.", q: "Dr Recommended should be big & bold to match the other styles" },
  { c: "Typography", id: "T6", s: "consider", r: "Make headlines big enough to fill the whitespace around them.", q: "What if we made this headline bigger so it filled in more whitespace?" },
  { c: "Typography", id: "T7", s: "should", r: "Bullets: indented a bit more, slightly more space between bullets, slightly tighter line spacing inside each one.", q: "The spacing of these bullets should be slightly bigger… indent these just a little more (universal)" },
  { c: "Typography", id: "T8", s: "consider", r: "Wording: \"Doctor Recommended\", not \"Recommended by Doctors\".", q: "Doctor recommended (instead of recommended by doctors)" },
  { c: "Imagery", id: "I1", s: "must", r: "Every image visually reinforces the copy beside it, e.g. a happy person doing an activity with ease.", q: "all images need to focused on visually strengthening what's said in the copy" },
  { c: "Imagery", id: "I2", s: "should", r: "Break up long runs of copy with images.", q: "Add image here to break up the copy" },
  { c: "Imagery", id: "I3", s: "must", r: "No AI tells: \"Did you know?\" callouts, AI-style icons, generic decorative fluff, obviously AI imagery.", q: "Remove did you know and all this AI-stuff AI loves to add" },
  { c: "Imagery", id: "I4", s: "must", r: "No old, blurry or low-quality photos, and no dated-looking grey sections.", q: "Looks kind old with that grey… his image is very old and blurry" },
  { c: "Imagery", id: "I5", s: "should", r: "Hero/feature images are BIG and centred, showing a happy, active person (e.g. benefit spokes around it, no big white box beside it).", q: "This image should be a BIG image, center aligned, showing a happy/active person" },
  { c: "Imagery", id: "I6", s: "consider", r: "Use GIFs where they add life (benefit rows, how-to steps).", q: "The GIFs again… quick GIFs" },
  { c: "Colour & background", id: "C1", s: "must", r: "Stay on brand green. Footer is green, never blue, and the same universal footer on every marketing page.", q: "Def no blue footer... stay green" },
  { c: "Colour & background", id: "C2", s: "should", r: "White background for most pages. Sales pages may alternate backgrounds section by section.", q: "I'd probably keep the background white for most pages unless we have a specific reason to" },
  { c: "Colour & background", id: "C3", s: "consider", r: "On green sections, add simple, unique background imagery that blends into the green for a little pop.", q: "simple but unique background images that blend into the green" },
  { c: "Colour & background", id: "C4", s: "should", r: "Remove small decorative lines and dividers that do nothing.", q: "Remove this little line here" },
  { c: "CTAs & offer", id: "O1", s: "must", r: "No extra CTAs or \"Start now\" buttons beyond what the doc specifies; CTA placement gets tested later.", q: "remove this CTA (we'll test CTA placements later)" },
  { c: "CTAs & offer", id: "O2", s: "must", r: "Use the existing CTA copy and style.", q: "Use the same CTA as what's there now" },
  { c: "CTAs & offer", id: "O3", s: "should", r: "Be upfront in the offer: \"Just pay S&H\" inside the free-offer badge.", q: "I'd add \"Just pay S&H\" within the circle. Trying to be more upfront" },
  { c: "CTAs & offer", id: "O4", s: "should", r: "Keep the pitch as normal text, separate from the order form, with a chevron-shaped section bottom pointing down into the order form.", q: "the bottom of this above section forms a point so mentally it feels like an arrow" },
  { c: "Process", id: "P1", s: "should", r: "When restyling an existing page, stay as close to the original as possible; just make it look better.", q: "as close to the original as you can make it, just make it look better" },
  { c: "Process", id: "P2", s: "consider", r: "Headline font is still open: offer a page of ~10 headline font variations rather than committing.", q: "give me one page with like 10 variations of headlines" }
];

const LOVED = [
  "The bio section (he's testing it on the control page)",
  "The chevron divider pointing into the order form",
  "The newer footer, to become the universal footer",
  "The 3-column benefit layout from the doc, and the late-page section he marked \"LOVE this section\"",
  "Saving alternative page concepts for future split tests with Keith"
];

const PAGE_TYPES = {
  sales: "Sales page (alternating section backgrounds OK)",
  vsl: "VSL page",
  optin: "Opt-in / lead page",
  order: "Order form / checkout",
  other: "Other marketing page"
};

function buildPrompt({ pageType, doc, custom, images, batch }) {
  const pt = PAGE_TYPES[pageType] || PAGE_TYPES.other;
  doc = String(doc || "").trim().slice(0, 24000);
  custom = String(custom || "").trim().slice(0, 4000);
  const plist = images.map(im => `Image ${im.n}: ${String(im.label || "").slice(0, 80)}`).join("\n");
  const b = batch && batch.count > 1
    ? `\nTHIS REQUEST: you are seeing only images ${images[0].n}-${images[images.length - 1].n} of ${batch.total} (batch ${batch.index} of ${batch.count}), attached in the order listed. The other images are reviewed separately. Only report issues visible in these images, use the image numbers above for "part", and for L1/L2 judge only the sections visible here.\n`
    : "";
  return `You are reviewing a marketing page mockup for the LWN brand before the designer shows it to Jeremy, the client. Your job is to catch everything Jeremy would flag, using his house rules below, which were distilled from his own Figma comments. Be strict and specific, like Jeremy.

PAGE TYPE: ${pt}

JEREMY'S RULES (id, severity, rule, his words):
${RULES.map(r => `${r.id} [${r.s}] ${r.r} (He said: "${r.q}")`).join("\n")}
${custom ? `\nEXTRA RULES FROM THE DESIGNER:\n${custom}\n` : ""}
${doc ? `\nJEREMY'S COPY DOC (the mockup must follow this section order, structure and wording; flag anything added, missing, merged, reordered or with changed headline wording under rule L1/L2):\n${doc}\n` : "\nNo copy doc was provided: for L1 only flag sections that look invented or out of place, and say the doc was not supplied.\n"}
IMAGES: The mockup was sliced into these images, in order (top to bottom):
${plist}
${b}
INSTRUCTIONS:
- Examine every image carefully, section by section, top to bottom.
- Report each concrete violation once, tied to the rule id it breaks. Read real text in the design (headline casing, periods, alignment, wording).
- For each issue give "part" (the image number) and "x","y" as percentages (0-100) of that image marking the spot.
- Give a concrete, actionable fix in Jeremy's spirit.
- Do not invent problems you can't see; put doubts in "unsure".
- Keep it compact: at most 25 issues (most important first), each text field under 30 words.
- Score 0-100 for how ready it is for Jeremy. verdict: "ready" (score 85+, nothing must-fix), "minor" (a few fixes), "major" (must-fix problems).

Reply with ONLY this JSON, no prose, no code fences:
{"verdict":"ready|minor|major","score":0,"summary":"two sentences","issues":[{"rule":"T1","severity":"must|should|consider","part":1,"x":50,"y":20,"where":"short location, e.g. Hero headline","problem":"what is wrong","fix":"what to change"}],"strengths":["things Jeremy will like"],"unsure":["things you could not judge"]}`;
}

module.exports = { RULES, LOVED, PAGE_TYPES, buildPrompt };
