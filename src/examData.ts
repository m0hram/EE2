export type QuestionType = 'mcq' | 'text';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  question: string;
  answer: string;
  explanation: string;
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq';
  options: string[];
}

export interface TextQuestion extends BaseQuestion {
  type: 'text';
  prompt?: string; // Keyword in brackets
}

export interface ExamSection {
  id: string;
  title: string;
  passage?: string;
  questions: (MCQQuestion | TextQuestion)[];
}

export const examSections: ExamSection[] = [
  {
    id: 'q1',
    title: '✨ السؤال الأول: اختر الإجابة الصحيحة من بين الأقواس (15 درجات)',
    questions: [
      {
        id: 'q1-1',
        type: 'mcq',
        question: 'You ...... study hard to pass the exam.',
        options: ['must', 'mustn’t', 'had to'],
        answer: 'must',
        explanation: 'للتعبير عن الضرورة القوية والنصيحة الملزمة نستخدم must.'
      },
      {
        id: 'q1-2',
        type: 'mcq',
        question: 'I ...... wake up early yesterday.',
        options: ['have to', 'had to', 'will have to'],
        answer: 'had to',
        explanation: 'الجملة في الماضي بسبب وجود كلمة yesterday لذلك نستخدم had to.'
      },
      {
        id: 'q1-3',
        type: 'mcq',
        question: 'Sara used to ...... tennis when she was young.',
        options: ['plays', 'play', 'played'],
        answer: 'play',
        explanation: 'الفعل بعد used to دائمًا يكون في المصدر.'
      },
      {
        id: 'q1-4',
        type: 'mcq',
        question: 'If I ...... rich, I would buy a big house.',
        options: ['am', 'were', 'had been'],
        answer: 'were',
        explanation: 'في الحالة التانية من قاعدة if (if type 2) نستخدم were مع كل الضمائر للتعبير عن التخيل.'
      },
      {
        id: 'q1-5',
        type: 'mcq',
        question: 'If he studies well, he ...... pass the exam.',
        options: ['would', 'will', 'would have'],
        answer: 'will',
        explanation: 'الحالة الأولى من if يتبعها مضارع ثم will والمصدر.'
      },
      {
        id: 'q1-6',
        type: 'mcq',
        question: 'If they had arrived earlier, they ...... the train.',
        options: ['catch', 'would catch', 'would have caught'],
        answer: 'would have caught',
        explanation: 'الحالة الثالثة من if: فعل الشرط had p.p وجواب الشرط would have p.p.'
      },
      {
        id: 'q1-7',
        type: 'mcq',
        question: 'She seems ...... tired today.',
        options: ['be', 'to be', 'being'],
        answer: 'to be',
        explanation: 'نستخدم seem to والمصدر للتعبير عن ما يبدو عليه الشخص.'
      },
      {
        id: 'q1-8',
        type: 'mcq',
        question: 'Students are supposed to ...... their homework.',
        options: ['do', 'doing', 'did'],
        answer: 'do',
        explanation: 'بعد be supposed to نستخدم الفعل في المصدر.'
      },
      {
        id: 'q1-9',
        type: 'mcq',
        question: 'I ...... coffee when I was a child.',
        options: ['didn’t use to drink', 'don’t use to drink', 'wasn’t use to drink'],
        answer: 'didn’t use to drink',
        explanation: 'في النفي في الماضي لعادة قديمة نستخدم didn’t use to + inf.'
      },
      {
        id: 'q1-10',
        type: 'mcq',
        question: 'We ...... travel tomorrow morning.',
        options: ['are going to', 'will have', 'had to'],
        answer: 'are going to',
        explanation: 'للتعبير عن نية أو خطة مستقبلية نستخدم are going to.'
      },
      {
        id: 'q1-11',
        type: 'mcq',
        question: 'By next year, I ...... graduated.',
        options: ['will have', 'had', 'have'],
        answer: 'will have',
        explanation: 'بوجود by وكلمة دالة على المستقبل، نستخدم المستقبل التام will have + p.p.'
      },
      {
        id: 'q1-12',
        type: 'mcq',
        question: 'I know Ali, so this sentence is ......',
        options: ['stative', 'future', 'conditional'],
        answer: 'stative',
        explanation: 'الفعل know من أفعال الحالة (stative verbs) ولا يمكن استخدامه بصيغة ing هنا.'
      },
      {
        id: 'q1-13',
        type: 'mcq',
        question: 'Unless you hurry, you ...... late.',
        options: ['are', 'will be', 'were'],
        answer: 'will be',
        explanation: 'قاعدة Unless تتبع قواعد if (الحالة الأولى) يتبعها مضارع ثم will.'
      },
      {
        id: 'q1-14',
        type: 'mcq',
        question: 'He didn’t mean ...... you.',
        options: ['hurt', 'hurting', 'to hurt'],
        answer: 'to hurt',
        explanation: 'الفعل mean كفعل يقصد يتبعه to + المصدر.'
      },
      {
        id: 'q1-15',
        type: 'mcq',
        question: 'I ...... help you with your homework.',
        options: ['will', 'going to', 'had'],
        answer: 'will',
        explanation: 'للتعبير عن عرض المساعدة بشكل عفوي أو قرار سريع نستخدم will.'
      }
    ]
  },
  {
    id: 'q2',
    title: '✍️ السؤال الثاني: صحح الخطأ (5 درجات)',
    questions: [
      {
        id: 'q2-1',
        type: 'text',
        question: 'He used to (playing) football.',
        answer: 'He used to play football',
        explanation: 'بعد used to يأتي الفعل في المصدر (bedoon ing).'
      },
      {
        id: 'q2-2',
        type: 'text',
        question: 'If I (will see) him, I’ll tell him.',
        answer: 'If I see him, I’ll tell him',
        explanation: 'في الحالة الأولى من if لا نستخدم will في جملة فعل الشرط، بل نستخدم المضارع البسيط.'
      },
      {
        id: 'q2-3',
        type: 'text',
        question: 'I (am knowing) the answer.',
        answer: 'I know the answer',
        explanation: 'know من أفعال الحالة Stative verbs ولا يوضع لها ing.'
      },
      {
        id: 'q2-4',
        type: 'text',
        question: 'She (don’t) have to study today.',
        answer: 'She doesn’t have to study today',
        explanation: 'الضمير she يأخذ doesn’t في نفي المضارع.'
      },
      {
        id: 'q2-5',
        type: 'text',
        question: 'If he had studied, he would (passed).',
        answer: 'If he had studied, he would have passed',
        explanation: 'الحالة الثالثة لـ if يكون جواب الشرط would have p.p.'
      }
    ]
  },
  {
    id: 'q3',
    title: '✍️ السؤال الثالث: أكمل الجمل بالكلمات المناسبة (5 درجات)',
    questions: [
      {
        id: 'q3-1',
        type: 'text',
        question: 'If I were you, I ...... apologize.',
        answer: 'would',
        explanation: 'من صور الحالة التانية للتخيل والنصيحة ইফ آي وير يو، آي وود.'
      },
      {
        id: 'q3-2',
        type: 'text',
        question: 'She used to ...... very shy.',
        answer: 'be',
        explanation: 'الفعل يكون في المصدر هو be.'
      },
      {
        id: 'q3-3',
        type: 'text',
        question: 'You don’t have to ...... early.',
        answer: 'come',
        explanation: 'بعد don\'t have to نأتي بالفعل في المصدر.'
      },
      {
        id: 'q3-4',
        type: 'text',
        question: 'By 2030, I will have ...... university.',
        answer: 'finished',
        explanation: 'بوجود will have نأتي بالتصريف الثالث.'
      },
      {
        id: 'q3-5',
        type: 'text',
        question: 'He seems ...... understand the lesson.',
        answer: 'to',
        explanation: 'نستخدم to قبل المصدر مع الفعل seem.'
      }
    ]
  },
  {
    id: 'q4',
    title: '✍️ السؤال الرابع: كوّن جمل باستخدام الكلمات الآتية (5 درجات)',
    questions: [
      {
        id: 'q4-1',
        type: 'text',
        question: 'used to / play / football',
        answer: 'I used to play football.',
        explanation: 'استخدام سليم لقاعدة used to.'
      },
      {
        id: 'q4-2',
        type: 'text',
        question: 'if / study / pass',
        answer: 'If you study, you will pass.',
        explanation: 'استخدام سليم للحالة الأولى لـ if.'
      },
      {
        id: 'q4-3',
        type: 'text',
        question: 'seem / tired',
        answer: 'He seems tired.',
        explanation: 'فعل seem يتبعه الصفة.'
      },
      {
        id: 'q4-4',
        type: 'text',
        question: 'will have / finish',
        answer: 'I will have finished my homework by 8.',
        explanation: 'قاعدة المستقبل التام صحيحة.'
      },
      {
        id: 'q4-5',
        type: 'text',
        question: 'supposed to / wear / uniform',
        answer: 'Students are supposed to wear uniform.',
        explanation: 'استخدام تركيبة supposed to بشكل سليم.'
      }
    ]
  }
];
