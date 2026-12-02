import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2, Send, Sparkles } from "lucide-react";
import type { LanguageMode, StoryChoice, StoryScene } from "../types/story";
import { IllustratedImage } from "./IllustratedImage";

interface SceneStageProps {
  scene: StoryScene;
  dayCount: number;
  languageMode: LanguageMode;
  isLoadingBranch: boolean;
  errorMessage: string | null;
  onSelectChoice: (choice: StoryChoice) => void;
  onSubmitCustomAction: (actionText: string) => void;
  onClearError: () => void;
}

export function SceneStage({
  scene,
  dayCount,
  languageMode,
  isLoadingBranch,
  errorMessage,
  onSelectChoice,
  onSubmitCustomAction,
  onClearError,
}: SceneStageProps) {
  const [customAction, setCustomAction] = useState("");

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = customAction.trim();
    if (!trimmed || isLoadingBranch) return;
    onSubmitCustomAction(trimmed);
    setCustomAction("");
  }

  return (
    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-opacity duration-200">
      {/* Illustrated Scene Card Header */}
      <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
        <IllustratedImage
          illustrationKey={scene.illustrationKey}
          titleFallback={scene.titleKm}
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200 font-medium">
            <span>{scene.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{scene.isCanonical ? "Core Chapter" : "AI Branch"}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">Day {dayCount}</span>
          </div>
          <h1
            className="mt-1.5 text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-snug tracking-tight text-white"
            style={{ textWrap: "balance" }}
          >
            {scene.titleKm}
          </h1>
          {languageMode === "bilingual" && (
            <p className="mt-1 text-sm text-slate-200 font-normal">{scene.titleEn}</p>
          )}
        </div>
      </div>

      {/* Narrative Body */}
      <div className="p-5 sm:p-8 space-y-6">
        <div className="space-y-4">
          {scene.narrativeKm.split("\n\n").map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-[1.0625rem] leading-[1.85] text-slate-900"
            >
              {paragraph}
            </p>
          ))}

          {scene.highlightsKm && scene.highlightsKm.length > 0 && (
            <div className="pt-2 space-y-2">
              <p className="text-sm font-semibold text-teal-800">ឧទាហរណ៍៖</p>
              <ul className="space-y-2 pl-4 list-disc marker:text-teal-700 text-slate-800">
                {scene.highlightsKm.map((line, i) => (
                  <li key={i} className="text-base leading-relaxed">
                    {line}
                    {languageMode === "bilingual" && scene.highlightsEn?.[i] && (
                      <span className="block text-sm text-slate-500 font-editorial mt-0.5">
                        {scene.highlightsEn[i]}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scene.closingNoteKm && (
            <p className="pt-2 text-base font-semibold text-teal-800">
              {scene.closingNoteKm}
            </p>
          )}
        </div>

        {/* Optional English Companion Prose */}
        {languageMode === "bilingual" && (
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            {scene.narrativeEn.split("\n\n").map((paragraph, idx) => (
              <p
                key={idx}
                className="font-editorial text-sm sm:text-[0.95rem] leading-relaxed text-slate-600"
              >
                {paragraph}
              </p>
            ))}
            {scene.closingNoteEn && (
              <p className="font-editorial text-sm font-medium text-teal-700">
                {scene.closingNoteEn}
              </p>
            )}
          </div>
        )}

        {/* Character Dialogue Beat (clean hairline box, no border-l-4 cliché) */}
        {scene.dialogue && (
          <blockquote className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="text-slate-900 font-semibold">
                {scene.dialogue.speakerKm}
              </span>
              {languageMode === "bilingual" && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{scene.dialogue.speakerEn}</span>
                </>
              )}
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              «{scene.dialogue.quoteKm}»
            </p>
            {languageMode === "bilingual" && (
              <p className="font-editorial text-xs sm:text-sm text-slate-500 italic">
                “{scene.dialogue.quoteEn}”
              </p>
            )}
          </blockquote>
        )}

        {/* API Error Message */}
        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 flex items-center justify-between gap-4"
          >
            <span>{errorMessage}</span>
            <button
              type="button"
              onClick={onClearError}
              className="text-xs font-semibold underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <hr className="border-slate-200" />

        {/* Branching Choices */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900">
              {languageMode === "km"
                ? "ជ្រើសរើសជំហានបន្ទាប់របស់អ្នក"
                : "Choose Your Next Branch"}
            </h2>
            <span className="text-xs text-slate-500">
              {isLoadingBranch ? "Generating scene..." : "Instant or AI-branched"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {scene.choices.map((choice) => {
              const isAi = choice.mode === "ai_branch";
              const intentLabel =
                choice.intent === "growth"
                  ? "+1% Habit"
                  : choice.intent === "temptation"
                  ? "Temptation"
                  : "Reflect";
              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={isLoadingBranch}
                  onClick={() => onSelectChoice(choice)}
                  className="group w-full text-left rounded-xl border border-slate-200 bg-white hover:border-teal-700 hover:bg-teal-50/30 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-3.5 transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span
                        className={
                          choice.intent === "temptation"
                            ? "text-amber-700 font-medium"
                            : "text-teal-700 font-medium"
                        }
                      >
                        {intentLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        {isAi && <Sparkles className="w-3 h-3 text-teal-700" />}
                        {isAi ? "Fast AI Branch" : "Core Story"}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-slate-900 leading-snug">
                      {choice.labelKm}
                    </p>
                    {languageMode === "bilingual" && (
                      <p className="text-xs text-slate-500">{choice.labelEn}</p>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom AI Action Input */}
        <form onSubmit={handleFormSubmit} className="pt-2">
          <label
            htmlFor="custom-story-action"
            className="block text-xs font-medium text-slate-600 mb-2"
          >
            {languageMode === "km"
              ? "ឬសរសេរសកម្មភាពផ្ទាល់ខ្លួនរបស់អ្នក (AI នឹងបង្កើតឈុតបន្ទាប់ភ្លាមៗ)"
              : "Or write your own action or dialogue (Fast AI branches the scene)"}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="custom-story-action"
              type="text"
              value={customAction}
              onChange={(e) => setCustomAction(e.target.value)}
              disabled={isLoadingBranch}
              placeholder={
                languageMode === "km"
                  ? "ឧទាហរណ៍៖ សាកល្បងសរសេរផែនការ ៣ ចំណុចមុនចូលគេង..."
                  : "e.g., Put the phone away and read 10 minutes with Mentor Sokha..."
              }
              className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-700 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isLoadingBranch || !customAction.trim()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isLoadingBranch ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Branching...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Branch Story</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </article>
  );
}
