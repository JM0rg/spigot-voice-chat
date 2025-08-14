// Minimal placeholder for Whisper WASM bridge.
// TODO: Replace with actual whisper.cpp WASM loading and inference.

let ready = false;

export async function initWhisper(wasmUrl, modelUrl) {
  // In a real impl: load wasm (and worker) + fetch model (cache in IndexedDB)
  // This is a no-op stub so we can integrate plumbing incrementally
  ready = true;
}

export async function transcribe16kMono(f32_16k) {
  if (!ready) return '';
  // Return empty string to indicate 'no transcript' until wired
  return '';
}
