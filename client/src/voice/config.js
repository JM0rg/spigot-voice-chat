/* eslint-disable */
// Keywords mapping and endpoints for voice-spells

export const VOICE_SPELLS = {
  fireball: { id: 'fireball', keywords: ['fireball'] },
  safedescent: { id: 'safedescent', keywords: ['safe descent', 'feather fall'] },
  greatwall: { id: 'greatwall', keywords: ['great wall', 'raise wall', 'stone wall'] },
};

// Replace with your actual endpoints
export const INTENT_WSS = 'wss://api.your-domain.example.com/voicespells/intents';
export const INTENT_URL = 'https://api.your-domain.example.com/voicespells/intent';
export const TOKEN_URL = 'https://api.your-domain.example.com/voicespells/token';

// Optional hotword prefix to reduce false positives (e.g., 'cast ')
export const HOTWORD = '';
