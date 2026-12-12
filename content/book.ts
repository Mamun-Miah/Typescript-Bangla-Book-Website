import { advancedLessons } from './advanced';
import { foundationLessons } from './foundations';
import { productionLessons } from './production';

export const bookParts = [
  { number: 1, title: 'শুরু করা', description: 'ভাষার সাথে প্রথম পরিচয়' },
  { number: 2, title: 'টাইপের ভাষা', description: 'ডেটাকে সঠিকভাবে প্রকাশ' },
  { number: 3, title: 'ফাংশন ও মডেলিং', description: 'আচরণ ও স্টেটের নকশা' },
  { number: 4, title: 'জেনেরিকের শক্তি', description: 'পুনর্ব্যবহারযোগ্য টাইপ' },
  { number: 5, title: 'টাইপ ইঞ্জিনিয়ারিং', description: 'টাইপ সিস্টেমের গভীরে' },
  { number: 6, title: 'রানটাইম ও ডেটা', description: 'বাস্তব ডেটা, নিরাপদ কোড' },
  { number: 7, title: 'প্রোডাকশন প্রস্তুতি', description: 'পরীক্ষা, পারফরম্যান্স ও টুলিং' },
  { number: 8, title: 'প্রজেক্ট ও পরের ধাপ', description: 'শেখা থেকে তৈরি করা' },
] as const;

export const lessons = [...foundationLessons, ...advancedLessons, ...productionLessons];
export const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
export const totalMinutes = lessons.reduce((total, lesson) => total + lesson.duration, 0);

export function banglaNumber(value: number | string) {
  return String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
}

export function lessonHref(id: string) {
  return { pathname: '/lesson/[id]', params: { id } } as const;
}

export const searchableLessons = lessons.map((lesson, index) => ({
  lesson,
  index,
  text: [
    lesson.title,
    lesson.subtitle,
    lesson.id,
    lesson.id.replace(/-/g, ' '),
    ...lesson.objectives,
    ...lesson.sections.flatMap((section) => [
      section.title,
      ...section.blocks.flatMap((block) => {
        if (block.kind === 'paragraph' || block.kind === 'callout') return [block.text];
        if (block.kind === 'list') return block.items;
        return [block.code];
      }),
    ]),
  ].join(' ').toLocaleLowerCase(),
}));
