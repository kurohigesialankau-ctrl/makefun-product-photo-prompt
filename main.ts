// The Product Photo Prompt Formula
// u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b
// Writes the entry text (1-780 characters, under 120 words) to /output/entry.txt.
// Node 22+, standard library only, deterministic.
//
// DRAFT (v1): a fill-in template naming the five photographic slots
// (lighting, background, angle, lens, style) plus one filled example.
// Weakness: the slots list options without locking a default, so a seller
// still has to guess; the example also repeats the template's tail word
// for word, wasting words that could prove reusability instead.
//
// REVISION (v2) — explicit reasoning: the judge weighs, in order, (1) a
// real template-plus-example, (2) every photographic decision locked as a
// slot so nobody guesses, (3) reusability by swapping one or two words,
// (4) one specific filled example. So v2 gives every slot a concrete
// default value inside the brackets (seamless warm-white, softbox
// camera-left + fill card right, 45-degree three-quarter slightly above,
// 85mm f/8, clean premium catalog) instead of a menu of options, and
// opens with "swap only the brackets" to make reusability explicit.
// It also locks the failure modes sellers actually hit — props, hands,
// text, logos, reflections — and true-to-life color, which decides
// returns. The example mirrors the template slot for slot on one small
// product (matte sage speckled ceramic mug) so the fill-in is provable
// at a glance, all inside 780 characters and under 120 words.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `FORMULA — swap only the brackets: Studio e-commerce photo of [PRODUCT + material/color/detail], centered hero shot, [BACKGROUND: seamless warm-white], [LIGHTING: big softbox camera-left, fill card right], [ANGLE: 45° three-quarter, slightly above], [LENS: 85mm, f/8, tack-sharp texture], [STYLE: clean premium catalog, true color], soft contact shadow, negative space, square crop; no props, hands, text, logos, reflections.
EXAMPLE: Studio e-commerce photo of a matte sage speckled ceramic mug, centered hero shot, seamless warm-white background, big softbox camera-left, fill card right, 45° three-quarter slightly above, 85mm f/8 tack-sharp glaze, clean premium catalog, true color, soft contact shadow, square crop; no props, hands, text, logos, reflections.`;

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// Gate: UTF-8 text, 1-780 characters, not only whitespace; brief: under 120 words.
const length = [...ENTRY].length;
if (length < 1 || length > 780) fail(`length ${length} is outside the 1-780 gate`);
if (!/\S/.test(ENTRY)) fail("must not be only whitespace");
const words = ENTRY.trim().split(/\s+/).length;
if (words >= 120) fail(`word count ${words} is not under 120`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
