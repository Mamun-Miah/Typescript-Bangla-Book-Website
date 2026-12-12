export type CodeLanguage = 'typescript' | 'tsx' | 'javascript' | 'json' | 'bash';

export type LessonBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'code'; code: string; filename: string; language?: CodeLanguage; caption?: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'callout'; title: string; text: string };

export type LessonSection = {
  id: string;
  title: string;
  blocks: LessonBlock[];
};

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  part: number;
  duration: number;
  level: 'শুরুর পাঠ' | 'মধ্যবর্তী' | 'অ্যাডভান্সড';
  objectives: string[];
  sections: LessonSection[];
  takeaways: string[];
  exercise: {
    title: string;
    description: string;
    starterCode?: string;
    solution: string;
    explanation: string;
    language?: CodeLanguage;
    solutionFilename?: string;
  };
  quiz: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  };
  references: { label: string; url: `https://${string}` }[];
};
