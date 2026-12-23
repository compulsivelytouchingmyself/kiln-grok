import type { ClassWord } from "@/lib/packs";

const SALTS = [
  "A distinct moment, not a duplicate of any previous frame.",
  "A few seconds later, weight shifted, a new shutter click.",
  "Another genuine instant from the same setup.",
  "Fresh timing, same situation, not a copy.",
];

export function buildEditPrompt(opts: {
  scene: string;
  notes: string;
  direction: string;
  variant: number;
}): string {
  const traits = opts.notes.trim();
  const direction = opts.direction.trim();
  const salt = SALTS[Math.abs(opts.variant) % SALTS.length];
  return [
    "Create a new photoreal photograph of the exact same person shown in the reference image.",
    "Lock facial identity. Keep the same face shape, eye shape and color, eyebrows, nose, lips, jawline, ears, skin tone, age, facial hair, moles, scars, freckles, and natural asymmetry.",
    "Do not beautify, de-age, reshape, change ethnicity, or swap in a similar-looking person.",
    "Do not copy the reference pose, crop, background, lighting, or clothing.",
    "Keep the same body type and age.",
    traits ? `Stable traits that must stay true: ${traits}.` : "",
    `New photograph: ${opts.scene}`,
    direction ? `Additional direction: ${direction}.` : "",
    "Exactly one person. No second face, no mirror twin, no collage, no contact sheet.",
    "Natural skin with pores, not plastic or airbrushed. No text, watermark, logo, or border.",
    salt,
  ]
    .filter(Boolean)
    .join(" ");
}

export function buildCaption(opts: {
  trigger: string;
  classWord: ClassWord;
  notes: string;
  caption: string;
}): string {
  const parts = [opts.trigger.trim(), opts.classWord];
  const notes = opts.notes.trim();
  if (notes) parts.push(notes);
  parts.push(opts.caption);
  return parts.join(", ");
}

export function safeToken(trigger: string): string {
  const slug = trigger
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return slug || "subject";
}
