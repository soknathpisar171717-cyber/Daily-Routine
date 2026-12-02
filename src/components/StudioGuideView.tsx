import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { CANONICAL_SCENES } from "../data/storyData";
import type { LanguageMode } from "../types/story";

interface StudioGuideViewProps {
  languageMode: LanguageMode;
}

export function StudioGuideView({ languageMode }: StudioGuideViewProps) {
  const [sliderDays, setSliderDays] = useState(365);
  const [copied, setCopied] = useState(false);

  const positiveValue = useMemo(() => Math.pow(1.01, sliderDays), [sliderDays]);
  const negativeValue = useMemo(() => Math.pow(0.99, sliderDays), [sliderDays]);

  // Precompute SVG polyline coordinates (0..365 days mapped to 560x200 plot)
  const { posPoints, negPoints } = useMemo(() => {
    const width = 560;
    const height = 190;
    const maxY = 38;
    const pArr: string[] = [];
    const nArr: string[] = [];
    for (let d = 0; d <= 365; d += 5) {
      const x = (d / 365) * width;
      const yPos = height - (Math.pow(1.01, d) / maxY) * (height - 16);
      const yNeg = height - (Math.pow(0.99, d) / maxY) * (height - 16);
      pArr.push(`${x.toFixed(1)},${yPos.toFixed(1)}`);
      nArr.push(`${x.toFixed(1)},${yNeg.toFixed(1)}`);
    }
    return { posPoints: pArr.join(" "), negPoints: nArr.join(" ") };
  }, []);

  const markerX = (sliderDays / 365) * 560;
  const markerYPos = 190 - (positiveValue / 38) * 174;

  function handleCopyScript() {
    const scriptText = CANONICAL_SCENES.map((s) => {
      const bullets = s.highlightsKm ? `\nឧទាហរណ៍៖\n- ${s.highlightsKm.join("\n- ")}` : "";
      const closing = s.closingNoteKm ? `\n\n${s.closingNoteKm}` : "";
      return `**${s.titleEn}**\n\n${s.narrativeKm}${bullets}${closing}`;
    }).join("\n\n---\n\n");

    navigator.clipboard.writeText(scriptText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="space-y-8">
      {/* Interactive 1% Compounding Curve */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {languageMode === "km"
                ? "គណិតវិទ្យានៃទម្លាប់ 1% (The Power of 1% Better Every Day)"
                : "Interactive 1% Compounding Curve"}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {languageMode === "km"
                ? "អូសប៊ូតុងថ្ងៃ ដើម្បីមើលភាពខុសគ្នារវាងការរីកចម្រើន 1% រៀងរាល់ថ្ងៃ និងទម្លាប់អាក្រក់ -1% ។"
                : "Drag the day slider to compare +1% daily growth against -1% daily neglect."}
            </p>
          </div>
          <span className="font-mono-num text-sm font-semibold text-teal-700 shrink-0">
            Day {sliderDays} / 365
          </span>
        </div>

        {/* SVG Chart */}
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 600 220"
            className="w-full max-w-[680px] h-auto"
            role="img"
            aria-label="1 percent daily compounding curve from Day 0 to Day 365"
          >
            {/* Baseline 1.0x reference */}
            <line
              x1="20"
              y1="190"
              x2="580"
              y2="190"
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <line
              x1="20"
              y1="185"
              x2="580"
              y2="185"
              stroke="#94a3b8"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
            <g transform="translate(20,0)">
              <polyline
                fill="none"
                stroke="#b45309"
                strokeWidth="2"
                points={negPoints}
              />
              <polyline
                fill="none"
                stroke="#0f766e"
                strokeWidth="3"
                points={posPoints}
              />
              <circle
                cx={markerX}
                cy={markerYPos}
                r="5.5"
                fill="#0f766e"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
            <text x="20" y="210" fontSize="11" fill="#64748b" fontFamily="JetBrains Mono, monospace">
              Day 0 (1.00x)
            </text>
            <text x="515" y="210" fontSize="11" fill="#64748b" fontFamily="JetBrains Mono, monospace">
              Day 365
            </text>
          </svg>
        </div>

        {/* Interactive Slider + Explicit Tabular Readouts */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="day-compounding-slider"
              className="flex items-center justify-between text-xs font-medium text-slate-600 mb-2"
            >
              <span>Simulation Horizon: {sliderDays} days</span>
              <span className="font-mono-num">1.01^{sliderDays}</span>
            </label>
            <input
              id="day-compounding-slider"
              type="range"
              min={1}
              max={365}
              value={sliderDays}
              onChange={(e) => setSliderDays(Number(e.target.value))}
              className="w-full accent-teal-700 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="rounded-xl border border-slate-200 p-4 space-y-1">
              <p className="text-xs font-medium text-teal-700">● +1% Better Every Day</p>
              <p className="font-mono-num text-2xl font-bold text-slate-900">
                {positiveValue.toFixed(2)}×
              </p>
              <p className="text-xs text-slate-500">Growth after {sliderDays} days</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 space-y-1">
              <p className="text-xs font-medium text-slate-600">0% No Daily Habit</p>
              <p className="font-mono-num text-2xl font-bold text-slate-900">1.00×</p>
              <p className="text-xs text-slate-500">Unchanged baseline</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 space-y-1">
              <p className="text-xs font-medium text-amber-700">▼ -1% Bad Habits</p>
              <p className="font-mono-num text-2xl font-bold text-slate-900">
                {negativeValue.toFixed(2)}×
              </p>
              <p className="text-xs text-slate-500">Erosion from procrastination</p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 5-Scene Reference Script */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              ទម្លាប់ 1% ដែលអាចផ្លាស់ប្ដូរជីវិតអ្នក — ស្គ្រីប ៥ ឈុតពេញ
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Complete 5-scene original Khmer manuscript for narration, study, or remixing.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyScript}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-teal-700" />
                <span>Copied Script</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Khmer Script</span>
              </>
            )}
          </button>
        </div>

        <div className="divide-y divide-slate-200">
          {CANONICAL_SCENES.map((scene) => (
            <div key={scene.id} className="py-5 first:pt-0 last:pb-0 space-y-2.5">
              <p className="text-xs font-semibold text-teal-700">{scene.titleEn}</p>
              <p className="text-base text-slate-900 leading-[1.8] whitespace-pre-line">
                {scene.narrativeKm}
              </p>
              {scene.highlightsKm && (
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                  {scene.highlightsKm.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
              {scene.closingNoteKm && (
                <p className="text-sm font-semibold text-teal-800 pt-1">
                  {scene.closingNoteKm}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
