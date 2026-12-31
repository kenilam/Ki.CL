/** The two letters, each by its middle across the row. */
const LETTERS = { lower: 1.13, upper: -0.82 } as const;

type Id = keyof typeof LETTERS;

const DEPTH = 0.42;

/** How far forward the letters stand and how far back the plate floats, with the blocks between them. */
const LAYERS = { letters: 0.85, plate: -1.25 };

export { DEPTH, LAYERS, LETTERS, type Id };
