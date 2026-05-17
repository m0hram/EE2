export type Category = {
  id: string;
  title: string;
  defIds: string[];
  listIds: string[];
  mcqIds?: string[];
};

export type Definition = {
  id: string;
  english: string;
  arabic: string;
};

export type ListItem = {
  english: string;
  arabic: string;
};

export type List = {
  id: string;
  title: string;
  items: ListItem[];
};

export type MCQ = {
  id: number;
  question: string;
  options: { A: string; B: string; C: string; D: string; [key: string]: string };
  answer: 'A' | 'B' | 'C' | 'D';
};

export const categories: Category[] = [
  {
    id: 'must_have_need',
    title: 'MUST / HAVE TO / NEED TO',
    defIds: ['must_base', 'haveto_base', 'needto_base', 'neg_must', 'past_must', 'fut_must'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'used_to',
    title: 'Used To',
    defIds: ['usedto_aff', 'usedto_neg', 'usedto_q', 'usedto_notes'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'if_clauses',
    title: 'If Clauses',
    defIds: ['if_type0', 'if_type1', 'if_type2', 'if_type3', 'if_unless', 'if_tools'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'seem_mean_suppose',
    title: 'Seem / Mean / Suppose',
    defIds: ['seem_rule', 'mean_rule', 'suppose_rule'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'stative_verbs',
    title: 'Stative Verbs',
    defIds: ['stative_rule', 'stative_examples'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'future_tenses',
    title: 'Future',
    defIds: ['fut_will', 'fut_goingto', 'fut_prc', 'fut_perf', 'fut_words'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'grammar_rules',
    title: 'الروابط الزمنية والقوانين',
    defIds: ['time_links', 'quick_rules', 'common_mistakes'],
    listIds: [],
    mcqIds: []
  }
];

export const definitions: Definition[] = [
  // MUST / HAVE TO / NEED TO
  { id: 'must_base', english: 'Must + مصدر', arabic: 'ضرورة قوية / رأي شخصي\nYou must obey your parents.\n(لازم تسمع كلام أهلك… عشان الواي فاي ميختفيش فجأة 😭)' },
  { id: 'haveto_base', english: 'Have to + مصدر', arabic: 'إجبار بسبب ظروف أو قوانين\nI have to wear uniform.\n(مضطر ألبس يونيفورم… المدرسة فاتحة معسكر 😭)' },
  { id: 'needto_base', english: 'Need to + مصدر', arabic: 'يحتاج\nYou need to sleep early.\n(نام بدري بدل ما تبقى باندا 🐼)' },
  { id: 'neg_must', english: 'النفي', arabic: "Don’t / Doesn’t have to: مش ضروري\nYou don’t have to come. (الكرسي متكسر أصلًا 😭)\nNeedn’t + مصدر: مش ضروري\nYou needn’t buy food. (ماما طبخت جيش 😭🍲)" },
  { id: 'past_must', english: 'الماضي', arabic: 'Had to + مصدر: كان لازم\nI had to study yesterday. (لكن دخلت أشوف إشعار واحد وضعت 😭)' },
  { id: 'fut_must', english: 'المستقبل', arabic: 'Will have to: سيضطر\nWe will have to hurry. (وإلا الباص هيقول سلام 😭🚌)\nWill be able to: سيكون قادرًا\nShe will be able to drive soon. (ادعوا للشارع 😭🚗)\nWon’t have to: لن يضطر / Won’t be necessary: لن يكون ضروريًا' },

  // Used To
  { id: 'usedto_aff', english: 'الإثبات', arabic: 'فاعل + used to + مصدر\nI used to play tennis. (كنت بلعب تنس… دلوقتي بلعب بأعصابي 🎾😭)' },
  { id: 'usedto_neg', english: 'النفي', arabic: 'فاعل + didn’t use to + مصدر\nI didn’t use to drink tea. (مكنتش بشرب شاي… لحد ما الثانوية ظهرت 😭☕)' },
  { id: 'usedto_q', english: 'السؤال', arabic: 'Did + فاعل + use to + مصدر؟\nDid you use to swim? (كنت بتعرف تعوم؟ — لا، كنت بصاحب الشط بس 😭)' },
  { id: 'usedto_notes', english: 'ملاحظات Used To', arabic: 'استخداماتها: عادة قديمة انتهت، حالة قديمة انتهت.\nNada used to be shy. (ندى كانت كسوفة… دلوقتي المايك بيخاف منها 😭🎤)' },

  // If Clauses
  { id: 'if_type0', english: 'Type 0 (حقائق علمية)', arabic: 'If + مضارع → مضارع\nIf you heat ice, it melts. (التلج مش عنيد 😭🧊)' },
  { id: 'if_type1', english: 'Type 1 (احتمال حقيقي)', arabic: 'If + مضارع → will + مصدر\nIf you study, you will succeed. (لو ذاكرت هتنجح ❤️)' },
  { id: 'if_type2', english: 'Type 2 (خيال)', arabic: 'If + ماضي بسيط → would + مصدر\nIf I were rich, I would travel. (دلوقتي بنسافر من الأوضة للصالة 😭)\nملحوظة مهمة: مع if type 2 نستخدم Were مع كل الضمائر.' },
  { id: 'if_type3', english: 'Type 3 (ندم)', arabic: 'If + had p.p → would have p.p\nIf he had studied, he would have passed. (بس كان عامل نفسه هيذاكر “بعد شوية” 😭)' },
  { id: 'if_unless', english: 'Unless', arabic: 'Unless = If not\nUnless you hurry, you’ll miss the train. (لو مستعجلتش القطر هيمشي 😭🚂)' },
  { id: 'if_tools', english: 'أدوات في الشرط', arabic: 'if: إذا\nwhen: عندما\nunless: إلا إذا' },

  // Seem / Mean / Suppose
  { id: 'seem_rule', english: 'Seem', arabic: 'seem + adjective\nHe seems angry. (واضح إنه متعصب… غالبًا الإنترنت فصل 😭)\nseem to + مصدر\nIt seems that...' },
  { id: 'mean_rule', english: 'Mean', arabic: 'mean + اسم: يعني\nBlue means calmness.\nmean to + مصدر: يقصد\nI didn’t mean to shout.' },
  { id: 'suppose_rule', english: 'Suppose', arabic: 'be supposed to + مصدر: من المفترض\nWe are supposed to arrive on time.\nsuppose + جملة: افترض\nSuppose you become famous.' },

  // Stative Verbs
  { id: 'stative_rule', english: 'Stative Verbs', arabic: 'أفعال لا تأخذ ing\nمشاعر: love – hate – prefer – like\nتفكير: know – understand – remember – believe\nحواس: see – hear – smell – taste' },
  { id: 'stative_examples', english: 'أمثلة توضيحية', arabic: '✅ I know the answer.\n❌ I am knowing the answer.\n✅ She likes chocolate.\n❌ She is liking chocolate.' },

  // Future
  { id: 'fut_will', english: 'Will', arabic: 'قرار سريع، توقع، وعد.\nI will help you. هساعدك ❤️' },
  { id: 'fut_goingto', english: 'Be going to', arabic: 'خطة / نية\nI’m going to study tonight. (يعني هتفتح الكتاب وتسرح 😭)' },
  { id: 'fut_prc', english: 'Present Continuous للمستقبل', arabic: 'ترتيب مؤكد\nWe are traveling tomorrow. (الحجز اتعمل خلاص ✈️)' },
  { id: 'fut_perf', english: 'Future Perfect', arabic: 'will have + p.p\nBy 2030, I will have graduated. (إن شاء الله قبل الشيخوخة 😭)' },
  { id: 'fut_words', english: 'الكلمات الدالة', arabic: 'Future: tomorrow / next / soon\nFuture perfect: by / by the time' },

  // Rules
  { id: 'time_links', english: 'الروابط الزمنية', arabic: 'after: بعد\nbefore: قبل\nwhen: عندما\nas soon as: بمجرد أن\nuntil / till: حتى\nأمثلة:\nI’ll phone you when I arrive.' },
  { id: 'quick_rules', english: 'أهم القوانين السريعة', arabic: '✅ must study (must + مصدر)\n✅ used to play (used to + مصدر)\n✅ didn’t use to (بدون d)\n✅ if type 2 (were / would)\n✅ if type 3 (had p.p)\n✅ future perfect (will have p.p)' },
  { id: 'common_mistakes', english: 'أشهر أخطاء الامتحان', arabic: '❌ He used to playing | ✅ He used to play\n❌ If I will see him | ✅ If I see him\n❌ She don’t have to | ✅ She doesn’t have to\n❌ I am knowing him | ✅ I know him' }
];

export const lists: List[] = [];

export const mcqs: MCQ[] = [];
