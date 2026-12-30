/**
 * Client-side TTS service calling our secure Vercel endpoint (/api/tts).
 * Never holds or references any ElevenLabs API key.
 * Caches generated Blob URLs in memory for instant replay.
 */

const audioUrlCache = new Map();
let apiAvailable = true;

export async function requestNarrationAudio({ text, narrationId }) {
  const key = narrationId || text.slice(0, 80);
  if (audioUrlCache.has(key)) {
    return { url: audioUrlCache.get(key), source: 'elevenlabs' };
  }

  if (!apiAvailable) {
    return { url: null, source: 'fallback' };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 9000);

    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, narrationId: key }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 404 || response.status === 503) {
        // Endpoint not deployed locally or API key not configured; stop hammering it this session
        apiAvailable = false;
      }
      return { url: null, source: 'fallback' };
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('audio')) {
      apiAvailable = false;
      return { url: null, source: 'fallback' };
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    audioUrlCache.set(key, url);
    return { url, source: 'elevenlabs' };
  } catch {
    apiAvailable = false;
    return { url: null, source: 'fallback' };
  }
}

export function clearAudioCache() {
  audioUrlCache.forEach((url) => URL.revokeObjectURL(url));
  audioUrlCache.clear();
}

export function pickPreferredEnglishVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const preferred = [
    (v) => /en-IN/i.test(v.lang) && /natural|neural|google|heera|neerja/i.test(v.name),
    (v) => /en-IN/i.test(v.lang),
    (v) => /en-GB/i.test(v.lang) && /natural|google|serena|libby/i.test(v.name),
    (v) => /en-US/i.test(v.lang) && /natural|google|samantha|aria|jenny/i.test(v.name),
    (v) => /^en/i.test(v.lang),
  ];

  for (const matcher of preferred) {
    const match = voices.find(matcher);
    if (match) return match;
  }
  return voices[0];
}
