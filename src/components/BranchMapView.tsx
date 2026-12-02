import { ArrowRight, GitBranch } from "lucide-react";
import type { HistoryNode, LanguageMode, StoryScene } from "../types/story";
import { IllustratedImage } from "./IllustratedImage";

interface BranchMapViewProps {
  scenes: StoryScene[];
  history: HistoryNode[];
  currentSceneId: string;
  languageMode: LanguageMode;
  onJumpToScene: (sceneId: string) => void;
}

export function BranchMapView({
  scenes,
  history,
  currentSceneId,
  languageMode,
  onJumpToScene,
}: BranchMapViewProps) {
  const canonicalScenes = scenes.filter((s) => s.isCanonical);
  const aiBranches = scenes.filter((s) => !s.isCanonical);
  const visitedIds = new Set(history.map((h) => h.sceneId));

  return (
    <div className="space-y-8">
      {/* Canonical Spine */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {languageMode === "km"
                ? "ផែនទីសាច់រឿងគោល ៥ ឈុត (Core Story Spine)"
                : "5-Scene Core Story Spine"}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {languageMode === "km"
                ? "ចុចលើឈុតណាមួយដើម្បីលោតទៅលេងផ្ទាល់ ឬមើលសាខា AI ដែលបានបំបែក។"
                : "Click any node to jump directly to that illustrated scene card."}
            </p>
          </div>
          <span className="font-mono-num text-xs text-slate-500">
            {visitedIds.size} visited · {aiBranches.length} AI branches
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {canonicalScenes.map((scene, idx) => {
            const isCurrent = scene.id === currentSceneId;
            const isVisited = visitedIds.has(scene.id) || isCurrent;
            const children = aiBranches.filter((b) => b.parentId === scene.id);

            return (
              <div key={scene.id} className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onJumpToScene(scene.id)}
                  className={`text-left rounded-xl border overflow-hidden transition-all cursor-pointer ${
                    isCurrent
                      ? "border-teal-700 ring-2 ring-teal-700/20 bg-teal-50/20"
                      : isVisited
                      ? "border-slate-300 bg-white hover:border-teal-700"
                      : "border-slate-200 bg-slate-50/60 hover:border-slate-300"
                  }`}
                >
                  <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                    <IllustratedImage
                      illustrationKey={scene.illustrationKey}
                      titleFallback={scene.titleKm}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 space-y-1">
                    <p className="font-mono-num text-xs text-teal-700 font-semibold">
                      0{idx + 1} {isCurrent ? "· Active" : isVisited ? "· Read" : ""}
                    </p>
                    <p className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug">
                      {scene.titleEn.replace(/^Scene \d+:\s*/, "")}
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-1">{scene.titleKm}</p>
                  </div>
                </button>

                {children.length > 0 && (
                  <div className="space-y-2 pl-2 border-l border-slate-200">
                    {children.map((branch) => {
                      const isBranchActive = branch.id === currentSceneId;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => onJumpToScene(branch.id)}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                            isBranchActive
                              ? "border-teal-700 bg-teal-50 text-teal-950"
                              : "border-slate-200 bg-white hover:border-teal-700 text-slate-700"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-teal-700 font-medium mb-0.5">
                            <GitBranch className="w-3 h-3 shrink-0" />
                            <span>AI Branch</span>
                          </div>
                          <p className="font-medium text-slate-900 line-clamp-2">
                            {branch.titleKm}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Playthrough Chronology */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          {languageMode === "km"
            ? "កំណត់ត្រាជម្រើសរបស់អ្នក (Playthrough Log)"
            : "Your Decision Chronology"}
        </h2>

        {history.length === 0 ? (
          <p className="text-sm text-slate-600">
            {languageMode === "km"
              ? "អ្នកកំពុងស្ថិតនៅឈុតដំបូង។ សូមជ្រើសរើសជំហានដំបូងនៅក្នុង Play Story ដើម្បីចាប់ផ្ដើមដំណើរ 1%។"
              : "You are at the opening scene. Make your first choice in Play Story to begin tracking your path."}
          </p>
        ) : (
          <ol className="divide-y divide-slate-100">
            {history.map((node) => (
              <li
                key={`${node.step}-${node.sceneId}`}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-num font-semibold text-slate-700">
                      Step {String(node.step).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{node.isAiBranch ? "AI Branch" : "Core Chapter"}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num text-teal-700">
                      {node.compoundingMultiplier.toFixed(2)}×
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-900">{node.titleKm}</p>
                  <p className="text-xs text-slate-500 truncate">Action: {node.actionLabel}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToScene(node.sceneId)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 shrink-0 cursor-pointer"
                >
                  <span>Open Scene</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
