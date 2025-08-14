import { vadSpeaking } from './vad';
import { resample48kTo16k } from './resample';
import { initWhisper, transcribe16kMono } from './whisper';
import { detectSpell } from './keywords';
import { INTENT_URL, TOKEN_URL } from './config';
import { mountVoiceOverlay } from './overlay';

function setOverlayStatus(s) { window.__voiceSpellsSet && window.__voiceSpellsSet(s); }
function setOverlayLast(s) { window.__voiceSpellsLast && window.__voiceSpellsLast(s); }

async function getToken(uuid) {
  const resp = await fetch(`${TOKEN_URL}?uuid=${encodeURIComponent(uuid)}`, { credentials: 'include' });
  if (!resp.ok) throw new Error('token failed');
  return await resp.text();
}

function resolveUuid() {
  try {
    const url = new URL(window.location.href);
    const q = url.searchParams.get('uuid');
    if (q) return q;
  } catch {}
  const g = window.__OA_GLOBAL_STATE__;
  if (g && g.currentUser && g.currentUser.uuid) return g.currentUser.uuid;
  return 'unknown';
}

export async function startVoiceSpells() {
  try {
    mountVoiceOverlay();
    setOverlayStatus('Voice Spells: Initializing…');

    await initWhisper('/whisper/whisper.wasm', '/models/tiny.en.gguf');

    const uuid = resolveUuid();
    const token = await getToken(uuid);
    setOverlayStatus('Voice Spells: Ready');

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 });
    const source = ctx.createMediaStreamSource(stream);
    const processor = ctx.createScriptProcessor(4096, 1, 1);
    source.connect(processor);
    processor.connect(ctx.destination);

    let windowBuf = new Float32Array(0);
    processor.onaudioprocess = async (e) => {
      const f32_48k = e.inputBuffer.getChannelData(0);
      if (!vadSpeaking(f32_48k)) return;
      const f32_16k = resample48kTo16k(f32_48k);
      const merged = new Float32Array(windowBuf.length + f32_16k.length);
      merged.set(windowBuf, 0); merged.set(f32_16k, windowBuf.length);
      windowBuf = merged;
      if (windowBuf.length < 16000 * 0.8) return; // ~0.8s window

      const text = (await transcribe16kMono(windowBuf)).trim();
      windowBuf = new Float32Array(0);
      if (text) setOverlayLast(text);
      const match = detectSpell(text);
      if (!match) return;

      const payload = {
        spellId: match.id,
        confidence: match.confidence,
        ts: Date.now(),
        nonce: Math.floor(Math.random() * 1e9),
      };
      try {
        await fetch(INTENT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('intent send failed', e);
      }
    };
  } catch (e) {
    setOverlayStatus('Voice Spells: Error');
    // eslint-disable-next-line no-console
    console.error(e);
  }
}

// Auto-start after page load
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  startVoiceSpells();
} else {
  window.addEventListener('DOMContentLoaded', startVoiceSpells);
}
