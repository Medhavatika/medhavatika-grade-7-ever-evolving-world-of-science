import { useState } from 'react';
import { CheckCircle2, Droplets, RotateCcw, Sparkles } from 'lucide-react';
import { TURMERIC_SAMPLES } from '../data/workbenchData.js';

export default function TurmericLabSim({ completed, onComplete }) {
  const [selectedId, setSelectedId] = useState(TURMERIC_SAMPLES[0].id);
  const [predictions, setPredictions] = useState({});
  const [tested, setTested] = useState({});

  const sample = TURMERIC_SAMPLES.find((s) => s.id === selectedId) || TURMERIC_SAMPLES[0];
  const myPred = predictions[sample.id];
  const isTested = Boolean(tested[sample.id]);
  const testedCount = Object.keys(tested).length;

  const handlePredict = (choice) => {
    setPredictions((p) => ({ ...p, [sample.id]: choice }));
  };

  const handleDip = () => {
    if (!myPred) return;
    const nextTested = { ...tested, [sample.id]: true };
    setTested(nextTested);
    if (Object.keys(nextTested).length === TURMERIC_SAMPLES.length) {
      onComplete();
    }
  };

  const handleReset = () => {
    setPredictions({});
    setTested({});
    setSelectedId(TURMERIC_SAMPLES[0].id);
  };

  const stripColor = isTested ? sample.resultColor : '#F5C518';
  const predictedRight =
    myPred &&
    ((myPred === 'red' && sample.category === 'base') ||
      (myPred === 'yellow' && sample.category !== 'base'));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display font-bold text-lg text-mv-tealDeep">
            Lab A: The Kitchen Turmeric (Haldi) Clue
          </h4>
          <p className="text-xs sm:text-sm text-mv-slate">
            Predict what happens first, then dip the virtual turmeric strip into all{' '}
            <strong>4 everyday solutions</strong> to uncover the pattern!
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-mv-amberSoft text-[#9A6510] border border-mv-amber/30">
          {testedCount} / 4 Tested
        </span>
      </div>

      {/* Bottle selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {TURMERIC_SAMPLES.map((item) => {
          const active = item.id === sample.id;
          const done = Boolean(tested[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? 'bg-mv-tealDeep text-white border-mv-tealDeep'
                  : done
                    ? 'bg-mv-mintSoft border-mv-mintBorder text-mv-tealDeep'
                    : 'bg-mv-mist/60 border-mv-border text-mv-tealDeep hover:border-mv-emerald'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Droplets className="w-4 h-4 opacity-80" />
                {done && <CheckCircle2 className="w-4 h-4 text-mv-emerald" />}
              </div>
              <p className="font-display font-bold text-xs sm:text-sm leading-tight">{item.name}</p>
              <p className={`text-[11px] mt-0.5 ${active ? 'text-white/75' : 'text-mv-muted'}`}>
                {item.hint}
              </p>
            </button>
          );
        })}
      </div>

      {/* Bench Visual + Steps */}
      <div className="grid md:grid-cols-12 gap-5 items-center">
        {/* SVG Virtual Beaker & Strip */}
        <div className="md:col-span-5 rounded-2xl border border-mv-border bg-gradient-to-b from-[#F5FAFC] to-[#EEF5F7] p-4 flex flex-col items-center">
          <svg viewBox="0 0 240 200" className="w-full max-w-[230px] h-auto" aria-label={`Turmeric strip dipped in ${sample.name}`}>
            {/* Lab bench */}
            <rect x="16" y="176" width="208" height="10" rx="5" fill="#CBD9DF" />
            {/* Beaker */}
            <path d="M72 78 L72 162 Q72 174 84 174 L156 174 Q168 174 168 162 L168 78" fill="#FFFFFF" fillOpacity="0.85" stroke="#176B87" strokeWidth="3" />
            {/* Liquid inside */}
            <path d="M74 114 L74 162 Q74 172 84 172 L156 172 Q166 172 166 162 L166 114 Z" fill={sample.category === 'base' ? '#D6EEF4' : sample.category === 'acid' ? '#FEF6D2' : '#EBF2F6'} />
            <ellipse cx="120" cy="114" rx="46" ry="5" fill={sample.category === 'base' ? '#BFE4EE' : sample.category === 'acid' ? '#FAEAAC' : '#D9E6EC'} />
            {/* Turmeric Paper Strip */}
            <g transform={isTested ? 'translate(0, 26)' : 'translate(0, -14)'} style={{ transition: 'transform 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
              <rect x="108" y="34" width="24" height="106" rx="4" fill="#F5C518" stroke="#C7990A" strokeWidth="1.5" />
              <rect
                x="108"
                y="94"
                width="24"
                height="46"
                rx="4"
                fill={stripColor}
                style={{ transition: 'fill 0.7s ease' }}
              />
            </g>
            {/* Beaker label */}
            <text x="120" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#173B50">
              {sample.name}
            </text>
          </svg>
          <p className="text-xs font-semibold text-mv-tealDeep mt-2">
            {isTested ? `Observed: ${sample.resultLabel}` : 'Strip ready above beaker'}
          </p>
        </div>

        {/* Predict -> Test -> Evidence */}
        <div className="md:col-span-7 space-y-4">
          <div className="rounded-xl border border-mv-border bg-white p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-mv-tealMid">
              Step 1 · Make a Prediction (Hypothesis)
            </p>
            <p className="text-sm text-mv-tealDeep font-medium">
              When dipped into <strong>{sample.name}</strong>, what will happen to the yellow
              turmeric strip?
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isTested}
                onClick={() => handlePredict('yellow')}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                  myPred === 'yellow'
                    ? 'bg-[#FEF8D8] border-[#D9911E] text-[#6D4708]'
                    : 'bg-mv-mist border-mv-border text-mv-slate hover:border-mv-amber'
                }`}
              >
                <span className="inline-block w-3 h-3 rounded-full bg-[#F5C518] mr-1.5 align-middle" />
                Stays yellow
              </button>
              <button
                type="button"
                disabled={isTested}
                onClick={() => handlePredict('red')}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                  myPred === 'red'
                    ? 'bg-[#FCECE9] border-[#A83B28] text-[#7A2A1E]'
                    : 'bg-mv-mist border-mv-border text-mv-slate hover:border-[#A83B28]'
                }`}
              >
                <span className="inline-block w-3 h-3 rounded-full bg-[#9E3223] mr-1.5 align-middle" />
                Turns reddish-brown
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!myPred || isTested}
              onClick={handleDip}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4" />
              {isTested ? 'Already Tested' : 'Step 2 · Dip Turmeric Strip'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-mv-border text-xs font-semibold text-mv-tealDeep hover:bg-mv-mist"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Lab
            </button>
          </div>

          {isTested && (
            <div
              aria-live="polite"
              className={`rounded-xl border p-4 text-sm ${
                predictedRight
                  ? 'bg-mv-mintSoft border-mv-mintBorder text-mv-tealDeep'
                  : 'bg-mv-amberSoft border-mv-amber/35 text-[#6D4708]'
              }`}
            >
              <p className="font-display font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-mv-emerald" />
                {predictedRight
                  ? 'Evidence supports your prediction!'
                  : 'Surprising result — update your hypothesis!'}
              </p>
              <p className="text-xs sm:text-[13px] mt-1 leading-relaxed">{sample.explanation}</p>
            </div>
          )}

          {completed && (
            <div className="rounded-xl bg-mv-tealDeep text-white p-3.5 text-xs sm:text-[13px] leading-relaxed">
              <strong className="text-mv-mint">Conclusion unlocked:</strong> Turmeric is a natural
              indicator that stays <strong>yellow</strong> in acids & neutral water, and turns{' '}
              <strong>reddish-brown</strong> in bases!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
