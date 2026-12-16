// Reads the file chosen in the upload input.
//
// The input's value must be cleared after reading: browsers only fire a
// `change` event when the selected path differs from the input's current
// value, so leaving the value in place makes picking the same audio file
// again a silent no-op.
export function takeSelectedAudioFile(input: {
  files: ArrayLike<File> | null;
  value: string;
}): File | null {
  const file = input.files?.[0] ?? null;
  input.value = "";
  return file;
}
