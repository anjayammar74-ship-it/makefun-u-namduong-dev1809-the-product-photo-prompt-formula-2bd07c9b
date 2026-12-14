// The Product Photo Prompt Formula — writes the entry text deterministically.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA: [PRODUCT] on [BACKGROUND hex], [LIGHTING], shot at [ANGLE], [LENS], [STYLE], ultra-detailed, no text, no hands.

Fill: PRODUCT=exact name+material+color; BACKGROUND=#F5F2EC warm white seamless; LIGHTING=45° key softbox left, 2:1 fill right, rim behind; ANGLE=30° above, front three-quarter; LENS=85mm, f/8, 60cm distance; STYLE=minimal studio e-commerce, soft shadow, true color.

Example: Matte black wireless earbuds case on #F5F2EC warm white seamless, 45° key softbox left, 2:1 fill right, rim behind, shot 30° above front three-quarter, 85mm f/8 60cm, minimal studio e-commerce, soft shadow, true color, ultra-detailed, no text, no hands.

Rules: keep product 75% of square 1:1 frame, sharp edges, no props, no reflection, no blur, no watermark.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, { mode: 0o644 });
chmodSync(outputPath, 0o644);
console.log(entry);
