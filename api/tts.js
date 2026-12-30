/**
 * Secure Vercel Serverless Function for ElevenLabs Text-to-Speech.
 *
 * Security guarantees:
 * - Reads private process.env.ELEVENLABS_API_KEY (never exposed to frontend or VITE_*).
 * - Enforces POST method, input type validation, and strict character limits.
 * - Never leaks upstream error details or credentials to the client.
 * - Returns HTTP 503 with `{ fallback: true }` when not configured so the UI
 *   seamlessly falls back to browser Web Speech synthesis.
 */

const MAX_TEXT_LENGTH = 650;
const ALLOWED_VOICE_ID_PATTERN = /^[A-Za-z0-9]{10,40}$/;
const DEFAULT_VOICE_ID = 'EXAVITQu4vr4xnSDxMaL'; // Clear, warm narrator (Sarah)
const DEFAULT_MODEL_ID = 'eleven_turbo_v2_5';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey || apiKey === 'your_rotated_elevenlabs_api_key_here') {
    return res.status(503).json({
      error: 'Voice narration API is not configured on the server.',
      fallback: true,
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }

  const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
  if (!rawText) {
    return res.status(400).json({ error: 'Narration text is required' });
  }
  if (rawText.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({
      error: `Narration text exceeds ${MAX_TEXT_LENGTH} characters`,
    });
  }

  const envVoiceId = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
  const voiceId = ALLOWED_VOICE_ID_PATTERN.test(envVoiceId) ? envVoiceId : DEFAULT_VOICE_ID;
  const modelId = process.env.ELEVENLABS_MODEL_ID || DEFAULT_MODEL_ID;

  try {
    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: rawText,
          model_id: modelId,
          voice_settings: {
            stability: 0.55,
            similarity_boost: 0.72,
            style: 0.15,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!upstream.ok) {
      return res.status(502).json({
        error: 'Unable to synthesize audio right now.',
        fallback: true,
      });
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    return res.status(200).send(audioBuffer);
  } catch {
    return res.status(502).json({
      error: 'Voice service request failed.',
      fallback: true,
    });
  }
}
