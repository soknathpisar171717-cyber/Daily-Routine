export type IllustrationKey =
  | "scene_1"
  | "scene_2"
  | "scene_3"
  | "scene_4"
  | "scene_5"
  | "scene_6";

export type LanguageMode = "km" | "bilingual";

export type StudioTab = "play" | "deck" | "map" | "guide";

export type ChoiceIntent = "growth" | "reflection" | "temptation";

export interface StoryChoice {
  id: string;
  labelKm: string;
  labelEn: string;
  intent: ChoiceIntent;
  mode: "canonical" | "ai_branch";
  nextSceneId?: string;
  aiPrompt?: string;
  compoundingDelta?: number;
  grantItems?: InventoryItem[];
  removeItemIds?: string[];
  relationshipEffects?: Array<{
    characterId: CharacterId;
    delta: number;
    noteKm: string;
    noteEn: string;
  }>;
}

export interface StoryScene {
  id: string;
  sceneNumber: number;
  isCanonical: boolean;
  isEnding?: boolean;
  titleKm: string;
  titleEn: string;
  kicker: string;
  illustrationKey: IllustrationKey;
  narrativeKm: string;
  narrativeEn: string;
  highlightsKm?: string[];
  highlightsEn?: string[];
  closingNoteKm?: string;
  closingNoteEn?: string;
  dialogue?: {
    speakerKm: string;
    speakerEn: string;
    quoteKm: string;
    quoteEn: string;
  };
  choices: StoryChoice[];
  parentId?: string;
  branchTriggerLabel?: string;
}

export interface InventoryItem {
  id: string;
  nameKm: string;
  nameEn: string;
  category: "Habit Tool" | "Mindset" | "Distraction" | "Note";
  descriptionKm: string;
  descriptionEn: string;
  isNew?: boolean;
}

export type CharacterId = "future_self" | "mentor_sokha" | "friend_dara";

export interface CharacterRelationship {
  id: CharacterId;
  nameKm: string;
  nameEn: string;
  roleKm: string;
  roleEn: string;
  affinity: number;
  lastNoteKm: string;
  lastNoteEn: string;
  lastDelta?: number;
}

export interface HistoryNode {
  step: number;
  sceneId: string;
  titleKm: string;
  titleEn: string;
  actionLabel: string;
  isAiBranch: boolean;
  compoundingMultiplier: number;
}
