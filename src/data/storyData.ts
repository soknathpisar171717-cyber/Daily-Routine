import type {
  CharacterRelationship,
  IllustrationKey,
  InventoryItem,
  StoryScene,
} from "../types/story";

export const ILLUSTRATION_MAP: Record<IllustrationKey, { src: string; alt: string }> = {
  scene_1: {
    src: "/src/assets/images/scene_1_introduction_1796201346412.jpg",
    alt: "Young learner sitting at a wooden desk by a rainy evening window with an unopened notebook and glowing phone",
  },
  scene_2: {
    src: "/src/assets/images/scene_2_one_percent_rule_1796201348124.jpg",
    alt: "Sunlit morning desk with an open book, five English flashcards, ceramic teacup, planner, and green sprout",
  },
  scene_3: {
    src: "/src/assets/images/scene_3_stop_bad_habits_1796201349997.jpg",
    alt: "Smartphone resting face-down in a cedar tray beside a sunlit open daily planner and fountain pen",
  },
  scene_4: {
    src: "/src/assets/images/scene_4_take_action_1796201348351.jpg",
    alt: "Traveler stepping through a stone courtyard arch at dawn carrying a satchel and notebook along a sunlit path",
  },
  scene_5: {
    src: "/src/assets/images/scene_5_conclusion_1796201349797.jpg",
    alt: "Serene stone terrace overlooking lush green hills at golden sunrise with an open journal and thriving bonsai tree",
  },
  scene_6: {
    src: "/src/assets/images/scene_6_branch_studio_1796201350967.jpg",
    alt: "Interactive fiction studio desk under warm brass lamp light with arranged illustrated scene cards and botanical ink notes",
  },
};

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: "blank_notebook",
    nameKm: "សៀវភៅកត់ត្រាទទេ",
    nameEn: "Blank Notebook",
    category: "Note",
    descriptionKm: "សៀវភៅស្អាតមួយក្បាលដែលមិនទាន់បានសរសេរផែនការនៅឡើយ។",
    descriptionEn: "A clean notebook waiting for its very first daily entry.",
  },
  {
    id: "glowing_phone",
    nameKm: "ទូរស័ព្ទដៃសារជូនដំណឹង",
    nameEn: "Buzzing Smartphone",
    category: "Distraction",
    descriptionKm: "ងាយធ្វើឱ្យអ្នកភ្លេចខ្លួនអូសមើលព័ត៌មានរហូតដល់យប់ជ្រៅ។",
    descriptionEn: "Tempts you into endless scrolling instead of starting small.",
  },
];

export const INITIAL_RELATIONSHIPS: CharacterRelationship[] = [
  {
    id: "future_self",
    nameKm: "ខ្លួនអ្នកថ្ងៃស្អែក",
    nameEn: "Future Self",
    roleKm: "កំណែថ្មីរបស់អ្នកនៅ ៣៦៥ ថ្ងៃខាងមុខ",
    roleEn: "Who you become through daily choices",
    affinity: 45,
    lastNoteKm: "កំពុងរង់ចាំមើលជំហានដំបូងរបស់អ្នកនៅយប់នេះ។",
    lastNoteEn: "Waiting quietly for your first small step tonight.",
  },
  {
    id: "mentor_sokha",
    nameKm: "គ្រូ សុខា",
    nameEn: "Mentor Sokha",
    roleKm: "ម្ចាស់បណ្ណាគារ និងអ្នកណែនាំទម្លាប់",
    roleEn: "Bookshop owner and steady habit guide",
    affinity: 55,
    lastNoteKm: "បានផ្ញើសៀវភៅតូចមួយក្បាលឱ្យអ្នកសាកល្បងអាន។",
    lastNoteEn: "Lent you a slim book to test reading 10 minutes a day.",
  },
  {
    id: "friend_dara",
    nameKm: "ដារ៉ា",
    nameEn: "Dara",
    roleKm: "មិត្តជិតស្និទ្ធដែលចូលចិត្តពន្យារពេលដូចគ្នា",
    roleEn: "Close friend caught in late-night scrolling",
    affinity: 60,
    lastNoteKm: "ទើបតែផ្ញើវីដេអូកំប្លែងមកអ្នក ហើយបបួលជជែកលេង។",
    lastNoteEn: "Just texted a meme reel and invited you to stay up late.",
  },
];

const ITEM_TEN_MIN_BOOK: InventoryItem = {
  id: "ten_min_book",
  nameKm: "សៀវភៅអាន ១០ នាទី",
  nameEn: "10-Minute Book",
  category: "Habit Tool",
  descriptionKm: "ទម្លាប់អានត្រឹម ១០ នាទីរៀងរាល់ថ្ងៃ ដើម្បីពង្រីកគំនិត។",
  descriptionEn: "A daily 10-minute reading anchor that builds clarity without pressure.",
  isNew: true,
};

const ITEM_FIVE_WORDS: InventoryItem = {
  id: "five_word_cards",
  nameKm: "កាតពាក្យអង់គ្លេស ៥ ពាក្យ",
  nameEn: "5-Word English Deck",
  category: "Habit Tool",
  descriptionKm: "រៀនពាក្យអង់គ្លេស ៥ ពាក្យក្នុងមួយថ្ងៃ បង្កើតភាពស្ទាត់ជំនាញបន្តិចម្ដងៗ។",
  descriptionEn: "Five words a day—1,825 words a year from one quiet morning habit.",
  isNew: true,
};

const ITEM_CEDAR_TRAY: InventoryItem = {
  id: "cedar_focus_tray",
  nameKm: "ប្រអប់ដាក់ទូរស័ព្ទស្ងាត់",
  nameEn: "Cedar Focus Tray",
  category: "Habit Tool",
  descriptionKm: "ដាក់ទូរស័ព្ទផ្កាប់មុខ ដើម្បីកាត់បន្ថយការលេងទូរស័ព្ទច្រើនពេក។",
  descriptionEn: "Keeps your phone out of sight while you work on what matters.",
  isNew: true,
};

const ITEM_TOMORROW_PLAN: InventoryItem = {
  id: "tomorrow_plan",
  nameKm: "ផែនការសម្រាប់ថ្ងៃស្អែក",
  nameEn: "Tomorrow's 3-Line Plan",
  category: "Habit Tool",
  descriptionKm: "រៀបចំផែនការច្បាស់លាស់មុនចូលគេង កុំឱ្យព្រឹកឡើងវង្វេងទិសដៅ។",
  descriptionEn: "Three concrete priorities written the night before.",
  isNew: true,
};

const ITEM_OWN_COMPASS: InventoryItem = {
  id: "own_compass",
  nameKm: "កញ្ចក់ប្រៀបធៀបខ្លួនឯង",
  nameEn: "Yesterday's Mirror",
  category: "Mindset",
  descriptionKm: "ប្រៀបធៀបខ្លួនឯងថ្ងៃនេះ ជាមួយខ្លួនឯងកាលពីម្សិលមិញ។",
  descriptionEn: "Measure progress against yesterday's self, never against strangers.",
  isNew: true,
};

export const CANONICAL_SCENES: StoryScene[] = [
  {
    id: "scene-1",
    sceneNumber: 1,
    isCanonical: true,
    titleKm: "ទម្លាប់ 1% ដែលអាចផ្លាស់ប្ដូរជីវិតអ្នក — ការចាប់ផ្ដើម",
    titleEn: "Scene 1: Introduction",
    kicker: "Scene 01 · Introduction",
    illustrationKey: "scene_1",
    narrativeKm: `តើអ្នកធ្លាប់មានអារម្មណ៍ថា ជីវិតរបស់អ្នកមិនមានការរីកចម្រើនទេ?

អ្នកចង់រៀនអ្វីថ្មីៗ ចង់មានអនាគតល្អ ប៉ុន្តែអ្នកតែងតែពន្យារពេលពីមួយថ្ងៃទៅមួយថ្ងៃ។

តាមពិតទៅ អ្នកមិនចាំបាច់ផ្លាស់ប្ដូរជីវិតទាំងមូលក្នុងមួយថ្ងៃនោះទេ។`,
    narrativeEn: `Have you ever felt like your life isn't moving forward?

You want to learn new skills and build a bright future, yet you keep putting things off day after day.

In truth, you don't need to transform your entire life in a single day.`,
    dialogue: {
      speakerKm: "ខ្លួនអ្នកថ្ងៃស្អែក",
      speakerEn: "Future Self",
      quoteKm: "កុំភ័យនឹងផែនការធំពេក។ យប់នេះគ្រាន់តែបើកទំព័រដំបូងក៏គ្រប់គ្រាន់ដែរ។",
      quoteEn: "Don't freeze before a giant plan. Opening the first page tonight is enough.",
    },
    choices: [
      {
        id: "s1-to-s2",
        labelKm: "បើកសៀវភៅ ហើយស្វែងយល់ពីគោលការណ៍ 1% Better Every Day",
        labelEn: "Open your notebook and discover the 1% Better Every Day rule",
        intent: "growth",
        mode: "canonical",
        nextSceneId: "scene-2",
        compoundingDelta: 1,
        grantItems: [ITEM_TEN_MIN_BOOK],
        relationshipEffects: [
          {
            characterId: "future_self",
            delta: 12,
            noteKm: "អ្នកបានឈប់សម្លឹងមើលទូរស័ព្ទ ហើយបើកសៀវភៅកត់ត្រា។",
            noteEn: "You looked away from the screen and opened your notebook.",
          },
        ],
      },
      {
        id: "s1-ai-dara",
        labelKm: "ឆ្លើយតបសាររបស់ដារ៉ា ដែលបបួលលេងទូរស័ព្ទ និងប្រាប់ពីគោលដៅថ្មី",
        labelEn: "Reply to Dara's late-night message and talk about your procrastination",
        intent: "reflection",
        mode: "ai_branch",
        aiPrompt:
          "The player decides to reply honestly to friend Dara who is inviting them to scroll memes late at night, explaining that they feel stuck and want to try changing 1% instead of procrastinating. Show Dara's reaction and offer choices leading toward Scene 2 (The 1% Rule).",
      },
      {
        id: "s1-ai-sokha",
        labelKm: "ដើរទៅសួរយោបល់ពីគ្រូ សុខា អំពីមូលហេតុដែលអ្នកតែងតែពន្យារពេល",
        labelEn: "Ask Mentor Sokha why big goals always make you procrastinate",
        intent: "growth",
        mode: "ai_branch",
        aiPrompt:
          "The player visits Mentor Sokha at the quiet neighborhood bookshop to ask why they want a good future yet keep procrastinating every day. Mentor Sokha introduces the 1% mindset.",
      },
    ],
  },
  {
    id: "scene-2",
    sceneNumber: 2,
    isCanonical: true,
    titleKm: "គោលការណ៍ 1% Better Every Day",
    titleEn: "Scene 2: The 1% Rule",
    kicker: "Scene 02 · The 1% Rule",
    illustrationKey: "scene_2",
    narrativeKm: `មានគោលការណ៍មួយដែលគេហៅថា 1% Better Every Day។

មានន័យថា អ្នកគ្រាន់តែព្យាយាមធ្វើឱ្យខ្លួនឯងប្រសើរឡើងបន្តិចបន្តួចជារៀងរាល់ថ្ងៃ។`,
    narrativeEn: `There is a principle called 1% Better Every Day.

It means you simply aim to improve yourself by a tiny margin every single day.`,
    highlightsKm: [
      "អានសៀវភៅ 10 នាទីក្នុងមួយថ្ងៃ។",
      "រៀនភាសាអង់គ្លេស 5 ពាក្យក្នុងមួយថ្ងៃ។",
      "រៀនជំនាញថ្មីៗបន្តិចម្តងៗ។",
      "រៀបចំផែនការសម្រាប់ថ្ងៃស្អែក។",
    ],
    highlightsEn: [
      "Read a book for 10 minutes a day.",
      "Learn 5 English words a day.",
      "Learn new skills bit by bit.",
      "Prepare a plan for tomorrow.",
    ],
    dialogue: {
      speakerKm: "គ្រូ សុខា",
      speakerEn: "Mentor Sokha",
      quoteKm: "១០ នាទីក្នុងមួយថ្ងៃមើលទៅតិចតួចណាស់ ប៉ុន្តែក្នុងមួយឆ្នាំ វាផ្លាស់ប្ដូររបៀបគិតរបស់អ្នកទាំងស្រុង។",
      quoteEn: "Ten minutes a day looks small, yet over a year it reshapes how you think.",
    },
    choices: [
      {
        id: "s2-to-s3",
        labelKm: "រៀនពាក្យអង់គ្លេស ៥ ពាក្យ រួចងាកមកមើលទម្លាប់អាក្រក់ដែលត្រូវកាត់បន្ថយ",
        labelEn: "Practice 5 English words, then confront the small bad habits stealing your time",
        intent: "growth",
        mode: "canonical",
        nextSceneId: "scene-3",
        compoundingDelta: 1,
        grantItems: [ITEM_FIVE_WORDS],
        relationshipEffects: [
          {
            characterId: "mentor_sokha",
            delta: 14,
            noteKm: "គ្រូ សុខា សរសើរការចាប់ផ្ដើមទម្លាប់ ៥ ពាក្យក្នុងមួយថ្ងៃរបស់អ្នក។",
            noteEn: "Mentor Sokha praised your steady 5-word daily ritual.",
          },
          {
            characterId: "future_self",
            delta: 10,
            noteKm: "ជំនាញតូចៗចាប់ផ្ដើមប្រមូលផ្ដុំជារូបរាង។",
            noteEn: "Small skills are beginning to compound.",
          },
        ],
      },
      {
        id: "s2-ai-overload",
        labelKm: "សាកល្បងបន្ថែមម៉ោងរៀនភ្លាមៗ ៣ ម៉ោងក្នុងថ្ងៃតែមួយ ដើម្បីឱ្យឆាប់ពូកែ",
        labelEn: "Try forcing a 3-hour study marathon today to speed things up",
        intent: "temptation",
        mode: "ai_branch",
        aiPrompt:
          "The player gets impatient and tries to study 3 hours straight instead of following the 1% rule (10 mins reading, 5 words). Explore the burnout risk and how Mentor Sokha or Future Self gently brings them back toward sustainable 1% pacing and Scene 3.",
      },
      {
        id: "s2-ai-skill",
        labelKm: "ជ្រើសរើសជំនាញថ្មីមួយ ហើយរៀបចំកាលវិភាគ ១៥ នាទីសម្រាប់ស្អែក",
        labelEn: "Pick one new practical skill and sketch a 15-minute plan for tomorrow",
        intent: "reflection",
        mode: "ai_branch",
        aiPrompt:
          "The player chooses a concrete skill (like digital design, coding, or writing) to practice bit by bit and writes tomorrow's plan. Reward them with a Skill Journal note and bridge toward Scene 3 (Stop Bad Habits).",
      },
    ],
  },
  {
    id: "scene-3",
    sceneNumber: 3,
    isCanonical: true,
    titleKm: "ការកាត់បន្ថយទម្លាប់អាក្រក់តូចៗ",
    titleEn: "Scene 3: Stop Bad Habits",
    kicker: "Scene 03 · Stop Bad Habits",
    illustrationKey: "scene_3",
    narrativeKm: `ប៉ុន្តែមានរឿងមួយដែលអ្នកត្រូវប្រយ័ត្ន។

ទម្លាប់អាក្រក់តូចៗ ក៏អាចធ្វើឱ្យអ្នកបាត់បង់ពេលវេលាដែរ។

ដូចជា ការលេងទូរស័ព្ទច្រើនពេក ការពន្យារពេល និងការមិនមានផែនការ។

សាកល្បងកាត់បន្ថយទម្លាប់ទាំងនេះបន្តិចម្តងៗ។`,
    narrativeEn: `Yet there is one thing you must watch out for.

Tiny bad habits can quietly steal your time too—such as excessive phone scrolling, procrastination, and having no plan.

Try reducing these habits little by little.`,
    dialogue: {
      speakerKm: "ដារ៉ា",
      speakerEn: "Dara",
      quoteKm: "ហេតុអ្វីថ្ងៃនេះឯងមិនសូវបើកទូរស័ព្ទ? ខ្ញុំទើបតែអូសមើលវីដេអូអស់ ២ ម៉ោងដោយមិនដឹងខ្លួន...",
      quoteEn: "Why haven't you been online today? I just lost two hours scrolling without realizing it...",
    },
    choices: [
      {
        id: "s3-to-s4",
        labelKm: "ដាក់ទូរស័ព្ទក្នុងប្រអប់ស្ងាត់ សរសេរផែនការថ្ងៃស្អែក រួចឈានទៅអនុវត្តផ្ទាល់",
        labelEn: "Place your phone in the cedar tray, write tomorrow's plan, and take action",
        intent: "growth",
        mode: "canonical",
        nextSceneId: "scene-4",
        compoundingDelta: 1,
        grantItems: [ITEM_CEDAR_TRAY, ITEM_TOMORROW_PLAN],
        removeItemIds: ["glowing_phone"],
        relationshipEffects: [
          {
            characterId: "future_self",
            delta: 15,
            noteKm: "អ្នកបានការពារពេលវេលារបស់ខ្លួនពីការអូសទូរស័ព្ទឥតប្រយោជន៍។",
            noteEn: "You protected your focus from endless phone scrolling.",
          },
          {
            characterId: "friend_dara",
            delta: 6,
            noteKm: "ដារ៉ាចាប់ផ្ដើមឆ្ងល់ និងចាប់អារម្មណ៍ពីរបៀបគ្រប់គ្រងពេលវេលារបស់អ្នក។",
            noteEn: "Dara grew curious about how you reclaimed your evenings.",
          },
        ],
      },
      {
        id: "s3-ai-scroll",
        labelKm: "ប្រាប់ខ្លួនឯងថា «សុំលេងទូរស័ព្ទតែ ៥ នាទីទៀតទេ» មុនពេលរៀបចំផែនការ",
        labelEn: "Tell yourself 'just 5 more minutes of scrolling' before planning",
        intent: "temptation",
        mode: "ai_branch",
        aiPrompt:
          "The player falls slightly into the 'just 5 more minutes on the phone' trap, losing 45 minutes with Dara's meme stream. Show the gentle consequence (time lost, compoundingDelta -1) and give an immediate opportunity to recover and move to Scene 4 (Take Action).",
      },
      {
        id: "s3-ai-invite-dara",
        labelKm: "បបួលដារ៉ាសាកល្បងទម្លាប់ដាក់ទូរស័ព្ទឆ្ងាយពីដៃ ៣០ នាទីជាមួយគ្នា",
        labelEn: "Invite Dara to try a 30-minute phone-free planning challenge together",
        intent: "reflection",
        mode: "ai_branch",
        aiPrompt:
          "The player invites friend Dara to join a small 30-minute phone-free planning session together so both reduce bad habits bit by bit. Explore Dara's humorous reluctance turning into genuine support, boosting friend_dara relationship and setting up Scene 4.",
      },
    ],
  },
  {
    id: "scene-4",
    sceneNumber: 4,
    isCanonical: true,
    titleKm: "ចាប់ផ្ដើមអនុវត្តដោយមិនរង់ចាំ",
    titleEn: "Scene 4: Take Action",
    kicker: "Scene 04 · Take Action",
    illustrationKey: "scene_4",
    narrativeKm: `កុំរង់ចាំរហូតដល់អ្នកមានកម្លាំងចិត្តទើបចាប់ផ្ដើម។

ចាប់ផ្ដើមពីអ្វីដែលអ្នកអាចធ្វើបាននៅថ្ងៃនេះ។

កុំប្រៀបធៀបខ្លួនឯងជាមួយអ្នកដទៃ។

ចូរប្រៀបធៀបខ្លួនឯងថ្ងៃនេះ ជាមួយខ្លួនឯងកាលពីម្សិលមិញ។`,
    narrativeEn: `Don't wait until you feel motivated to begin.

Start with whatever you can do today.

Stop comparing yourself with others; compare today's self with yesterday's self.`,
    dialogue: {
      speakerKm: "គ្រូ សុខា",
      speakerEn: "Mentor Sokha",
      quoteKm: "កម្លាំងចិត្តមិនមែនជាមុនទេ វាកើតឡើងក្រោយពេលអ្នកបានបោះជំហានទីមួយរួចហើយ។",
      quoteEn: "Motivation rarely comes first—it arrives right after you take the first step.",
    },
    choices: [
      {
        id: "s4-to-s5",
        labelKm: "បោះជំហានធ្វើសកម្មភាព 1% ថ្ងៃនេះ ហើយឈានទៅដល់សមិទ្ធផលនៃពេលវេលា",
        labelEn: "Take your 1% action today and witness how daily effort compounds",
        intent: "growth",
        mode: "canonical",
        nextSceneId: "scene-5",
        compoundingDelta: 2,
        grantItems: [ITEM_OWN_COMPASS],
        relationshipEffects: [
          {
            characterId: "future_self",
            delta: 18,
            noteKm: "ថ្ងៃនេះអ្នកប្រសើរជាងម្សិលមិញ ហើយលែងប្រៀបធៀបជាមួយអ្នកដទៃទៀតហើយ។",
            noteEn: "Today you outgrew yesterday's self without comparing to anyone else.",
          },
          {
            characterId: "mentor_sokha",
            delta: 10,
            noteKm: "គ្រូ សុខា ញញឹមពេញចិត្តនឹងវិន័យថ្មីរបស់អ្នក។",
            noteEn: "Mentor Sokha nodded with pride at your quiet consistency.",
          },
        ],
      },
      {
        id: "s4-ai-compare",
        labelKm: "ឃើញអ្នកដទៃជោគជ័យលឿនពេកនៅលើបណ្ដាញសង្គម រួចមានអារម្មណ៍បាក់ទឹកចិត្ត",
        labelEn: "See someone else's highlight reel online and feel behind",
        intent: "temptation",
        mode: "ai_branch",
        aiPrompt:
          "The player momentarily compares themselves to peers who appear far ahead on social media, feeling discouraged. Help them refocus on comparing today's self with yesterday's self and offer choices that lead into Scene 5 (Conclusion).",
      },
    ],
  },
  {
    id: "scene-5",
    sceneNumber: 5,
    isCanonical: true,
    isEnding: true,
    titleKm: "សេចក្ដីសន្និដ្ឋាន — អនាគតចាប់ផ្ដើមពីថ្ងៃនេះ",
    titleEn: "Scene 5: Conclusion",
    kicker: "Scene 05 · Conclusion",
    illustrationKey: "scene_5",
    narrativeKm: `សូមចងចាំថា ការរីកចម្រើនមិនមែនកើតឡើងក្នុងមួយយប់នោះទេ។

ជោគជ័យកើតចេញពីការខិតខំប្រឹងប្រែងតូចៗ ដែលអ្នកធ្វើជារៀងរាល់ថ្ងៃ។

ចាប់ផ្ដើមត្រឹមតែ 1% ថ្ងៃនេះ។

ព្រោះអនាគតរបស់អ្នក ចាប់ផ្ដើមពីទម្លាប់ដែលអ្នកជ្រើសរើសនៅថ្ងៃនេះ។`,
    narrativeEn: `Remember that growth does not happen overnight.

Success comes from the small daily efforts you commit to every single day.

Start with just 1% today—because your future begins with the habits you choose today.`,
    closingNoteKm: "សូមអរគុណដែលបានទស្សនាវីដេអូនេះ។",
    closingNoteEn: "Thank you for experiencing this 1% journey.",
    dialogue: {
      speakerKm: "ខ្លួនអ្នកថ្ងៃស្អែក",
      speakerEn: "Future Self",
      quoteKm: "អរគុណដែលមិនបានបោះបង់។ ទម្លាប់ 1% របស់អ្នកបានផ្លាស់ប្ដូរផ្លូវជីវិតរបស់យើងហើយ។",
      quoteEn: "Thank you for starting small and staying steady. Every 1% brought us here.",
    },
    choices: [
      {
        id: "s5-ai-epilogue",
        labelKm: "បន្តសរសេររឿងអនាគតរបស់អ្នកនៅថ្ងៃទី ៣៦៥ ជាមួយ AI",
        labelEn: "Continue with fast AI to see your personalized Day 365 Epilogue",
        intent: "growth",
        mode: "ai_branch",
        aiPrompt:
          "The player has completed the 5 canonical lessons of ទម្លាប់ 1%. Write a deeply inspiring, personal Day 365 epilogue scene in Khmer and English reflecting the exact items in their inventory and their relationship levels with Mentor Sokha, Dara, and Future Self.",
      },
      {
        id: "s5-restart",
        labelKm: "ចាប់ផ្ដើមដំណើរ 1% ថ្មីម្ដងទៀត",
        labelEn: "Start a fresh 1% journey from Scene 1",
        intent: "reflection",
        mode: "canonical",
        nextSceneId: "RESTART",
      },
    ],
  },
];

export function getCanonicalSceneById(id: string): StoryScene | undefined {
  return CANONICAL_SCENES.find((s) => s.id === id);
}

export function getRelationshipStatusLabel(affinity: number): {
  labelKm: string;
  labelEn: string;
  tone: "high" | "mid" | "low";
} {
  if (affinity >= 75) {
    return { labelKm: "ជឿជាក់ខ្ពស់", labelEn: "Aligned", tone: "high" };
  }
  if (affinity >= 50) {
    return { labelKm: "កំពុងរីកចម្រើន", labelEn: "Growing", tone: "mid" };
  }
  return { labelKm: "ត្រូវការយកចិត្តទុកដាក់", labelEn: "Fragile", tone: "low" };
}

export function calculateCompounding(days: number): number {
  const safeDays = Math.max(0, days);
  return Number(Math.pow(1.01, safeDays).toFixed(2));
}
