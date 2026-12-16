import { test } from "node:test";
import assert from "node:assert/strict";
import config from "../tailwind.config.js";

// CryptoDanceVisualization renders tile prices with the `text-tiny` class.
// Tailwind has no built-in `text-tiny` utility, so the theme must define a
// `tiny` font size; otherwise the class generates no CSS and the prices
// render at the inherited base size inside the small treemap tiles.
test("tailwind theme defines the text-tiny font size used by tile prices", () => {
  const tiny = config.theme?.extend?.fontSize?.tiny;
  assert.ok(tiny, "theme.extend.fontSize.tiny is not defined");

  const size = Array.isArray(tiny) ? tiny[0] : tiny;
  const rem = Number.parseFloat(size);
  assert.ok(size.endsWith("rem"), `expected a rem size, got ${size}`);
  // Smaller than text-xs (0.75rem), which the tile symbols already use.
  assert.ok(rem > 0 && rem < 0.75, `expected 0 < tiny < 0.75rem, got ${size}`);
});
