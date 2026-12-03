// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Entry program: writes one complete recipe as text to /output/entry.txt.
// Deterministic: no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `The 10-Minute Sunrise Melt
A crispy, cheesy egg toast with garlicky spinach — one pan, one hob, no washing-up. Serves 1. About 27 g protein.

Ingredients
- 2 slices bread
- 2 large eggs
- 1 handful (about 40 g) frozen spinach
- 30 g grated cheese (any hard cheese)
- 2 tbsp (30 g) Greek yogurt
- 1 tsp butter or oil
- Salt, pepper and chilli flakes

Steps
1. Melt the butter in a pan over medium heat. Add the frozen spinach and cook for 2 minutes until wilted and dry.
2. Push the spinach aside, crack in the eggs and scramble gently for 1 minute until just set.
3. Lay both slices of bread on top of the eggs, press down, then flip the whole stack so the bread toasts in the pan.
4. Sprinkle the cheese over the eggs, fold the toast in half like a sandwich and cook for 1 minute until the cheese melts.
5. Slide onto a plate, dollop with the yogurt, and season with salt, pepper and chilli flakes. Eat hot.

Protein per serving: about 27 g (eggs 12 g, cheese 7 g, yogurt 3 g, bread 5 g).
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
