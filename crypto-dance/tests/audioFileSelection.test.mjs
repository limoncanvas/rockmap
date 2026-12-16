import { test } from "node:test";
import assert from "node:assert/strict";
import { takeSelectedAudioFile } from "../src/components/audioFileSelection.ts";

test("returns the chosen file and clears the input so it can be chosen again", () => {
  const file = { name: "track.mp3" };
  const input = { files: [file], value: "C:\\fakepath\\track.mp3" };

  assert.equal(takeSelectedAudioFile(input), file);
  // Without this, selecting track.mp3 a second time fires no change event.
  assert.equal(input.value, "");
});

test("clears the input even when no file was chosen", () => {
  const input = { files: null, value: "C:\\fakepath\\track.mp3" };

  assert.equal(takeSelectedAudioFile(input), null);
  assert.equal(input.value, "");
});
