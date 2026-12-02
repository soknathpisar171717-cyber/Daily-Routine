import { useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2, Sparkles } from "lucide-react";
import type { LanguageMode, StoryScene } from "../types/story";
import { IllustratedImage } from "./IllustratedImage";

interface SceneDeckViewProps {
  scenes: StoryScene[];
  currentSceneId: string;
  languageMode: LanguageMode;
  isDrafting: boolean;
  draftError: string | null;
  onJumpToScene: (sceneId: string) => void;
  onDraftAlternateScene: (baseSceneId: string, twistPrompt: string) => Promise<void>;
  onClearDraftError: () => void;
}

export function SceneDeckView({
  scenes,
  currentSceneId,
  languageMode,
  isDrafting,
  draftError,
  onJumpToScene,
  onDraftAlternateScene,
  onClearDraftError,
}: SceneDeckViewProps) {
  const canonicalScenes = scenes.filter((s) => s.isCanonical);
  const [selectedBaseId, setSelectedBaseId] = useState(canonicalScenes[0]?.id ?? "scene-1");
  const [twistPrompt, setTwistPrompt] = useState("");

  async function handleDraftSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = twistPrompt.trim();
    if (!trimmed || isDrafting) return;
    await onDraftAlternateScene(selectedBaseId, trimmed);
    setTwistPrompt("");
  }

  return (
    <div className="space-y-8">
      {/* Studio Co-Author Card (Illustrated with scene_6) */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 relative min-h-[200px] bg-slate-100">
          <IllustratedImage
            illustrationKey="scene_6"
            titleFallback="Branching Fiction Studio Desk"
            className="w-full h-full object-cover md:absolute md:inset-0"
          />
        </div>
        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-teal-700">
              Fast AI Scene Co-Author · gemini-4-hydrogen
            </p>
            <h2 className="text-xl font-bold text-slate-900">
              {languageMode === "km"
                ? "បង្កើតឈុតសាច់រឿងបំបែកថ្មី (Alternate Scene Card)"
                : "Draft an Alternate Illustrated Scene Card"}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {languageMode === "km"
                ? "ជ្រើសរើសឈុតគោលមួយ រួចបញ្ចូលគំនិតថ្មី ដើម្បីឱ្យ AI បង្កើតឈុតបំបែកដែលមានតួអង្គ និងសម្ភារៈថ្មីៗ។"
                : "Pick any of the 5 core scenes and add a narrative twist to generate a playable alternate scene card."}
            </p>
          </div>

          <form onSubmit={handleDraftSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="sm:col-span-1">
                <label htmlFor="base-scene-select" className="sr-only">
                  Base scene
                </label>
                <select
                  id="base-scene-select"
                  value={selectedBaseId}
                  onChange={(e) => setSelectedBaseId(e.target.value)}
                  disabled={isDrafting}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-teal-700 focus:outline-none"
                >
                  {canonicalScenes.map((s) => (
                    <option key={s.id} value={s.id}>
                      Scene {s.sceneNumber}: {s.titleEn.replace(/^Scene \d+:\s*/, "")}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 flex gap-2">
                <input
                  type="text"
                  value={twistPrompt}
                  onChange={(e) => setTwistPrompt(e.target.value)}
                  disabled={isDrafting}
                  placeholder={
                    languageMode === "km"
                      ? "ឧ. ដារ៉ាបបួលភ្នាល់អានសៀវភៅ ៧ ថ្ងៃជាប់គ្នា..."
                      : "e.g., Dara bets you can't read 10 mins for 7 straight days..."
                  }
                  className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isDrafting || !twistPrompt.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isDrafting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Drafting...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Draft Scene</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {draftError && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 flex items-center justify-between gap-2">
                <span>{draftError}</span>
                <button
                  type="button"
                  onClick={onClearDraftError}
                  className="font-semibold underline shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Scene Cards Grid */}
      <section aria-labelledby="deck-grid-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="deck-grid-heading" className="text-lg font-bold text-slate-900">
            {languageMode === "km"
              ? "បណ្ណឈុតឆាកមានរូបភាព (Illustrated Scene Cards)"
              : "Illustrated Scene Cards"}
          </h2>
          <span className="font-mono-num text-xs text-slate-500">
            {scenes.length} {scenes.length === 1 ? "scene" : "scenes"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {scenes.map((scene) => {
            const isActive = scene.id === currentSceneId;
            return (
              <article
                key={scene.id}
                className={`bg-white border rounded-2xl overflow-hidden flex flex-col justify-between transition-colors ${
                  isActive ? "border-teal-700 ring-1 ring-teal-700/20" : "border-slate-200"
                }`}
              >
                <div>
                  <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                    <IllustratedImage
                      illustrationKey={scene.illustrationKey}
                      titleFallback={scene.titleKm}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <p className="text-xs text-slate-200 font-medium">
                        {scene.kicker}
                        {isActive ? " · Active" : ""}
                      </p>
                      <h3 className="text-base font-bold leading-snug mt-0.5 line-clamp-2">
                        {scene.titleKm}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <p className="text-xs font-medium text-slate-500">{scene.titleEn}</p>
                    <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
                      {scene.narrativeKm}
                    </p>
                    {scene.highlightsKm && scene.highlightsKm.length > 0 && (
                      <p className="text-xs text-teal-800">
                        {scene.highlightsKm.slice(0, 2).join(" · ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {scene.choices.length} {scene.choices.length === 1 ? "branch" : "branches"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpToScene(scene.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 transition-colors cursor-pointer"
                  >
                    <span>{isActive ? "Resume Scene" : "Play Scene"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
