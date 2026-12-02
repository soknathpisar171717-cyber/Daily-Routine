import { useMemo, useState } from "react";
import { BranchMapView } from "./components/BranchMapView";
import { LiveSidebar } from "./components/LiveSidebar";
import { SceneDeckView } from "./components/SceneDeckView";
import { SceneStage } from "./components/SceneStage";
import { StudioGuideView } from "./components/StudioGuideView";
import { TopBar } from "./components/TopBar";
import {
  CANONICAL_SCENES,
  INITIAL_INVENTORY,
  INITIAL_RELATIONSHIPS,
  calculateCompounding,
} from "./data/storyData";
import type {
  CharacterId,
  CharacterRelationship,
  ChoiceIntent,
  HistoryNode,
  IllustrationKey,
  InventoryItem,
  LanguageMode,
  StoryChoice,
  StoryScene,
  StudioTab,
} from "./types/story";

interface ApiBranchResponse {
  titleKm: string;
  titleEn: string;
  kicker: string;
  narrativeKm: string;
  narrativeEn: string;
  dialogueSpeakerKm?: string;
  dialogueSpeakerEn?: string;
  dialogueQuoteKm?: string;
  dialogueQuoteEn?: string;
  illustrationKey: IllustrationKey;
  compoundingDelta: number;
  choices: Array<{
    id: string;
    labelKm: string;
    labelEn: string;
    intent: ChoiceIntent;
    nextCoreSceneId?: string;
  }>;
  inventoryChanges: Array<{
    action: "add" | "remove";
    id: string;
    nameKm: string;
    nameEn: string;
    category: "Habit Tool" | "Mindset" | "Distraction" | "Note";
    descriptionKm: string;
    descriptionEn: string;
  }>;
  relationshipChanges: Array<{
    characterId: CharacterId;
    delta: number;
    noteKm: string;
    noteEn: string;
  }>;
}

const VALID_CORE_IDS = new Set(["scene-1", "scene-2", "scene-3", "scene-4", "scene-5"]);

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("play");
  const [languageMode, setLanguageMode] = useState<LanguageMode>("bilingual");
  const [scenes, setScenes] = useState<StoryScene[]>(CANONICAL_SCENES);
  const [currentSceneId, setCurrentSceneId] = useState<string>("scene-1");
  const [dayCount, setDayCount] = useState<number>(0);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [relationships, setRelationships] = useState<CharacterRelationship[]>(
    INITIAL_RELATIONSHIPS
  );
  const [history, setHistory] = useState<HistoryNode[]>([]);

  const [isLoadingBranch, setIsLoadingBranch] = useState(false);
  const [branchError, setBranchError] = useState<string | null>(null);
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);

  const currentScene = useMemo(
    () => scenes.find((s) => s.id === currentSceneId) ?? scenes[0],
    [scenes, currentSceneId]
  );

  function handleResetJourney() {
    setScenes(CANONICAL_SCENES);
    setCurrentSceneId("scene-1");
    setDayCount(0);
    setInventory(INITIAL_INVENTORY);
    setRelationships(INITIAL_RELATIONSHIPS);
    setHistory([]);
    setBranchError(null);
    setDraftError(null);
    setActiveTab("play");
  }

  function applyInventoryUpdates(
    grantItems: InventoryItem[] = [],
    removeIds: string[] = []
  ) {
    setInventory((prev) => {
      const cleaned = prev
        .filter((item) => !removeIds.includes(item.id))
        .map((item) => ({ ...item, isNew: false }));
      const next = [...cleaned];
      for (const item of grantItems) {
        const existingIdx = next.findIndex((i) => i.id === item.id);
        if (existingIdx >= 0) {
          next[existingIdx] = { ...item, isNew: true };
        } else {
          next.unshift({ ...item, isNew: true });
        }
      }
      return next;
    });
  }

  function applyRelationshipUpdates(
    effects: Array<{
      characterId: CharacterId;
      delta: number;
      noteKm: string;
      noteEn: string;
    }> = []
  ) {
    if (effects.length === 0) return;
    setRelationships((prev) =>
      prev.map((rel) => {
        const match = effects.find((e) => e.characterId === rel.id);
        if (!match) return { ...rel, lastDelta: 0 };
        const clamped = Math.max(0, Math.min(100, rel.affinity + match.delta));
        return {
          ...rel,
          affinity: clamped,
          lastNoteKm: match.noteKm || rel.lastNoteKm,
          lastNoteEn: match.noteEn || rel.lastNoteEn,
          lastDelta: match.delta,
        };
      })
    );
  }

  function handleJumpToScene(sceneId: string) {
    if (scenes.some((s) => s.id === sceneId)) {
      setCurrentSceneId(sceneId);
      setActiveTab("play");
      setBranchError(null);
    }
  }

  function handleSelectChoice(choice: StoryChoice) {
    if (choice.nextSceneId === "RESTART") {
      handleResetJourney();
      return;
    }

    if (choice.mode === "canonical" && choice.nextSceneId) {
      const targetScene = scenes.find((s) => s.id === choice.nextSceneId);
      if (!targetScene) return;

      const nextDays = Math.max(0, dayCount + (choice.compoundingDelta ?? 1));
      setDayCount(nextDays);
      applyInventoryUpdates(choice.grantItems, choice.removeItemIds);
      applyRelationshipUpdates(choice.relationshipEffects);

      setHistory((prev) => [
        ...prev,
        {
          step: prev.length + 1,
          sceneId: targetScene.id,
          titleKm: targetScene.titleKm,
          titleEn: targetScene.titleEn,
          actionLabel: choice.labelKm,
          isAiBranch: false,
          compoundingMultiplier: calculateCompounding(nextDays),
        },
      ]);

      setCurrentSceneId(targetScene.id);
      setBranchError(null);
      return;
    }

    void triggerAiBranch(choice.aiPrompt || choice.labelEn, choice.labelKm);
  }

  async function triggerAiBranch(playerAction: string, displayLabel: string) {
    setIsLoadingBranch(true);
    setBranchError(null);

    try {
      const response = await fetch("/api/story/branch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentSceneTitle: currentScene.titleKm,
          currentSceneNumber: currentScene.sceneNumber,
          currentNarrativeKm: currentScene.narrativeKm,
          playerAction,
          languageMode,
          dayCount,
          inventory: inventory.map((i) => ({
            id: i.id,
            nameKm: i.nameKm,
            nameEn: i.nameEn,
            category: i.category,
          })),
          relationships: relationships.map((r) => ({
            id: r.id,
            nameKm: r.nameKm,
            nameEn: r.nameEn,
            affinity: r.affinity,
          })),
          recentHistory: history.map((h) => h.titleEn),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Unable to branch the story right now.");
      }

      const branch = data as ApiBranchResponse;
      const newSceneId = `ai-branch-${Date.now()}`;
      const nextDays = Math.max(0, dayCount + (branch.compoundingDelta ?? 0));

      const validIllustration: IllustrationKey =
        branch.illustrationKey &&
        ["scene_1", "scene_2", "scene_3", "scene_4", "scene_5", "scene_6"].includes(
          branch.illustrationKey
        )
          ? branch.illustrationKey
          : "scene_6";

      const mappedChoices: StoryChoice[] = (branch.choices || []).slice(0, 3).map((c, idx) => {
        const hasValidCore = c.nextCoreSceneId && VALID_CORE_IDS.has(c.nextCoreSceneId);
        return {
          id: `${newSceneId}-c-${idx}`,
          labelKm: c.labelKm,
          labelEn: c.labelEn,
          intent:
            c.intent === "growth" || c.intent === "temptation" || c.intent === "reflection"
              ? c.intent
              : "reflection",
          mode: hasValidCore ? "canonical" : "ai_branch",
          nextSceneId: hasValidCore ? c.nextCoreSceneId : undefined,
          aiPrompt: hasValidCore ? undefined : `${c.labelEn} (${c.labelKm})`,
          compoundingDelta: c.intent === "growth" ? 1 : 0,
        };
      });

      // Ensure player always has a clear way forward or back into the core story
      if (mappedChoices.length === 0) {
        const nextCoreNum = Math.min(5, currentScene.sceneNumber + 1);
        mappedChoices.push({
          id: `${newSceneId}-continue`,
          labelKm: "បន្តដំណើរទៅកាន់ឈុតគោលបន្ទាប់",
          labelEn: `Continue to Scene ${nextCoreNum}`,
          intent: "growth",
          mode: "canonical",
          nextSceneId: `scene-${nextCoreNum}`,
          compoundingDelta: 1,
        });
      }

      const newScene: StoryScene = {
        id: newSceneId,
        sceneNumber: currentScene.sceneNumber,
        isCanonical: false,
        titleKm: branch.titleKm,
        titleEn: branch.titleEn,
        kicker: branch.kicker || `AI Branch · Scene ${currentScene.sceneNumber}`,
        illustrationKey: validIllustration,
        narrativeKm: branch.narrativeKm,
        narrativeEn: branch.narrativeEn,
        dialogue:
          branch.dialogueQuoteKm && branch.dialogueSpeakerKm
            ? {
                speakerKm: branch.dialogueSpeakerKm,
                speakerEn: branch.dialogueSpeakerEn || branch.dialogueSpeakerKm,
                quoteKm: branch.dialogueQuoteKm,
                quoteEn: branch.dialogueQuoteEn || branch.dialogueQuoteKm,
              }
            : undefined,
        choices: mappedChoices,
        parentId: currentScene.id,
        branchTriggerLabel: displayLabel,
      };

      const itemsToAdd: InventoryItem[] = (branch.inventoryChanges || [])
        .filter((chg) => chg.action === "add")
        .map((chg) => ({
          id: chg.id,
          nameKm: chg.nameKm,
          nameEn: chg.nameEn,
          category: chg.category,
          descriptionKm: chg.descriptionKm,
          descriptionEn: chg.descriptionEn,
          isNew: true,
        }));
      const itemIdsToRemove = (branch.inventoryChanges || [])
        .filter((chg) => chg.action === "remove")
        .map((chg) => chg.id);

      setDayCount(nextDays);
      applyInventoryUpdates(itemsToAdd, itemIdsToRemove);
      applyRelationshipUpdates(branch.relationshipChanges);

      setScenes((prev) => [...prev, newScene]);
      setHistory((prev) => [
        ...prev,
        {
          step: prev.length + 1,
          sceneId: newSceneId,
          titleKm: newScene.titleKm,
          titleEn: newScene.titleEn,
          actionLabel: displayLabel,
          isAiBranch: true,
          compoundingMultiplier: calculateCompounding(nextDays),
        },
      ]);
      setCurrentSceneId(newSceneId);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to generate AI story branch.";
      setBranchError(message);
    } finally {
      setIsLoadingBranch(false);
    }
  }

  async function handleDraftAlternateScene(baseSceneId: string, twistPrompt: string) {
    const baseScene = scenes.find((s) => s.id === baseSceneId) ?? CANONICAL_SCENES[0];
    setIsDrafting(true);
    setDraftError(null);

    try {
      const response = await fetch("/api/story/studio-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          baseSceneTitle: `${baseScene.titleEn} (${baseScene.titleKm})`,
          baseSceneKm: baseScene.narrativeKm,
          twistPrompt,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Unable to draft alternate scene.");
      }

      const branch = data as ApiBranchResponse;
      const newSceneId = `studio-draft-${Date.now()}`;
      const validIllustration: IllustrationKey =
        branch.illustrationKey &&
        ["scene_1", "scene_2", "scene_3", "scene_4", "scene_5", "scene_6"].includes(
          branch.illustrationKey
        )
          ? branch.illustrationKey
          : baseScene.illustrationKey;

      const mappedChoices: StoryChoice[] = (branch.choices || []).slice(0, 3).map((c, idx) => {
        const hasValidCore = c.nextCoreSceneId && VALID_CORE_IDS.has(c.nextCoreSceneId);
        return {
          id: `${newSceneId}-c-${idx}`,
          labelKm: c.labelKm,
          labelEn: c.labelEn,
          intent:
            c.intent === "growth" || c.intent === "temptation" || c.intent === "reflection"
              ? c.intent
              : "reflection",
          mode: hasValidCore ? "canonical" : "ai_branch",
          nextSceneId: hasValidCore ? c.nextCoreSceneId : undefined,
          aiPrompt: hasValidCore ? undefined : `${c.labelEn} (${c.labelKm})`,
          compoundingDelta: c.intent === "growth" ? 1 : 0,
        };
      });

      const draftedScene: StoryScene = {
        id: newSceneId,
        sceneNumber: baseScene.sceneNumber,
        isCanonical: false,
        titleKm: branch.titleKm,
        titleEn: branch.titleEn,
        kicker: branch.kicker || `Drafted Branch · Scene ${baseScene.sceneNumber}`,
        illustrationKey: validIllustration,
        narrativeKm: branch.narrativeKm,
        narrativeEn: branch.narrativeEn,
        dialogue:
          branch.dialogueQuoteKm && branch.dialogueSpeakerKm
            ? {
                speakerKm: branch.dialogueSpeakerKm,
                speakerEn: branch.dialogueSpeakerEn || branch.dialogueSpeakerKm,
                quoteKm: branch.dialogueQuoteKm,
                quoteEn: branch.dialogueQuoteEn || branch.dialogueQuoteKm,
              }
            : undefined,
        choices:
          mappedChoices.length > 0
            ? mappedChoices
            : [
                {
                  id: `${newSceneId}-return`,
                  labelKm: "ត្រឡប់ទៅសាច់រឿងគោលបន្ទាប់",
                  labelEn: "Continue to core narrative",
                  intent: "growth",
                  mode: "canonical",
                  nextSceneId: `scene-${Math.min(5, baseScene.sceneNumber + 1)}`,
                  compoundingDelta: 1,
                },
              ],
        parentId: baseScene.id,
        branchTriggerLabel: twistPrompt,
      };

      setScenes((prev) => [...prev, draftedScene]);
      setCurrentSceneId(newSceneId);
      setActiveTab("play");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to draft alternate scene.";
      setDraftError(message);
    } finally {
      setIsDrafting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f9] text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onResetJourney={handleResetJourney}
      />

      {/* Workspace Toolbar (cleanly separated below the 3-zone header) */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
          <span className="font-semibold text-slate-900">
            ទម្លាប់ 1% ដែលអាចផ្លាស់ប្ដូរជីវិតអ្នក
          </span>
          <span aria-hidden="true">·</span>
          <span>1% Better Every Day</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num text-teal-700 font-medium">
            {calculateCompounding(dayCount).toFixed(2)}×
          </span>
        </div>

        <div
          role="group"
          aria-label="Reading language mode"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => setLanguageMode("bilingual")}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              languageMode === "bilingual"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Khmer + EN
          </button>
          <button
            type="button"
            onClick={() => setLanguageMode("km")}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              languageMode === "km"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ភាសាខ្មែរសុទ្ធ
          </button>
        </div>
      </div>

      {/* Main Studio Stage + Live Sidebar */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-8 min-w-0">
            {activeTab === "play" && (
              <SceneStage
                scene={currentScene}
                dayCount={dayCount}
                languageMode={languageMode}
                isLoadingBranch={isLoadingBranch}
                errorMessage={branchError}
                onSelectChoice={handleSelectChoice}
                onSubmitCustomAction={(text) => void triggerAiBranch(text, text)}
                onClearError={() => setBranchError(null)}
              />
            )}

            {activeTab === "deck" && (
              <SceneDeckView
                scenes={scenes}
                currentSceneId={currentSceneId}
                languageMode={languageMode}
                isDrafting={isDrafting}
                draftError={draftError}
                onJumpToScene={handleJumpToScene}
                onDraftAlternateScene={handleDraftAlternateScene}
                onClearDraftError={() => setDraftError(null)}
              />
            )}

            {activeTab === "map" && (
              <BranchMapView
                scenes={scenes}
                history={history}
                currentSceneId={currentSceneId}
                languageMode={languageMode}
                onJumpToScene={handleJumpToScene}
              />
            )}

            {activeTab === "guide" && (
              <StudioGuideView languageMode={languageMode} />
            )}
          </div>

          <div className="lg:col-span-4 min-w-0">
            <LiveSidebar
              dayCount={dayCount}
              inventory={inventory}
              relationships={relationships}
              history={history}
              currentSceneId={currentSceneId}
              languageMode={languageMode}
              onJumpToScene={handleJumpToScene}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
