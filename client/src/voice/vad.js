/* eslint-disable */
// Simple energy-based VAD to gate Whisper work
export function vadSpeaking(f32_48k, threshold = 0.008) {
  let sum = 0;
  for (let i = 0; i < f32_48k.length; i++) {
    const s = f32_48k[i];
    sum += s * s;
  }
  const rms = Math.sqrt(sum / Math.max(1, f32_48k.length));
  return rms > threshold;
}
