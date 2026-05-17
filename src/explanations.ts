export interface DetailedLesson {
    id: string;
    title: string;
    sections: {
        subtitle?: string;
        content: string[];
    }[];
}

export const detailedLessons: DetailedLesson[] = [
    {
        id: 'cheat_sheet',
        title: 'برشامة الامتحان 🔥',
        sections: [
            {
                subtitle: '⭐ MUST / HAVE TO / NEED TO',
                content: [
                    'must + inf (لازم): You must study',
                    'have to + inf (مضطر): I have to go',
                    'need to + inf (محتاج): You need to sleep'
                ]
            },
            {
                subtitle: '❌ النفي',
                content: [
                    'don’t / doesn’t have to (مش ضروري): You don’t have to come',
                    'needn’t + inf (مش ضروري): You needn’t worry'
                ]
            },
            {
                subtitle: '⏳ الماضي / المستقبل',
                content: [
                    'had to (كان لازم)',
                    'will have to (هيضطر)',
                    'will be able to (هيكون قادر)'
                ]
            },
            {
                subtitle: '⭐ USED TO',
                content: [
                    'إثبات: used to + inf',
                    'I used to play',
                    'نفي: didn’t use to + inf',
                    'I didn’t use to smoke',
                    'سؤال: Did + subj + use to',
                    'Did you use to swim?'
                ]
            },
            {
                subtitle: '🚨 مهم في Used To',
                content: [
                    '❌ used to playing',
                    '✅ used to play',
                    '❌ didn’t used to',
                    '✅ didn’t use to'
                ]
            },
            {
                subtitle: '⭐ IF CLAUSES - Type 0',
                content: [
                    'حقيقة',
                    'If + present → present',
                    '✅ If you heat ice, it melts'
                ]
            },
            {
                subtitle: '⭐ IF CLAUSES - Type 1',
                content: [
                    'احتمال حقيقي',
                    'If + present → will + inf',
                    '✅ If you study, you will pass'
                ]
            },
            {
                subtitle: '⭐ IF CLAUSES - Type 2',
                content: [
                    'خيال',
                    'If + past → would + inf',
                    '✅ If I were rich, I would travel',
                    '🚨 نستخدم were مع كل الضمائر'
                ]
            },
            {
                subtitle: '⭐ IF CLAUSES - Type 3',
                content: [
                    'ندم',
                    'If + had p.p → would have p.p',
                    '✅ If he had studied, he would have passed'
                ]
            },
            {
                subtitle: '⭐ Unless',
                content: [
                    'unless = if not',
                    '✅ Unless you hurry, you’ll miss the bus'
                ]
            },
            {
                subtitle: '⭐ SEEM',
                content: [
                    'seem + adj: He seems tired',
                    'seem to + inf: She seems to understand',
                    'It seems that: It seems that he is absent'
                ]
            },
            {
                subtitle: '⭐ MEAN',
                content: [
                    'mean + noun: Red means danger',
                    'mean to + inf: I didn’t mean to hurt you'
                ]
            },
            {
                subtitle: '⭐ SUPPOSE',
                content: [
                    'be supposed to + inf: You are supposed to study',
                    'suppose + sentence: Suppose you become rich'
                ]
            },
            {
                subtitle: '⭐ STATIVE VERBS',
                content: [
                    'لا تأخذ ing زي:',
                    'love – like – hate – know – understand – believe – remember – see – hear',
                    '✅ I know him',
                    '❌ I am knowing him'
                ]
            },
            {
                subtitle: '⭐ FUTURE',
                content: [
                    'will + inf: قرار / توقع',
                    '✅ I will help you',
                    'am/is/are going to: خطة او نية',
                    '✅ I’m going to study',
                    'present continuous (am/is/are + ing): ترتيب',
                    '✅ We are traveling tomorrow',
                    'future perfect (will have + p.p): هيكون خلص',
                    '✅ I will have finished by 8'
                ]
            },
            {
                subtitle: '⭐ الكلمات الدالة',
                content: [
                    'future: tomorrow / next / soon',
                    'future perfect: by / by the time'
                ]
            },
            {
                subtitle: '⭐ الروابط الزمنية',
                content: [
                    'after: بعد',
                    'before: قبل',
                    'when: عندما',
                    'as soon as: بمجرد أن',
                    'until / till: حتى'
                ]
            },
            {
                subtitle: '🚨 أهم الأخطاء',
                content: [
                    '❌ will studying | ✅ will study',
                    '❌ used to playing | ✅ used to play',
                    '❌ If I will see him | ✅ If I see him',
                    '❌ She don’t have to | ✅ She doesn’t have to',
                    '❌ I am understanding | ✅ I understand'
                ]
            },
            {
                subtitle: '🧠 قوانين ذهبية',
                content: [
                    '✅ بعد modal → مصدر (must / will / should)',
                    '✅ بعد used to → مصدر',
                    '✅ type 2 → would',
                    '✅ type 3 → had p.p',
                    '✅ stative verbs بدون ing'
                ]
            },
            {
                subtitle: '🔥 حفظ سريع',
                content: [
                    'must → must + inf',
                    'used to → used to + inf',
                    'if 1 → present → will',
                    'if 2 → past → would',
                    'if 3 → had p.p → would have p.p',
                    'future perfect → will have + p.p'
                ]
            },
            {
                subtitle: '😂 خطة النجاح',
                content: [
                    '❌ متفتحش تيك توك',
                    '❌ متقولش "هبدأ بعد شوية"',
                    '✅ اشرب مية',
                    '✅ ركز',
                    '✅ حل كتير',
                    '❤️ لو حفظت البرشام ده فالامتحان هيقولك: "إنت جاي تحل ولا تصححلي؟" 😭🔥'
                ]
            }
        ]
    },
    {
        id: 'must_have_need',
        title: 'MUST / HAVE TO / NEED TO',
        sections: [
            {
                subtitle: 'Must + مصدر',
                content: [
                    'ضرورة قوية / رأي شخصي',
                    'You must obey your parents.',
                    'لازم تسمع كلام أهلك… عشان الواي فاي ميختفيش فجأة 😭'
                ]
            },
            {
                subtitle: 'Have to + مصدر',
                content: [
                    'إجبار بسبب ظروف أو قوانين',
                    'I have to wear uniform.',
                    'مضطر ألبس يونيفورم… المدرسة فاتحة معسكر 😭'
                ]
            },
            {
                subtitle: 'Need to + مصدر',
                content: [
                    'يحتاج',
                    'You need to sleep early.',
                    'نام بدري بدل ما تبقى باندا 🐼'
                ]
            },
            {
                subtitle: '❌ النفي',
                content: [
                    "Don’t / Doesn’t have to: مش ضروري",
                    "You don’t have to come. (مش لازم تيجي… الكرسي متكسر أصلًا 😭)",
                    "Needn’t + مصدر: مش ضروري",
                    "You needn’t buy food. (مش لازم تجيب أكل… ماما طبخت جيش 😭🍲)"
                ]
            },
            {
                subtitle: '⏳ الماضي',
                content: [
                    "Had to + مصدر: كان لازم",
                    "I had to study yesterday. (كان لازم أذاكر… لكن دخلت أشوف إشعار واحد وضعت 😭)"
                ]
            },
            {
                subtitle: '🔮 المستقبل',
                content: [
                    "Will have to: سيضطر",
                    "We will have to hurry. (هنضطر نجري… وإلا الباص هيقول سلام 😭🚌)",
                    "Will be able to: سيكون قادرًا",
                    "She will be able to drive soon. (هتعرف تسوق قريب… ادعوا للشارع 😭🚗)",
                    "Won’t have to: لن يضطر",
                    "You won’t have to clean today. (مش هتحتاج تنظف النهارده… المعجزة حصلت 😂)",
                    "Won’t be necessary: لن يكون ضروريًا",
                    "It won’t be necessary to call him. (مش ضروري تكلمه… هو هيظهر لوحده 😭)"
                ]
            }
        ]
    },
    {
        id: 'used_to',
        title: 'Used To',
        sections: [
            {
                subtitle: 'الإثبات',
                content: [
                    "فاعل + used to + مصدر",
                    "I used to play tennis.",
                    "كنت بلعب تنس… دلوقتي بلعب بأعصابي 🎾😭"
                ]
            },
            {
                subtitle: 'النفي',
                content: [
                    "فاعل + didn’t use to + مصدر",
                    "I didn’t use to drink tea.",
                    "مكنتش بشرب شاي… لحد ما الثانوية ظهرت 😭☕"
                ]
            },
            {
                subtitle: 'السؤال',
                content: [
                    "Did + فاعل + use to + مصدر؟",
                    "Did you use to swim?",
                    "كنت بتعرف تعوم؟ — لا، كنت بصاحب الشط بس 😭"
                ]
            },
            {
                subtitle: '⭐ ملاحظات Used To',
                content: [
                    "استخداماتها: عادة قديمة انتهت، حالة قديمة انتهت.",
                    "مثال:",
                    "Nada used to be shy.",
                    "ندى كانت كسوفة… دلوقتي المايك بيخاف منها 😭🎤"
                ]
            }
        ]
    },
    {
        id: 'if_clauses',
        title: 'If Clauses',
        sections: [
            {
                subtitle: '✅ Type 0 (حقائق علمية)',
                content: [
                    "If + مضارع → مضارع",
                    "If you heat ice, it melts.",
                    "لو سخنت التلج بيسيح… التلج مش عنيد 😭🧊"
                ]
            },
            {
                subtitle: '✅ Type 1 (احتمال حقيقي)',
                content: [
                    "If + مضارع → will + مصدر",
                    "If you study, you will succeed.",
                    "لو ذاكرت هتنجح ❤️"
                ]
            },
            {
                subtitle: '✅ Type 2 (خيال)',
                content: [
                    "If + ماضي بسيط → would + مصدر",
                    "If I were rich, I would travel.",
                    "لو كنت غني كنت سافرت… دلوقتي بنسافر من الأوضة للصالة 😭",
                    "ملحوظة مهمة: مع if type 2 نستخدم Were مع كل الضمائر (If I were you…)"
                ]
            },
            {
                subtitle: '✅ Type 3 (ندم)',
                content: [
                    "If + had p.p → would have p.p",
                    "If he had studied, he would have passed.",
                    "لو كان ذاكر كان نجح… بس كان عامل نفسه هيذاكر “بعد شوية” 😭"
                ]
            },
            {
                subtitle: '⭐ Unless',
                content: [
                    "Unless = If not",
                    "Unless you hurry, you’ll miss the train.",
                    "لو مستعجلتش القطر هيمشي 😭🚂"
                ]
            },
            {
                subtitle: '⭐ أدوات في الشرط',
                content: [
                    "if : إذا",
                    "when : عندما",
                    "unless : إلا إذا"
                ]
            }
        ]
    },
    {
        id: 'seem_mean_suppose',
        title: 'Seem / Mean / Suppose',
        sections: [
            {
                subtitle: '⭐ Seem',
                content: [
                    "seem + adjective",
                    "He seems angry. (واضح إنه متعصب… غالبًا الإنترنت فصل 😭)",
                    "seem to + مصدر",
                    "She seems to understand. (واضح إنها فاهمة… أو بتمثل الأوسكار 😭)",
                    "It seems that",
                    "It seems that Ali is absent. (يبدو إن علي غايب… السرير كسب المعركة 😭)"
                ]
            },
            {
                subtitle: '⭐ Mean',
                content: [
                    "mean + اسم: يعني",
                    "Blue means calmness. (الأزرق يعني هدوء… إلا لو في امتحان 😭)",
                    "mean to + مصدر: يقصد",
                    "I didn’t mean to shout. (مكنتش أقصد أزعق ❤️)"
                ]
            },
            {
                subtitle: '⭐ Suppose',
                content: [
                    "be supposed to + مصدر: من المفترض",
                    "We are supposed to arrive on time. (المفروض نوصل في المعاد… مش بعد النهاية 😭)",
                    "suppose + جملة: افترض",
                    "Suppose you become famous. (تخيل تبقى مشهور… هتعمل نفسك مش شايف صحابك 😭)"
                ]
            }
        ]
    },
    {
        id: 'stative_verbs',
        title: 'Stative Verbs',
        sections: [
            {
                subtitle: 'أفعال لا تأخذ ing',
                content: [
                    "مشاعر: love – hate – prefer – like",
                    "تفكير: know – understand – remember – believe",
                    "حواس: see – hear – smell – taste"
                ]
            },
            {
                subtitle: 'أمثلة توضيحية',
                content: [
                    "✅ I know the answer.",
                    "❌ I am knowing the answer.",
                    "✅ She likes chocolate.",
                    "❌ She is liking chocolate. (إلا لو إعلان شيكولاتة طبعًا 😭🍫)"
                ]
            }
        ]
    },
    {
        id: 'future_tenses',
        title: 'Future',
        sections: [
            {
                subtitle: '✅ Will',
                content: [
                    "استخداماته: قرار سريع، توقع، وعد.",
                    "I will help you. هساعدك ❤️"
                ]
            },
            {
                subtitle: '✅ Be going to',
                content: [
                    "خطة / نية",
                    "I’m going to study tonight. (يعني هتفتح الكتاب وتسرح 😭)"
                ]
            },
            {
                subtitle: '✅ Present Continuous للمستقبل',
                content: [
                    "ترتيب مؤكد",
                    "We are traveling tomorrow. (الحجز اتعمل خلاص ✈️)"
                ]
            },
            {
                subtitle: '✅ Future Perfect',
                content: [
                    "will have + p.p",
                    "By 2030, I will have graduated. (بحلول 2030 هكون اتخرجت… إن شاء الله قبل الشيخوخة 😭)"
                ]
            },
            {
                subtitle: '⭐ الكلمات الدالة',
                content: [
                    "Future: tomorrow / next / soon",
                    "Future perfect: by / by the time"
                ]
            }
        ]
    },
    {
        id: 'grammar_rules',
        title: 'الروابط الزمنية والقوانين',
        sections: [
            {
                subtitle: '⭐ الروابط الزمنية',
                content: [
                    "after: بعد",
                    "before: قبل",
                    "when: عندما",
                    "as soon as: بمجرد أن",
                    "until / till: حتى",
                    "أمثلة:",
                    "I’ll phone you when I arrive. (هكلمك لما أوصل… لو البطارية عاشت 😭🔋)",
                    "Don’t go until I come. (متتحركش لحد ما أجي… عشان متوهش 😭)"
                ]
            },
            {
                subtitle: '⭐ أهم القوانين السريعة',
                content: [
                    "✅ must study (must + مصدر)",
                    "✅ used to play (used to + مصدر)",
                    "✅ didn’t use to (بدون d)",
                    "✅ if type 2 (were / would)",
                    "✅ if type 3 (had p.p)",
                    "✅ future perfect (will have p.p)"
                ]
            },
            {
                subtitle: '🚨 أشهر أخطاء الامتحان',
                content: [
                    "❌ He used to playing | ✅ He used to play",
                    "❌ If I will see him | ✅ If I see him",
                    "❌ She don’t have to | ✅ She doesn’t have to",
                    "❌ I am knowing him | ✅ I know him"
                ]
            }
        ]
    }
];
