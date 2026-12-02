import { ArrowRight, Backpack, Compass, Users } from "lucide-react";
import {
  calculateCompounding,
  getRelationshipStatusLabel,
} from "../data/storyData";
import type {
  CharacterRelationship,
  HistoryNode,
  InventoryItem,
  LanguageMode,
} from "../types/story";

interface LiveSidebarProps {
  dayCount: number;
  inventory: InventoryItem[];
  relationships: CharacterRelationship[];
  history: HistoryNode[];
  currentSceneId: string;
  languageMode: LanguageMode;
  onJumpToScene: (sceneId: string) => void;
}

export function LiveSidebar({
  dayCount,
  inventory,
  relationships,
  history,
  currentSceneId,
  languageMode,
  onJumpToScene,
}: LiveSidebarProps) {
  const multiplier = calculateCompounding(dayCount);
  const progressPct = Math.min(100, Math.round((dayCount / 10) * 100));

  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6 lg:sticky lg:top-22">
      {/* 1. Compounding Habit Progress */}
      <section aria-labelledby="compounding-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="compounding-heading"
            className="text-sm font-semibold text-slate-900 flex items-center gap-2"
          >
            <Compass className="w-4 h-4 text-teal-700 shrink-0" />
            <span>{languageMode === "km" ? "កំណើនទម្លាប់ 1%" : "1% Compounding"}</span>
          </h2>
          <span className="font-mono-num text-sm font-semibold text-teal-700">
            {multiplier.toFixed(2)}×
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span className="font-mono-num">
            {languageMode === "km" ? `ថ្ងៃទី ${dayCount}` : `Day ${dayCount} · 1.01^${dayCount}`}
          </span>
          <span>
            {dayCount > 0
              ? languageMode === "km"
                ? "កំពុងរីកចម្រើន"
                : "Active Momentum"
              : languageMode === "km"
              ? "ចាប់ផ្ដើមថ្ងៃទី ០"
              : "Starting Point"}
          </span>
        </div>

        <div
          className="mt-2.5 h-2 w-full bg-slate-100 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="1 percent compounding progress"
        >
          <div
            className="h-full bg-teal-700 transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${Math.max(0.06, progressPct / 100)})` }}
          />
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* 2. Live Inventory */}
      <section aria-labelledby="inventory-heading">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h2
            id="inventory-heading"
            className="text-sm font-semibold text-slate-900 flex items-center gap-2"
          >
            <Backpack className="w-4 h-4 text-teal-700 shrink-0" />
            <span>{languageMode === "km" ? "សម្ភារៈ និងទម្លាប់" : "Inventory & Habits"}</span>
          </h2>
          <span className="font-mono-num text-xs text-slate-500">
            {inventory.length} {inventory.length === 1 ? "item" : "items"}
          </span>
        </div>

        {inventory.length === 0 ? (
          <p className="text-xs text-slate-500 py-2">
            {languageMode === "km"
              ? "មិនទាន់មានសម្ភារៈនៅឡើយទេ។"
              : "No items carried yet."}
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {inventory.map((item) => {
              const isDistraction = item.category === "Distraction";
              return (
                <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-slate-900 leading-snug">
                      {item.nameKm}
                    </p>
                    <span
                      className={`text-xs shrink-0 ${
                        isDistraction ? "text-amber-700 font-medium" : "text-slate-500"
                      }`}
                    >
                      {item.isNew ? "New · " : ""}
                      {item.category}
                    </span>
                  </div>
                  {languageMode === "bilingual" && (
                    <p className="text-xs text-slate-500 mt-0.5">{item.nameEn}</p>
                  )}
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {languageMode === "km" ? item.descriptionKm : item.descriptionEn}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <hr className="border-slate-200" />

      {/* 3. Live Character Relationships */}
      <section aria-labelledby="relationships-heading">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h2
            id="relationships-heading"
            className="text-sm font-semibold text-slate-900 flex items-center gap-2"
          >
            <Users className="w-4 h-4 text-teal-700 shrink-0" />
            <span>
              {languageMode === "km" ? "ទំនាក់ទំនងតួអង្គ" : "Character Relationships"}
            </span>
          </h2>
          <span className="font-mono-num text-xs text-slate-500">
            {relationships.length} tracked
          </span>
        </div>

        <div className="space-y-4">
          {relationships.map((rel) => {
            const status = getRelationshipStatusLabel(rel.affinity);
            const barColor =
              status.tone === "high"
                ? "bg-teal-700"
                : status.tone === "mid"
                ? "bg-slate-700"
                : "bg-amber-700";
            const statusTextColor =
              status.tone === "high"
                ? "text-teal-700"
                : status.tone === "mid"
                ? "text-slate-600"
                : "text-amber-700";

            return (
              <div key={rel.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {rel.nameKm}
                      {languageMode === "bilingual" && (
                        <span className="text-slate-500 font-normal"> · {rel.nameEn}</span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-xs">
                    <span className={`font-medium ${statusTextColor}`}>
                      {languageMode === "km" ? status.labelKm : status.labelEn}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono-num font-semibold text-slate-800">
                      {rel.affinity}/100
                    </span>
                  </div>
                </div>

                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} transition-transform duration-300 origin-left`}
                    style={{ transform: `scaleX(${Math.max(0.04, rel.affinity / 100)})` }}
                  />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {languageMode === "km" ? rel.lastNoteKm : rel.lastNoteEn}
                  {typeof rel.lastDelta === "number" && rel.lastDelta !== 0 && (
                    <span
                      className={`ml-1.5 font-mono-num font-medium ${
                        rel.lastDelta > 0 ? "text-teal-700" : "text-amber-700"
                      }`}
                    >
                      ({rel.lastDelta > 0 ? `+${rel.lastDelta}` : rel.lastDelta})
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {history.length > 0 && (
        <>
          <hr className="border-slate-200" />
          <section aria-labelledby="trail-heading">
            <h2 id="trail-heading" className="text-sm font-semibold text-slate-900 mb-2.5">
              {languageMode === "km" ? "ផ្លូវដំណើរថ្មីៗ" : "Recent Path"}
            </h2>
            <ol className="space-y-1.5">
              {history.slice(-4).map((node) => {
                const isCurrent = node.sceneId === currentSceneId;
                return (
                  <li key={`${node.step}-${node.sceneId}`}>
                    <button
                      type="button"
                      onClick={() => onJumpToScene(node.sceneId)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isCurrent
                          ? "bg-slate-100 text-slate-900 font-medium"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-mono-num text-slate-400 mr-1.5">
                          0{node.step}.
                        </span>
                        {node.titleKm}
                      </span>
                      <ArrowRight className="w-3 h-3 shrink-0 text-slate-400" />
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        </>
      )}
    </aside>
  );
}
