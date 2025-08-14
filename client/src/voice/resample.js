/* eslint-disable */
// Naive 48k -> 16k downsampler (factor 3)
export function resample48kTo16k(input) {
  const ratio = 48000 / 16000;
  const outLen = Math.floor(input.length / ratio);
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    out[i] = input[Math.floor(i * ratio)];
  }
  return out;
}
