import { Play, Pause, Square, Volume2, VolumeX, Loader2, Sparkles } from 'lucide-react';

export default function AudioNarratorBar({
  narration,
  scriptKey,
  scriptText,
  label = 'Listen to stage guide',
  muted,
  rate,
  onToggleMute,
  onChangeRate,
  compact = false,
}) {
  const isThisActive = narration.activeKey === scriptKey;
  const isLoading = isThisActive && narration.status === 'loading';
  const isPlaying = isThisActive && narration.status === 'playing';
  const isPaused = isThisActive && narration.status === 'paused';

  const handlePrimaryClick = () => {
    if (isPlaying || isPaused) {
      narration.pauseOrResume();
    } else {
      narration.speak({ key: scriptKey, text: scriptText });
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 rounded-xl border transition ${
        compact
          ? 'bg-white/10 border-white/20 text-white px-3 py-2 backdrop-blur-sm'
          : 'bg-white border-mv-border text-mv-tealDeep px-3.5 py-2.5 shadow-card'
      }`}
    >
      <button
        type="button"
        disabled={muted}
        onClick={handlePrimaryClick}
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
          muted
            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
            : compact
              ? 'bg-mv-mint text-mv-navy hover:bg-white'
              : 'bg-mv-emerald text-white hover:bg-mv-emeraldDark'
        }`}
        aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
      >
        {isLoading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-3.5 h-3.5" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-current" />
        )}
        <span>{isLoading ? 'Loading…' : isPlaying ? 'Pause' : isPaused ? 'Resume' : label}</span>
      </button>

      {(isPlaying || isPaused) && (
        <button
          type="button"
          onClick={narration.stop}
          className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition ${
            compact ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-mv-ice hover:bg-mv-border text-mv-tealDeep'
          }`}
          aria-label="Stop narration"
          title="Stop"
        >
          <Square className="w-3 h-3 fill-current" />
        </button>
      )}

      <div className="flex items-center gap-1.5 ml-auto">
        <select
          aria-label="Narration speed"
          value={rate}
          onChange={(e) => onChangeRate(Number(e.target.value))}
          className={`text-xs font-medium rounded-lg px-2 py-1 border cursor-pointer ${
            compact
              ? 'bg-mv-navy/60 border-white/20 text-white'
              : 'bg-mv-mist border-mv-border text-mv-tealDeep'
          }`}
        >
          <option value={0.85}>0.85×</option>
          <option value={1}>1×</option>
          <option value={1.15}>1.15×</option>
        </select>

        <button
          type="button"
          onClick={onToggleMute}
          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border transition ${
            compact
              ? 'border-white/20 text-white hover:bg-white/15'
              : 'border-mv-border text-mv-tealDeep hover:bg-mv-mist'
          }`}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          title={muted ? 'Unmute audio' : 'Mute audio'}
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>

        {!compact && (
          <span
            className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-mv-mintSoft text-mv-emeraldDark border border-mv-mintBorder/60"
            title="Uses secure server-side ElevenLabs when configured, with smooth browser speech fallback."
          >
            <Sparkles className="w-3 h-3" />
            {narration.source === 'elevenlabs'
              ? 'HD Voice'
              : narration.source === 'browser'
                ? 'Device Voice'
                : 'Voice Ready'}
          </span>
        )}
      </div>
    </div>
  );
}
