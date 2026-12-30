import { useCallback, useEffect, useRef, useState } from 'react';
import { requestNarrationAudio, pickPreferredEnglishVoice } from '../services/ttsService.js';

/**
 * Unified narration hook:
 * - Tries secure server-side ElevenLabs endpoint (/api/tts) first.
 * - Falls back seamlessly to browser Web Speech synthesis if /api/tts is unavailable or unconfigured.
 */
export function useNarration({ rate = 1.0, muted = false } = {}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'playing' | 'paused' | 'error'
  const [activeKey, setActiveKey] = useState(null);
  const [source, setSource] = useState('ready'); // 'ready' | 'elevenlabs' | 'browser'
  const audioRef = useRef(null);
  const utterRef = useRef(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utterRef.current = null;
    setStatus('idle');
    setActiveKey(null);
  }, []);

  useEffect(() => {
    if (muted && (status === 'playing' || status === 'loading' || status === 'paused')) {
      stop();
    }
  }, [muted, status, stop]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  // Stop audio on unmount
  useEffect(() => stop, [stop]);

  const pauseOrResume = useCallback(() => {
    if (audioRef.current) {
      if (status === 'playing') {
        audioRef.current.pause();
        setStatus('paused');
      } else if (status === 'paused') {
        audioRef.current.play().catch(() => setStatus('error'));
        setStatus('playing');
      }
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (status === 'playing') {
        window.speechSynthesis.pause();
        setStatus('paused');
      } else if (status === 'paused') {
        window.speechSynthesis.resume();
        setStatus('playing');
      }
    }
  }, [status]);

  const speak = useCallback(
    async ({ key, text }) => {
      if (!text || muted) return;

      // Toggle off if already playing this key
      if (activeKey === key && (status === 'playing' || status === 'loading')) {
        stop();
        return;
      }

      stop();
      setActiveKey(key);
      setStatus('loading');

      const result = await requestNarrationAudio({ text, narrationId: key });

      if (result.url) {
        const audio = new Audio(result.url);
        audio.playbackRate = rate;
        audioRef.current = audio;
        setSource('elevenlabs');

        audio.onended = () => {
          setStatus('idle');
          setActiveKey(null);
          audioRef.current = null;
        };
        audio.onerror = () => {
          setStatus('error');
          audioRef.current = null;
        };

        try {
          await audio.play();
          setStatus('playing');
          return;
        } catch {
          // Autoplay or decode failure — fall through to speechSynthesis
        }
      }

      // Graceful Web Speech API fallback
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setStatus('error');
        setSource('ready');
        return;
      }

      setSource('browser');
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = pickPreferredEnglishVoice();
      if (voice) utterance.voice = voice;
      utterance.rate = Math.min(Math.max(rate * 0.96, 0.7), 1.35);
      utterance.pitch = 1.03;

      utterance.onstart = () => setStatus('playing');
      utterance.onend = () => {
        setStatus('idle');
        setActiveKey(null);
        utterRef.current = null;
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveKey(null);
        utterRef.current = null;
      };

      utterRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setStatus('playing');
    },
    [activeKey, muted, rate, status, stop]
  );

  return {
    status,
    activeKey,
    source,
    speak,
    stop,
    pauseOrResume,
  };
}
