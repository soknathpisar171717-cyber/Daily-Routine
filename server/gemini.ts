import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

let cachedClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new ApiConfigError(
      "GEMINI_API_KEY is not configured. Please add a valid key in Settings > Secrets."
    );
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedClient;
}

export class ApiConfigError extends Error {
  status = 400;
  constructor(message: string) {
    super(message);
    this.name = "ApiConfigError";
  }
}

export interface BranchRequestPayload {
  currentSceneTitle: string;
  currentSceneNumber: number;
  currentNarrativeKm: string;
  playerAction: string;
  languageMode: "km" | "bilingual";
  dayCount: number;
  inventory: Array<{ id: string; nameKm: string; nameEn: string; category: string }>;
  relationships: Array<{ id: string; nameKm: string; nameEn: string; affinity: number }>;
  recentHistory: string[];
}

export interface BranchResponsePayload {
  titleKm: string;
  titleEn: string;
  kicker: string;
  narrativeKm: string;
  narrativeEn: string;
  dialogueSpeakerKm?: string;
  dialogueSpeakerEn?: string;
  dialogueQuoteKm?: string;
  dialogueQuoteEn?: string;
  illustrationKey: "scene_1" | "scene_2" | "scene_3" | "scene_4" | "scene_5" | "scene_6";
  compoundingDelta: number;
  choices: Array<{
    id: string;
    labelKm: string;
    labelEn: string;
    intent: "growth" | "reflection" | "temptation";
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
    characterId: "future_self" | "mentor_sokha" | "friend_dara";
    delta: number;
    noteKm: string;
    noteEn: string;
  }>;
}

const branchResponseSchema = {
  type: Type.OBJECT,
  properties: {
    titleKm: { type: Type.STRING, description: "Scene title in natural Khmer" },
    titleEn: { type: Type.STRING, description: "Short scene title in English" },
    kicker: { type: Type.STRING, description: "Short 2-4 word thematic label in English" },
    narrativeKm: {
      type: Type.STRING,
      description:
        "2-3 vivid paragraphs of interactive fiction in fluent natural Khmer reflecting the 1% Better Every Day philosophy and player choice.",
    },
    narrativeEn: {
      type: Type.STRING,
      description: "Faithful, concise 2-3 paragraph English translation of narrativeKm.",
    },
    dialogueSpeakerKm: { type: Type.STRING },
    dialogueSpeakerEn: { type: Type.STRING },
    dialogueQuoteKm: { type: Type.STRING },
    dialogueQuoteEn: { type: Type.STRING },
    illustrationKey: {
      type: Type.STRING,
      description: "One of: scene_1, scene_2, scene_3, scene_4, scene_5, scene_6",
    },
    compoundingDelta: {
      type: Type.INTEGER,
      description: "1 if the action builds a 1% habit, 0 if neutral/reflective, -1 if slipping into procrastination/distraction",
    },
    choices: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          labelKm: { type: Type.STRING },
          labelEn: { type: Type.STRING },
          intent: { type: Type.STRING, description: "growth, reflection, or temptation" },
          nextCoreSceneId: {
            type: Type.STRING,
            description:
              "Optional canonical scene ID to reconnect to if appropriate: scene-1, scene-2, scene-3, scene-4, or scene-5",
          },
        },
        required: ["id", "labelKm", "labelEn", "intent"],
      },
    },
    inventoryChanges: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          action: { type: Type.STRING, description: "add or remove" },
          id: { type: Type.STRING },
          nameKm: { type: Type.STRING },
          nameEn: { type: Type.STRING },
          category: { type: Type.STRING, description: "Habit Tool, Mindset, Distraction, or Note" },
          descriptionKm: { type: Type.STRING },
          descriptionEn: { type: Type.STRING },
        },
        required: ["action", "id", "nameKm", "nameEn", "category", "descriptionKm", "descriptionEn"],
      },
    },
    relationshipChanges: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          characterId: { type: Type.STRING, description: "future_self, mentor_sokha, or friend_dara" },
          delta: { type: Type.INTEGER, description: "Integer between -15 and 20" },
          noteKm: { type: Type.STRING },
          noteEn: { type: Type.STRING },
        },
        required: ["characterId", "delta", "noteKm", "noteEn"],
      },
    },
  },
  required: [
    "titleKm",
    "titleEn",
    "kicker",
    "narrativeKm",
    "narrativeEn",
    "illustrationKey",
    "compoundingDelta",
    "choices",
    "inventoryChanges",
    "relationshipChanges",
  ],
};

export async function generateStoryBranch(
  payload: BranchRequestPayload
): Promise<BranchResponsePayload> {
  const ai = getAiClient();

  const systemInstruction = `You are the fast interactive fiction engine for "ទម្លាប់ 1% ដែលអាចផ្លាស់ប្ដូរជីវិតអ្នក" (1% Habits That Change Your Life).
Your job is to respond immediately with the next branching scene in grounded, warm, literary Khmer plus an accurate English companion version.
Stay faithful to the themes of the 5 core lessons:
1. Overwhelmed stagnation vs starting small without needing to change everything in one day.
2. The 1% Rule: reading 10 minutes/day, learning 5 English words/day, building skills bit by bit, planning tomorrow.
3. Stopping small bad habits: excessive phone scrolling, procrastination, lack of planning.
4. Taking action without waiting for motivation; comparing today's self only with yesterday's self.
5. Compounding patience: growth is not overnight, future starts from today's chosen habits.

Rules:
- Keep narrativeKm concise (2-3 crisp paragraphs, 90-150 Khmer words) so reading feels brisk and engaging.
- Track tangible habit items in inventoryChanges (0 to 2 changes per turn; use meaningful items like 10-min book, 5-word flashcards, tomorrow's plan, cedar phone tray, skill notes, or removing distraction items).
- Track 1 to 2 character relationship shifts among: future_self (ខ្លួនអ្នកថ្ងៃស្អែក), mentor_sokha (គ្រូ សុខា), friend_dara (ដារ៉ា).
- Provide 2 or 3 distinct next choices (mix of growth, reflection, and occasional realistic temptation/reconnect).
- Choose illustrationKey from: scene_1 (rainy evening desk/doubt), scene_2 (morning study/1% tools), scene_3 (phone in cedar tray/clearing bad habits), scene_4 (dawn threshold/taking action), scene_5 (sunrise terrace/compounding victory), scene_6 (writer's studio/branching reflection).`;

  const prompt = `Current Scene (#${payload.currentSceneNumber}): ${payload.currentSceneTitle}
Day Progress: Day ${payload.dayCount}
Current Narrative Context:
${payload.currentNarrativeKm}

Current Inventory:
${payload.inventory.map((i) => `- ${i.id}: ${i.nameKm} (${i.nameEn}) [${i.category}]`).join("\n") || "Empty"}

Current Relationships:
${payload.relationships.map((r) => `- ${r.id}: ${r.nameKm} (${r.nameEn}) = ${r.affinity}/100`).join("\n")}

Recent Path:
${payload.recentHistory.slice(-4).join(" -> ") || "Start"}

Player Action / Choice:
"${payload.playerAction}"

Generate the immediate next interactive fiction scene JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-4-hydrogen",
    contents: prompt,
    config: {
      systemInstruction,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: "application/json",
      responseSchema: branchResponseSchema,
    },
  });

  const text = (response.text ?? "{}").trim();
  const parsed = JSON.parse(text) as BranchResponsePayload;
  return parsed;
}

export interface StudioDraftPayload {
  baseSceneTitle: string;
  baseSceneKm: string;
  twistPrompt: string;
}

export async function generateStudioAlternateScene(
  payload: StudioDraftPayload
): Promise<BranchResponsePayload> {
  const ai = getAiClient();

  const systemInstruction = `You are a creative director inside the "ទម្លាប់ 1% Interactive Fiction Studio".
Create a polished alternate branching scene card inspired by one of the 5 core scenes of ទម្លាប់ 1% and the writer's requested twist.
Return crisp, authentic Khmer narrative with accurate English companion text, 2-3 branching choices, and concrete inventory & character relationship effects.`;

  const prompt = `Base Scene: ${payload.baseSceneTitle}
Base Khmer Narrative:
${payload.baseSceneKm}

Writer's Alternate Branch Concept:
"${payload.twistPrompt}"

Draft the complete alternate illustrated scene card JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-4-hydrogen",
    contents: prompt,
    config: {
      systemInstruction,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: "application/json",
      responseSchema: branchResponseSchema,
    },
  });

  const text = (response.text ?? "{}").trim();
  return JSON.parse(text) as BranchResponsePayload;
}
