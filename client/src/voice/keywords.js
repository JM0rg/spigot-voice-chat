/* eslint-disable */
import { VOICE_SPELLS, HOTWORD } from './config';

export function detectSpell(text) {
  const lower = (text || '').toLowerCase().trim();
  if (!lower) return null;

  const body = HOTWORD && lower.startsWith(HOTWORD) ? lower.slice(HOTWORD.length).trim() : lower;
  for (const key in VOICE_SPELLS) {
    const entry = VOICE_SPELLS[key];
    for (const k of entry.keywords) {
      if (body.includes(k)) return { id: entry.id, confidence: 0.8 };
    }
  }
  return null;
}
