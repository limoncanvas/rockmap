import { test } from "node:test";
import assert from "node:assert/strict";
import { formatChange } from "../src/components/changeIndicator.ts";

// The BTC and ETH tiles show a direction arrow next to the % change.
// The arrow must agree with the sign: a positive change rendered with a
// down arrow (in green) tells the reader the price fell when it rose.
test("positive change gets an up arrow and an explicit plus sign", () => {
  assert.equal(formatChange(1.24), "▲ +1.24%");
});

test("negative change keeps the down arrow and minus sign", () => {
  assert.equal(formatChange(-1.15), "▼ -1.15%");
});

test("zero change gets no direction arrow", () => {
  assert.equal(formatChange(0), "— 0%");
});
