export const STORAGE_KEY = 'medhavatika_g7_ch1_state_v1';

export function loadSavedState(fallbackState) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallbackState;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackState;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallbackState;

    return {
      ...fallbackState,
      ...parsed,
      spark: { ...fallbackState.spark, ...(parsed.spark || {}) },
      web: { ...fallbackState.web, ...(parsed.web || {}) },
      timeline: { ...fallbackState.timeline, ...(parsed.timeline || {}) },
      workbench: { ...fallbackState.workbench, ...(parsed.workbench || {}) },
      future: { ...fallbackState.future, ...(parsed.future || {}) },
      mastery: {
        ...fallbackState.mastery,
        ...(parsed.mastery || {}),
        journalEntry: {
          ...fallbackState.mastery.journalEntry,
          ...(parsed.mastery?.journalEntry || {}),
        },
      },
      audio: { ...fallbackState.audio, ...(parsed.audio || {}) },
    };
  } catch {
    return fallbackState;
  }
}

export function saveState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearSavedState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore gracefully
  }
}

export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
