// One Pack, One Seriously Upgraded Bowl — program/v1 entry.
// Writes the complete upgraded instant-noodle recipe to /output/entry.txt.
// Deterministic: the same fixed text on every run, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe is assembled from its sections so each part can be
// reviewed and changed on its own. The joined text is the entry.
function buildRecipe(): string {
  const title =
    "SMOKY CHILLI-CRISP PEANUT BOWL — one pack (85g) instant noodles, sachet kept.";
  const broth =
    "BROTH: 1 tbsp peanut butter, 1 tbsp chilli crisp with its oil, 1 tsp black vinegar, 1 tsp lime juice, 1 tsp soy sauce, 1/2 tsp sugar, in 400 ml hot noodle water.";
  const protein =
    "PROTEIN: 100 g chicken thigh, sliced thin, fried 3 min a side in 1 tsp oil, high heat, browned.";
  const vegetables =
    "VEGETABLES: 60 g sweetcorn, charred 2 min in the same pan; 2 spring onions, sliced.";
  const egg = "EGG: 1 egg, boiled 6 1/2 min, cooled 1 min, halved.";
  const toppings = "TOPPINGS: 1 tbsp crispy garlic, 1 tsp sesame seeds.";
  const cook =
    "COOK: boil 500 ml water; noodles 2 min, medium heat. Lift into a bowl, pour over the broth, top with chicken, corn, onions, egg, garlic, sesame. Eat at once.";
  const variations =
    "VARIATIONS: (1) Tofu 100 g, fried golden, for chicken. (2) Lemon for lime + 1/2 tsp smoked paprika.";
  const tips =
    "TIPS: (1) Broth coats, not swims — 400 ml is the line. (2) Taste before salt: sachet + soy is enough. (3) Serve at once; standing noodles go soggy in 3 min.";
  return [
    title,
    "",
    broth,
    protein,
    vegetables,
    egg,
    toppings,
    "",
    cook,
    "",
    variations,
    tips,
  ].join("\n");
}

const RECIPE = buildRecipe();

// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe must be 1-1000 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
