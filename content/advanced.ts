import type { Lesson } from './types';

export const advancedLessons: Lesson[] = [
  {
    id: 'generics-fundamentals',
    title: 'Generic-এর মূল ধারণা',
    subtitle: 'টাইপের নিরাপত্তা বজায় রেখে একই ফাংশন বা ডেটা স্ট্রাকচার দিয়ে নানা ধরনের ডেটা নিয়ে কাজ করুন।',
    part: 4,
    duration: 25,
    level: 'মধ্যবর্তী',
    objectives: [
      'কেন `any`-এর বদলে Generic ব্যবহার করলে ইনপুট ও আউটপুটের টাইপের সম্পর্ক অটুট থাকে তা বোঝা।',
      'Type parameter (`<T>`) ও স্বয়ংক্রিয় type inference ব্যবহার করে পুনর্ব্যবহারযোগ্য ফাংশন লেখা।',
      'একাধিক টাইপ প্যারামিটার (`<TInput, TOutput>`) এবং সৎ return type (`T | undefined`) দিয়ে নিরাপদ হেল্পার তৈরি করা।',
    ],
    sections: [
      {
        id: 'generics-type-relationships',
        title: 'কেন আমাদের Generic দরকার?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনি একটি ছোট হেল্পার ফাংশন বানাতে চান, যা যেকোনো মান গ্রহণ করে লগ দেখানোর পর সেই মানটিই ফেরত দেবে। কখনো সেখানে বইয়ের নাম (`string`) পাঠাবেন, কখনো দাম (`number`), আবার কখনো পুরো লেখকের অবজেক্ট। প্রতিটি টাইপের জন্য আলাদা ফাংশন লেখা যেমন বিরক্তিকর, তেমনি ইনপুট ও আউটপুটে `any` লিখে দেওয়াও বিপজ্জনক। কারণ `any` ব্যবহার করলে ফাংশন থেকে মান ফেরত আসার পর টাইপস্ক্রিপ্ট ভুলে যায় আসলে কী পাঠানো হয়েছিল! তখন সংখ্যার ওপর ভুল করে `.toUpperCase()` চালালেও কোড এডিটর কোনো সতর্কবার্তা দেবে না।',
          },
          {
            kind: 'paragraph',
            text: 'এই সমস্যার চমৎকার সমাধান হলো Generic। সহজ কথায়, Generic-এর `<T>` হলো টাইপের জন্য একটি ফাঁকা জায়গা বা প্লেসহোল্ডার (type parameter)। ফাংশনটি যখন যেভাবে কল করা হবে, `T` তখন সেই টাইপের রূপ নেবে এবং ইনপুটের সঙ্গে আউটপুটের সম্পর্কটা শক্তভাবে ধরে রাখবে। মনে রাখবেন, `T` কিন্তু কোনো জাভাস্ক্রিপ্ট ভ্যারিয়েবল নয়—কোড রান হওয়ার সময় এর কোনো অস্তিত্ব থাকে না, এটি পুরোপুরি টাইপস্ক্রিপ্ট কম্পাইলারের বোঝার জন্য।',
          },
          {
            kind: 'callout',
            title: '`unknown` আর Generic-এর পার্থক্য কোথায়?',
            text: '`unknown` যেকোনো মান নিরাপদে গ্রহণ করতে পারে, কিন্তু সেই মান ফেরত পাওয়ার পর প্রতিবার `typeof` বা অন্য চেক দিয়ে টাইপ নিশ্চিত (narrow) করতে হয়। অন্যদিকে Generic ব্যবহার করলে আপনি যে টাইপের ডেটা পাঠিয়েছেন, ফলাফলেও সরাসরি সেই নির্দিষ্ট টাইপই ফেরত পান—বারবার নতুন করে টাইপ চেক করতে হয় না।',
          },
        ],
      },
      {
        id: 'generics-function-inference',
        title: 'একটি ফাংশন, প্রতিবার নিজস্ব টাইপ',
        blocks: [
          {
            kind: 'paragraph',
            text: 'নিচের `identity` ফাংশনটি দেখুন। এর কাজ খুবই সরল—যে মান পাবে, কোনো পরিবর্তন না করে সেটিই ফেরত দেবে। ফাংশনের নামের পর `<T>` লিখে আমরা টাইপ প্যারামিটার ঘোষণা করেছি, আর `value: T` এবং return type `: T` দিয়ে বলেছি: ইনপুট যে টাইপের হবে, আউটপুটও ঠিক সেই একই টাইপের হবে। প্রথম কলে আমরা `"TypeScript"` পাঠিয়েছি, আর টাইপস্ক্রিপ্ট নিজে থেকেই বুঝে নিয়েছে (inference) যে এখানে ফলাফল স্ট্রিং। সাধারণত এভাবে কম্পাইলারকে নিজে অনুমান করতে দেওয়াই সবচেয়ে পরিচ্ছন্ন নিয়ম।',
          },
          {
            kind: 'code',
            filename: 'identity.ts',
            language: 'typescript',
            caption: 'Generic ফাংশনে স্বয়ংক্রিয় টাইপ অনুমান (inference) এবং স্পষ্ট টাইপ আর্গুমেন্টের ব্যবহার।',
            code: `function identity<T>(value: T): T {
  return value;
}

// কম্পাইলার নিজেই বুঝে নেয় এখানে ফলাফল string
const title = identity("TypeScript");

// চাইলে কোণ বন্ধনীতে স্পষ্টভাবেও টাইপ বলে দেওয়া যায়
const pages = identity<number>(120);

console.log(title.toUpperCase(), pages.toFixed(0));

if (false) {
  // @ts-expect-error স্ট্রিং ফলাফলকে সংখ্যার ভ্যারিয়েবলে রাখা যাবে না
  const wrong: number = title;
  console.log(wrong);
}`,
          },
          {
            kind: 'paragraph',
            text: 'খেয়াল করুন, কোণ বন্ধনীর `<number>` হলো টাইপ আর্গুমেন্ট, আর সাধারণ বন্ধনীর `(120)` হলো আসল রানটাইম মান। `<number>` লেখার মানে কিন্তু এই নয় যে স্ট্রিং পাঠালে সেটি জাদুকরীভাবে সংখ্যায় রূপান্তরিত হয়ে যাবে! এছাড়া `identity` ফাংশনের ভেতরে আপনি হঠাৎ `value.toUpperCase()` লিখতে পারবেন না, কারণ ফাংশনের ভেতর থেকে `T` এখনো যেকোনো টাইপ হতে পারে—যিনি ফাংশনটি কল করবেন তিনি হয়তো সংখ্যা বা বুলিয়ান পাঠাবেন।',
          },
        ],
      },
      {
        id: 'generics-input-output-transform',
        title: 'ইনপুট থেকে ভিন্ন টাইপের আউটপুট তৈরি করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সব সময় ইনপুট আর আউটপুটের টাইপ এক থাকে না। ধরুন আপনার কাছে বইয়ের অবজেক্টের একটি তালিকা আছে, আর সেখান থেকে আপনি শুধু বইগুলোর নাম (`string[]`) বা শুধু দাম (`number[]`) বের করতে চান। এখানে ইনপুট তালিকা এক টাইপের (`TInput`), কিন্তু রূপান্তর করার ফাংশন (callback) যে মান ফেরত দিচ্ছে তা আরেক টাইপের (`TOutput`)। নিচের `mapValues` ফাংশনে এই দুটি টাইপ প্যারামিটার একসঙ্গে কাজ করায় কোড এডিটর নিজে থেকেই জানে `book` প্যারামিটারে কী কী প্রপার্টি আছে এবং চূড়ান্ত ফলাফলের টাইপ কী হবে।',
          },
          {
            kind: 'code',
            filename: 'map-values.ts',
            language: 'typescript',
            caption: 'দুটি টাইপ প্যারামিটার ব্যবহার করে অবজেক্টের তালিকা থেকে নির্দিষ্ট তথ্যের তালিকা তৈরি।',
            code: `function mapValues<TInput, TOutput>(
  items: readonly TInput[],
  transform: (item: TInput) => TOutput,
): TOutput[] {
  return items.map(transform);
}

const books = [
  { title: "টাইপস্ক্রিপ্ট গাইড", price: 420 },
  { title: "আধুনিক জাভাস্ক্রিপ্ট", price: 350 },
];

// এখানে titles হবে string[] এবং prices হবে number[]
const titles = mapValues(books, (book) => book.title);
const prices = mapValues(books, (book) => book.price);

console.log(titles.join(", "), prices.reduce((a, b) => a + b, 0));`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে ইনপুট হিসেবে `readonly TInput[]` নেওয়ার একটা বড় সুবিধা আছে: সাধারণ অ্যারেকে যেমন পাঠানো যাবে, তেমনি অপরিবর্তনীয় (`readonly`) অ্যারেও পাঠানো যাবে, আর ফাংশনটি নিজেও ভুল করে মূল তালিকা বদলে ফেলতে পারবে না। ছোট ফাংশনে `T` বা `U` নাম দিলেও চলে, তবে একটু বড় ফাংশনে `TInput`, `TOutput`-এর মতো অর্থবহ নাম দিলে কোড পড়া অনেক সহজ হয়।',
          },
        ],
      },
      {
        id: 'generics-reusable-containers',
        title: 'Generic অবজেক্ট এবং সৎ Return Type',
        blocks: [
          {
            kind: 'paragraph',
            text: 'শুধু ফাংশনই নয়, অবজেক্টের টাইপ বা ইন্টারফেসও Generic হতে পারে। যেমন একটি `Box<T>` বা API রেসপন্সের কাঠামো একই রেখে ভেতরের ডেটার টাইপ প্রয়োজনমতো বদলানো যায়। আরেকটি গুরুত্বপূর্ণ বিষয় হলো ফাংশনের ফলাফলের ব্যাপারে সৎ থাকা। ধরুন একটি ফাংশন তালিকার প্রথম উপাদানটি ফেরত দেয়। কিন্তু তালিকাটি যদি খালি (`[]`) হয়? তখন জাভাস্ক্রিপ্টে `items[0]` দেবে `undefined`। তাই ফাংশনের return type শুধু `T` না লিখে `T | undefined` লেখা উচিত, যাতে ব্যবহারকারী কোড আগে থেকেই নিরাপদ থাকে।',
          },
          {
            kind: 'list',
            items: [
              'Generic ফাংশন প্রতিবার কলের সময় নতুন টাইপ নিতে পারে, আর `Box<number>`-এর মতো Generic টাইপ ঘোষণার সময় নির্দিষ্ট টাইপে বাঁধা পড়ে।',
              'কোনো টাইপ প্যারামিটার যদি ফাংশন সিগনেচারে মাত্র একবার ব্যবহৃত হয় এবং অন্য কোনো ইনপুট বা আউটপুটের সঙ্গে সম্পর্ক না রাখে, তবে বুঝবেন সেখানে আসলে Generic-এর দরকার নেই।',
              'খালি অ্যারে বা অনুপস্থিত মানের সম্ভাবনা থাকলে `as T` দিয়ে জোর করে টাইপ না চাপিয়ে `T | undefined` ফেরত দিন।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'Generic কোড পুনর্ব্যবহার করার পাশাপাশি ইনপুট ও আউটপুটের টাইপের সম্পর্ক অক্ষুণ্ণ রাখে।',
      'অধিকাংশ ক্ষেত্রে আর্গুমেন্ট দেখেই টাইপস্ক্রিপ্ট নিজে টাইপ বুঝে নেয় (type inference); আলাদা করে `<T>` না লিখলেও চলে।',
      'তালিকায় উপাদান নাও থাকতে পারে—এমন বাস্তব অনিশ্চয়তা লুকিয়ে না রেখে return type-এ `T | undefined` ব্যবহার করুন।',
    ],
    exercise: {
      title: 'নিরাপদে তালিকার প্রথম উপাদান বের করুন',
      description: 'এমন একটি Generic ফাংশন `first` লিখুন যা যেকোনো সাধারণ বা `readonly` তালিকা থেকে প্রথম উপাদানটি ফেরত দেয়। তালিকা খালি হলে কী ফেরত আসবে তা টাইপে স্পষ্ট রাখুন এবং একটি সংখ্যার তালিকা দিয়ে ফলাফলটি নিরাপদে প্রিন্ট করুন।',
      starterCode: `// TODO: Generic ফাংশন first লিখুন যা প্রথম উপাদান বা undefined ফেরত দেবে
function first(items) {
  return items[0];
}

const amount = first([100, 200, 300]);
// TODO: amount পরীক্ষা করে .toFixed(2) প্রিন্ট করুন
`,
      solution: `function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const amount = first([100, 200, 300]);
if (amount !== undefined) {
  console.log(amount.toFixed(2));
}
console.log(first<string>([])); // undefined`,
      explanation: '`T` তালিকার উপাদানের টাইপ ধরে রাখে, কিন্তু তালিকা খালি থাকলে প্রথম উপাদান পাওয়া যাবে না। তাই return type হিসেবে `T | undefined` দেওয়া হয়েছে এবং `if (amount !== undefined)` দিয়ে নিশ্চিত হওয়ার পরই সংখ্যার `.toFixed(2)` মেথড কল করা হয়েছে।',
    },
    quiz: {
      question: '`function identity<T>(value: T): T` ফাংশন সিগনেচারের সবচেয়ে বড় সুবিধা কী?',
      options: [
        'এটি যেকোনো মানকে রানটাইমে স্বয়ংক্রিয়ভাবে স্ট্রিংয়ে রূপান্তর করে।',
        'এটি ইনপুট হিসেবে পাঠানো মানের টাইপ এবং ফেরত পাওয়া মানের টাইপের সম্পর্ক অটুট রাখে।',
        'এটি রানটাইমে প্রতিটি মানের JSON schema যাচাই করে।',
        'এটি কম্পাইলারের সব টাইপ চেকিং বন্ধ করে দেয়।',
      ],
      answer: 1,
      explanation: 'ইনপুট ও আউটপুট দুটোতেই একই `T` ব্যবহার করায় আপনি স্ট্রিং পাঠালে স্ট্রিং এবং সংখ্যা পাঠালে সংখ্যাই ফেরত পাবেন। `any` ব্যবহার করলে এই তথ্য হারিয়ে যেত।',
    },
    references: [
      { label: 'TypeScript Handbook: Generics', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
      { label: 'TypeScript Handbook: Generic Functions', url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#generic-functions' },
    ],
  },
  {
    id: 'generic-constraints',
    title: 'Generic Constraint ও সূক্ষ্ম Inference',
    subtitle: 'যেকোনো টাইপ নয়, আপনার ফাংশনের কাজের জন্য ন্যূনতম যে বৈশিষ্ট্যটুকু দরকার সেটি শর্ত হিসেবে বেঁধে দিন।',
    part: 4,
    duration: 28,
    level: 'মধ্যবর্তী',
    objectives: [
      '`extends` ব্যবহার করে Generic টাইপের ওপর ন্যূনতম কাঠামোগত শর্ত (constraint) আরোপ করা।',
      '`K extends keyof T` দিয়ে একটি টাইপ প্যারামিটারকে অন্যটির সঙ্গে সম্পর্কযুক্ত করা।',
      '`const` type parameter, default type এবং রানটাইম ভ্যালিডেশনের পার্থক্য পরিষ্কারভাবে বোঝা।',
    ],
    sections: [
      {
        id: 'constraints-required-capabilities',
        title: 'শর্ত দিন, কিন্তু আসল টাইপ হারাবেন না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনি এমন একটি ফাংশন লিখছেন যা কোনো মানের `.length` প্রিন্ট করে সেই মানটিই ফেরত দেবে। শুধু `<T>` লিখলে টাইপস্ক্রিপ্ট আপনাকে `value.length` লিখতে দেবে না, কারণ সব টাইপের (যেমন সাধারণ সংখ্যা `42`-এর) তো আর `length` প্রপার্টি থাকে না! এখানে আমাদের কম্পাইলারকে বলতে হবে: "যেকোনো টাইপ পাঠানো যাবে, শর্ত শুধু একটাই—তার ভেতরে সংখ্যার একটি `length` প্রপার্টি থাকতে হবে।"',
          },
          {
            kind: 'paragraph',
            text: 'এই শর্ত দেওয়ার উপায় হলো `T extends HasLength`। এখানে `extends` মানে শুধু ক্লাসের ইনহেরিট্যান্স নয়; এর মানে হলো `T` টাইপটিকে অন্তত `HasLength`-এর কাঠামো পূরণ করতে হবে। এতে স্ট্রিং, অ্যারে কিংবা `{ length: 12, title: "Generic" }`-এর মতো যেকোনো অবজেক্ট পাঠানো যাবে, আর ফাংশন থেকে ফেরত আসার পর অবজেক্টের বাড়তি প্রপার্টিগুলোও (`title`) অক্ষত থাকবে!',
          },
          {
            kind: 'code',
            filename: 'length-constraint.ts',
            language: 'typescript',
            caption: 'extends দিয়ে ন্যূনতম শর্ত বেঁধে দেওয়া এবং ইনপুটের সম্পূর্ণ টাইপ সংরক্ষণ করা।',
            code: `type HasLength = { readonly length: number };

function keepWithLength<T extends HasLength>(value: T): T {
  console.log("দৈর্ঘ্য:", value.length);
  return value;
}

// অবজেক্টে length ছাড়াও title আছে, এবং ফলাফলে দুটোই পাওয়া যাবে
const chapter = keepWithLength({ length: 12, title: "Generic অধ্যায়" });
console.log(chapter.title);

// স্ট্রিংয়েরও length প্রপার্টি আছে, তাই এটিও বৈধ
keepWithLength("বাংলা");

if (false) {
  // @ts-expect-error সংখ্যার কোনো length প্রপার্টি নেই
  keepWithLength(42);
}`,
          },
          {
            kind: 'paragraph',
            text: 'একটি সূক্ষ্ম পার্থক্য খেয়াল করুন: আমরা যদি ফাংশনটি Generic না বানিয়ে সরাসরি `function keepWithLength(value: HasLength): HasLength` লিখতাম, তাহলে ফলাফল থেকে `chapter.title` ব্যবহার করার সুযোগ হারিয়ে যেত। আবার ফাংশনের ভেতরে কিন্তু আপনি `.title` অ্যাক্সেস করতে পারবেন না, কারণ ফাংশনের ভেতর থেকে নিশ্চিতভাবে শুধু `.length` থাকার কথাই জানা আছে।',
          },
        ],
      },
      {
        id: 'constraints-dependent-parameters',
        title: 'এক প্যারামিটার দিয়ে অন্য প্যারামিটারকে নিয়ন্ত্রণ করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক সময় একটি অবজেক্ট এবং তার একটি প্রপার্টির নাম (`key`) ইনপুট নিয়ে মান বের করার হেল্পার ফাংশন লিখতে হয়। সেখানে যদি আপনি শুধু `key: string` লেখেন, তবে বানান ভুল করে অস্তিত্বহীন কোনো প্রপার্টির নাম পাঠালেও কম্পাইলার ধরতে পারবে না। এর বদলে আমরা দুটি টাইপ প্যারামিটার নেব: প্রথমটি অবজেক্টের টাইপ `T`, আর দ্বিতীয়টি `K extends keyof T`—যার মানে হলো `K` হতে পারবে কেবল `T` অবজেক্টের বৈধ প্রপার্টির নামগুলোর একটি!',
          },
          {
            kind: 'code',
            filename: 'get-property.ts',
            language: 'typescript',
            caption: 'K extends keyof T ব্যবহার করে নিরাপদে অবজেক্টের প্রপার্টি পড়া।',
            code: `function getProperty<T extends object, K extends keyof T>(
  object: T,
  key: K,
): T[K] {
  return object[key];
}

const reader = { name: "নাবিলা", age: 24 };

// কম্পাইলার জানে readerName হলো string এবং age হলো number
const readerName = getProperty(reader, "name");
const age = getProperty(reader, "age");
console.log(readerName.toUpperCase(), age.toFixed(0));

if (false) {
  // @ts-expect-error reader অবজেক্টে "email" নামের কোনো key নেই
  getProperty(reader, "email");
}`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে return type হিসেবে `T[K]` লেখার ফলে `"name"` পাঠালে ফলাফল হয় `string`, আর `"age"` পাঠালে ফলাফল হয় `number`। কোড এডিটরে দ্বিতীয় আর্গুমেন্ট লেখার সময় আপনি স্বয়ংক্রিয়ভাবে প্রপার্টির নামের সাজেশনও (autocomplete) পাবেন! তবে প্রপার্টির নামটি যদি আগে কোনো সাধারণ `string` ভ্যারিয়েবলে রাখা থাকে, তখন টাইপস্ক্রিপ্ট সেটিকে নির্দিষ্ট `"name"` বা `"age"` হিসেবে চিনতে পারে না—তাই সরাসরি লিটারেল বা সঠিক টাইপ ব্যবহার করাই নিরাপদ।',
          },
        ],
      },
      {
        id: 'constraints-inference-and-defaults',
        title: 'Type Inference, Widening এবং Default Type',
        blocks: [
          {
            kind: 'paragraph',
            text: 'টাইপস্ক্রিপ্ট যখন আর্গুমেন্ট দেখে টাইপ অনুমান করে, তখন পরিবর্তনযোগ্য ভ্যারিয়েবলের ক্ষেত্রে সাধারণত একটু প্রশস্ত (widened) টাইপ ধরে নেয়—যেমন `"draft"` না ধরে `string` ধরে। আবার খালি অ্যারে `[]` পাঠালে তার ভেতরে কী থাকবে তা বোঝার উপায় থাকে না, তাই তখন স্পষ্টভাবে টাইপ বলে দেওয়া ভালো। এছাড়া ফাংশন বা টাইপে চাইলে ডিফল্ট টাইপ প্যারামিটারও দেওয়া যায়, যেমন `type ApiResponse<T = unknown>`। কেউ টাইপ উল্লেখ না করলে তখন ডিফল্ট টাইপটি ব্যবহৃত হবে।',
          },
          {
            kind: 'list',
            items: [
              'আর্গুমেন্ট থেকেই যদি টাইপ সুন্দরভাবে বোঝা যায়, তবে অযথা প্রতিটি ফাংশন কলে `<...>` লিখে কোড ভারী করবেন না।',
              'মনে রাখবেন, ফাংশনের ভেতরে শর্ত পূরণ করে এমন একটি সাধারণ অবজেক্ট বানালেই সেটি `T` হয়ে যায় না, কারণ ব্যবহারকারীর পাঠানো আসল `T`-তে আরও অতিরিক্ত প্রপার্টি থাকতে পারে।',
              'ডিফল্ট টাইপ প্যারামিটার (`T = string`) সব সময় শর্ত (`extends`) মেনে চলতে হবে এবং আবশ্যিক প্যারামিটারগুলোর পরে বসবে।',
            ],
          },
        ],
      },
      {
        id: 'constraints-const-type-parameters',
        title: 'Const Type Parameter দিয়ে হুবহু লিটারেল টাইপ ধরে রাখা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সাধারণত কোনো ফাংশনে `["intro", "generics"]` পাঠালে টাইপস্ক্রিপ্ট সেটিকে সাধারণ `string[]` হিসেবে ধরে নেয়। আগে হুবহু টিউপল ও লিটারেল টাইপ ধরে রাখতে হলে প্রতিবার কলের সময় `as const` লিখতে হতো। TypeScript 5.0 থেকে টাইপ প্যারামিটারের শুরুতে `const` লিখে দিলে (যেমন `<const T extends readonly string[]>`) ব্যবহারকারীকে আর বারবার `as const` লিখতে হয় না—ফাংশন নিজেই কলের ভেতরে লেখা মানের একদম নির্দিষ্ট readonly tuple টাইপ ধরে রাখে!',
          },
          {
            kind: 'code',
            filename: 'const-type-parameters.ts',
            language: 'typescript',
            caption: 'const type parameter দিয়ে ফাংশন কলে সরাসরি পাঠানো তালিকার নির্দিষ্ট লিটারেল ও ক্রম সংরক্ষণ।',
            code: `function defineChapters<const T extends readonly string[]>(chapters: T): T {
  return chapters;
}

type MutableChapterList = {
  length: number;
  [index: number]: string;
  push(...chapters: string[]): number;
};

function mutableChapters<const T extends MutableChapterList>(chapters: T): T {
  return chapters;
}

// সরাসরি লিটারেল পাঠালে হুবহু readonly ["intro", "generics"] টাইপ পাওয়া যায়
const exact = defineChapters(["intro", "generics"]);
const fallback = mutableChapters(["intro", "generics"]);

// কিন্তু আগে থেকেই সাধারণ string[] হয়ে যাওয়া ভ্যারিয়েবল পাঠালে পুরোনো লিটারেল ফেরত আসে না
const prepared = ["intro", "generics"];
const widened = defineChapters(prepared);

const preserved = ["intro", "generics"] as const;
const reused = defineChapters(preserved);

const exactPair: readonly ["intro", "generics"] = exact;
const reusedPair: readonly ["intro", "generics"] = reused;
fallback.push("modules");
widened.push("modules");
console.log(exactPair, reusedPair, Object.isFrozen(exact)); // false

if (false) {
  // @ts-expect-error MutableChapterList শর্তের কারণে নির্দিষ্ট টিউপলটি আর ধরে রাখা যায়নি
  const lostPair: readonly ["intro", "generics"] = fallback;
  // @ts-expect-error আগে থেকেই string[] হয়ে যাওয়া ভ্যারিয়েবল থেকে লিটারেল উদ্ধার করা যায় না
  const latePair: readonly ["intro", "generics"] = widened;
  // @ts-expect-error ভ্যারিয়েবলের নামের ওপর পরে as const বসানো যায় না
  const tooLate = prepared as const;
  console.log(lostPair, latePair, tooLate);
}`,
          },
          {
            kind: 'paragraph',
            text: 'উদাহরণে দুটি গুরুত্বপূর্ণ শিক্ষা আছে। এক: `const T` সবচেয়ে ভালো কাজ করে যখন আপনার constraint-এ `readonly` থাকে (যেমন `readonly string[]`), কারণ `const` ইনফারেন্স ভেতরে ভেতরে একটি `readonly` টিউপল তৈরি করে। দুই: আপনি যদি আগে থেকেই `const prepared = ["intro", "generics"]` লিখে ফেলেন, তখন সেটি ওই লাইনেই সাধারণ `string[]` হয়ে গেছে; পরে সেটিকে `defineChapters(prepared)`-এ পাঠালেও হারানো লিটারেল তথ্য আর ফিরে আসবে না। আর হ্যাঁ, `const T` কেবল কম্পাইল-টাইমের টাইপ নির্ধারণ করে, রানটাইমে অবজেক্টকে `Object.freeze` করে না।',
          },
        ],
      },
      {
        id: 'constraints-no-runtime-coercion',
        title: 'Constraint কিন্তু রানটাইম ভ্যালিডেটর নয়',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একটি বিষয় সব সময় মনে রাখা জরুরি: `T extends { length: number }` লেখার মানে এই নয় যে রানটাইমে জাভাস্ক্রিপ্ট নিজে থেকে পরীক্ষা করে দেখবে ডেটায় সত্যিই `length` আছে কি না। কোড কম্পাইল হয়ে জাভাস্ক্রিপ্টে রূপান্তরিত হওয়ার সাথে সাথে সব Generic ও constraint মুছে যায়। তাই সার্ভারের API, ফর্ম ইনপুট বা `localStorage` থেকে আসা ডেটা কখনোই সরাসরি Generic ফাংশনে ঢুকিয়ে নিরাপদ মনে করবেন না—বাইরের ডেটা আগে রানটাইমে যাচাই করে নিন, তারপর টাইপ-নিরাপদ ফাংশনে পাঠান।',
          },
          {
            kind: 'callout',
            title: 'কম্পাইল-টাইম শর্ত বনাম ব্যবসায়িক নিয়ম',
            text: 'Constraint শুধু দেখে অবজেক্টে `length: number` আছে কি না। কিন্তু সেই `length`-এর মান `-10` নাকি `NaN`, সেটি টাইপের শর্ত জানে না। ব্যবসায়িক নিয়ম (যেমন দৈর্ঘ্য শূন্যের চেয়ে বড় হওয়া) সব সময় রানটাইমের `if` চেক বা ভ্যালিডেটর দিয়ে নিশ্চিত করতে হবে।',
          },
        ],
      },
    ],
    takeaways: [
      '`extends` দিয়ে ফাংশনের কাজের জন্য ন্যূনতম যা দরকার তা শর্ত হিসেবে বেঁধে দেওয়া যায়, অথচ ইনপুটের আসল টাইপও অক্ষত থাকে।',
      '`K extends keyof T` ব্যবহার করলে অবজেক্টের প্রপার্টির নাম ও তার মানের টাইপ স্বয়ংক্রিয়ভাবে নিরাপদ হয়ে যায়।',
      '`<const T ...>` ইনলাইন আর্গুমেন্টের নির্দিষ্ট লিটারেল টাইপ ধরে রাখে, তবে রানটাইমে ডেটা ফ্রিজ বা ভ্যালিডেট করে না।',
    ],
    exercise: {
      title: 'ID দিয়ে খুঁজে সম্পূর্ণ অবজেক্ট ফেরত দিন',
      description: 'এমন একটি Generic ফাংশন `findById` লিখুন যা অন্তত `id: string` প্রপার্টি আছে এমন যেকোনো অবজেক্টের তালিকা থেকে নির্দিষ্ট ID-র আইটেমটি খুঁজে বের করে। ফলাফলে যেন অবজেক্টের অন্যান্য প্রপার্টির টাইপও (`title`, `price` ইত্যাদি) অক্ষুণ্ণ থাকে এবং আইটেম না পাওয়ার সম্ভাবনাও (`undefined`) টাইপে থাকে।',
      starterCode: `// TODO: T-এর ওপর উপযুক্ত constraint দিয়ে findById ফাংশনটি সম্পন্ন করুন
function findById(items, id: string) {
  return items.find((item) => item.id === id);
}

const book = findById(
  [{ id: "book-1", title: "টাইপের সম্পর্ক", price: 390 }],
  "book-1",
);
`,
      solution: `function findById<T extends { readonly id: string }>(
  items: readonly T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id);
}

const book = findById(
  [{ id: "book-1", title: "টাইপের সম্পর্ক", price: 390 }],
  "book-1",
);
if (book !== undefined) {
  console.log(book.title, book.price.toFixed(2));
}`,
      explanation: 'খোঁজার জন্য ফাংশনটির শুধু `item.id` প্রপার্টি জানলেই চলে, তাই constraint দেওয়া হয়েছে `T extends { readonly id: string }`। কিন্তু রিটার্ন টাইপ `T | undefined` হওয়ায় বইটি পাওয়া গেলে তার `title` এবং `price` প্রপার্টিও সম্পূর্ণ টাইপ-নিরাপত্তাসহ ব্যবহার করা যাচ্ছে।',
    },
    quiz: {
      question: '`T extends { length: number }` শর্তটি আমাদের কী নিশ্চয়তা দেয়?',
      options: [
        'যেকোনো ইনপুট রানটাইমে স্বয়ংক্রিয়ভাবে অ্যারেতে রূপান্তরিত হবে।',
        'সার্ভার থেকে আসা প্রতিটি JSON রেসপন্স রানটাইমে যাচাই হবে।',
        'কম্পাইল-টাইমে কেবল সেই সব টাইপই গ্রহণ করা হবে যাদের অন্তত সংখ্যার একটি `length` প্রপার্টি আছে।',
        '`length`-এর মান সব সময় শূন্যের চেয়ে বড় ধনাত্মক সংখ্যা হবে।',
      ],
      answer: 2,
      explanation: 'এটি একটি কম্পাইল-টাইম কাঠামোগত শর্ত। কোন টাইপে সংখ্যার `length` প্রপার্টি আছে তা কম্পাইলার পরীক্ষা করে, কিন্তু রানটাইম ডেটা রূপান্তর বা মান ধনাত্মক কি না তা পরীক্ষা করে না।',
    },
    references: [
      { label: 'TypeScript Handbook: Generic Constraints', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints' },
      { label: 'TypeScript Handbook: Type Inference', url: 'https://www.typescriptlang.org/docs/handbook/type-inference.html' },
      { label: 'TypeScript 5.0: Const Type Parameters', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#const-type-parameters' },
    ],
  },
  {
    id: 'keyof-typeof',
    title: 'keyof, typeof ও Indexed Access Type',
    subtitle: 'একই তথ্য বারবার না লিখে একটি নির্ভরযোগ্য উৎস থেকেই প্রপার্টির নাম ও মানের টাইপ বের করে নিন।',
    part: 4,
    duration: 28,
    level: 'মধ্যবর্তী',
    objectives: [
      '`keyof` অপারেটর দিয়ে কোনো অবজেক্ট টাইপের সব বৈধ প্রপার্টির নামের (`key`-এর) union তৈরি করা।',
      'টাইপের জায়গায় `typeof` ব্যবহার করে রানটাইম ভ্যারিয়েবল বা কনফিগারেশন অবজেক্ট থেকে টাইপ বের করা।',
      'Indexed access (`T[K]` ও `T[number]`) দিয়ে ভেতরের প্রপার্টি ও অ্যারের উপাদানের টাইপ নির্ণয় করা।',
    ],
    sections: [
      {
        id: 'operators-keyof-key-space',
        title: '`keyof` দিয়ে প্রপার্টির নামগুলোর Union তৈরি করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার বই পড়ার অ্যাপে ব্যবহারকারীর সেটিংসের জন্য `ReaderSettings` নামের একটি টাইপ আছে, যার ভেতরে আছে `fontSize`, `theme` এবং `lineHeight`। এখন আপনি এমন একটি ফাংশন লিখতে চান যা সেটিংসের যেকোনো একটি প্রপার্টির নাম গ্রহণ করবে। আপনি যদি হাতে লিখে `type SettingKey = "fontSize" | "theme" | "lineHeight"` বানান, তবে কাল যখন সেটিংসে নতুন কোনো অপশন যোগ করবেন, তখন দুই জায়গায় কোড আপডেট করার কথা মনে রাখতে হবে।',
          },
          {
            kind: 'paragraph',
            text: 'এই ডুপ্লিকেশন এড়াতেই কাজে আসে `keyof` অপারেটর। `keyof ReaderSettings` লিখলে টাইপস্ক্রিপ্ট নিজে থেকেই ওই অবজেক্ট টাইপের সব প্রপার্টির নাম নিয়ে `"fontSize" | "theme" | "lineHeight"` ইউনিয়নটি তৈরি করে দেয়। ফলে মূল টাইপে নতুন প্রপার্টি যোগ বা বাদ দিলে `SettingKey` স্বয়ংক্রিয়ভাবেই আপডেট হয়ে যায়!',
          },
          {
            kind: 'code',
            filename: 'setting-keys.ts',
            language: 'typescript',
            caption: 'keyof ব্যবহার করে অবজেক্ট টাইপ থেকে বৈধ প্রপার্টির নামের ইউনিয়ন তৈরি।',
            code: `type ReaderSettings = {
  fontSize: number;
  theme: "light" | "dark";
  lineHeight: number;
};

// স্বয়ংক্রিয়ভাবে হবে: "fontSize" | "theme" | "lineHeight"
type SettingKey = keyof ReaderSettings;

const selected: SettingKey = "fontSize";

function describeKey(key: SettingKey): string {
  return "নির্বাচিত সেটিং: " + key;
}
console.log(describeKey(selected));

if (false) {
  // @ts-expect-error বানান ভুল বা অস্তিত্বহীন প্রপার্টির নাম গ্রহণ করা হবে না
  describeKey("fontColour");
}`,
          },
          {
            kind: 'paragraph',
            text: 'একটি বিষয় খেয়াল রাখবেন: `SettingKey` কেবল কম্পাইল-টাইমের একটি টাইপ, এটি রানটাইমের কোনো অ্যারে নয় যে আপনি এর ওপর `.map()` বা `for...of` লুপ চালাবেন। আরেকটি ছোট তথ্য: কোনো টাইপে যদি `[key: string]: unknown` ধরনের ইনডেক্স সিগনেচার থাকে, তবে তার `keyof` হয় `string | number`, কারণ জাভাস্ক্রিপ্ট অবজেক্টে `obj[0]` এবং `obj["0"]` একইভাবে কাজ করে।',
          },
        ],
      },
      {
        id: 'operators-typeof-value-bridge',
        title: '`typeof` দিয়ে বাস্তব মান থেকে টাইপ বের করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'জাভাস্ক্রিপ্টে আমরা অনেক দিন ধরেই রানটাইমে `typeof x` ব্যবহার করে আসছি, যা `"string"` বা `"object"`-এর মতো স্ট্রিং ফেরত দেয়। কিন্তু টাইপস্ক্রিপ্টে যখন আপনি কোনো টাইপ লেখার জায়গায় (type context-এ) `typeof` ব্যবহার করেন, তখন এটি আরও শক্তিশালী কাজ করে—ওই ভ্যারিয়েবল বা অবজেক্টের সম্পূর্ণ টাইপটি বের করে আনে! বিশেষ করে কনফিগারেশন বা স্ট্যাটাস লেবেলের অবজেক্টের শেষে `as const` জুড়ে দিয়ে `typeof` ও `keyof` একসঙ্গে ব্যবহার করলে একই অবজেক্ট থেকে সব প্রয়োজনীয় টাইপ পেয়ে যাবেন।',
          },
          {
            kind: 'code',
            filename: 'status-labels.ts',
            language: 'typescript',
            caption: 'as const এবং typeof মিলিয়ে একটি অবজেক্ট থেকেই key ও value-র টাইপ তৈরি।',
            code: `const statusLabels = {
  draft: "খসড়া",
  published: "প্রকাশিত",
} as const;

// অবজেক্টের key-গুলোর টাইপ: "draft" | "published"
type Status = keyof typeof statusLabels;

// অবজেক্টের মানগুলোর টাইপ: "খসড়া" | "প্রকাশিত"
type StatusLabel = (typeof statusLabels)[Status];

function labelFor(status: Status): StatusLabel {
  return statusLabels[status];
}

console.log(labelFor("published"));
console.log(typeof statusLabels); // রানটাইমে এটি শুধুই "object" প্রিন্ট করবে`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, `statusLabels` অবজেক্টটি আমরা একবারই লিখেছি। পরে সেখানে `archived: "আর্কাইভ"` যোগ করলে `Status` এবং `StatusLabel` দুটো টাইপই নিজে থেকে আপডেট হয়ে যাবে। মনে রাখবেন, টাইপের জায়গায় `typeof` কেবল ভ্যারিয়েবল বা প্রপার্টির নামের ওপর কাজ করে, সরাসরি ফাংশন কলের ওপর (`typeof fn()`) নয়। কোনো ফাংশনের ফলাফলের টাইপ লাগলে `ReturnType<typeof fn>` ব্যবহার করতে হয়।',
          },
        ],
      },
      {
        id: 'operators-indexed-value-types',
        title: 'Indexed Access দিয়ে প্রপার্টি ও অ্যারের উপাদানের টাইপ বের করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'জাভাস্ক্রিপ্টে যেমন `book["price"]` লিখে অবজেক্টের মান পড়া হয়, টাইপস্ক্রিপ্টে তেমনি `Book["price"]` লিখে ওই প্রপার্টির টাইপ বের করা যায়! একে বলে Indexed Access Type। এখানে আপনি একসঙ্গে একাধিক প্রপার্টির ইউনিয়নও দিতে পারেন, যেমন `Book["title" | "price"]` দিলে পাবেন `string | number`। এমনকি কোনো অ্যারে টাইপের পরে `[number]` বসালে ওই অ্যারের ভেতরের একটি উপাদানের টাইপ বের হয়ে আসে।',
          },
          {
            kind: 'code',
            filename: 'indexed-book.ts',
            language: 'typescript',
            caption: 'Indexed access ব্যবহার করে অবজেক্টের প্রপার্টি এবং অ্যারের উপাদানের টাইপ আহরণ।',
            code: `type Book = { id: string; title: string; price: number };

// নির্দিষ্ট প্রপার্টির টাইপ বের করা
type Price = Book["price"]; // number
type SummaryValue = Book["title" | "price"]; // string | number

const books: readonly Book[] = [
  { id: "b-1", title: "বাংলায় TypeScript", price: 450 },
];

// অ্যারের যেকোনো সংখ্যার ইনডেক্সে থাকা উপাদানের টাইপ (অর্থাৎ Book)
type BookItem = (typeof books)[number];

const price: Price = 450;
const summary: SummaryValue = "একটি বই";
const first: BookItem | undefined = books[0];
if (first !== undefined) {
  console.log(first.title, price, summary);
}`,
          },
          {
            kind: 'paragraph',
            text: 'বড় প্রজেক্টে যখন কোনো নেস্টেড প্রপার্টির টাইপ আলাদা ফাংশনে দরকার হয়, তখন নতুন করে টাইপ কপি-পেস্ট না করে এভাবে মূল টাইপ থেকে বের করে নেওয়া খুবই ভালো অভ্যাস। তবে মনে রাখবেন, `(typeof books)[number]` আপনাকে উপাদানের টাইপ (`Book`) জানায়, কিন্তু রানটাইমে `books[0]` পড়ার সময় অ্যারেটি খালি কি না (`undefined`) তা এখনও আপনাকেই খেয়াল রাখতে হবে।',
          },
        ],
      },
      {
        id: 'operators-runtime-key-boundary',
        title: '`Object.keys()` কেন `keyof T` ফেরত দেয় না?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'টাইপস্ক্রিপ্টে কাজ করতে গিয়ে অনেকেই অবাক হন: কেন `Object.keys(book)`-এর রিটার্ন টাইপ `(keyof Book)[]` না হয়ে সাধারণ `string[]` হয়? কারণটা হলো টাইপস্ক্রিপ্টের Structural Typing। একটি ভ্যারিয়েবলের টাইপ `Book` হওয়ার মানে হলো তার ভেতরে অন্তত `id`, `title` ও `price` আছে; কিন্তু রানটাইমে সেই অবজেক্টে অতিরিক্ত আরও প্রপার্টি থাকতেই পারে! তাই `Object.keys()` নিরাপত্তার খাতিরে `string[]` ফেরত দেয়।',
          },
          {
            kind: 'callout',
            title: 'অপশনাল প্রপার্টি ও রানটাইম উপস্থিতি',
            text: 'কোনো প্রপার্টি যদি অপশনাল হয় (যেমন `subtitle?: string`), তবে তার নাম `keyof Book`-এর ভেতরে থাকলেও `Book["subtitle"]`-এর টাইপ হবে `string | undefined`। তাই কোনো প্রপার্টির নাম `keyof`-এ থাকলেই যে রানটাইমে তার মান সব সময় মজুত থাকবে, এমনটি ধরে নেওয়া যাবে না।',
          },
        ],
      },
    ],
    takeaways: [
      '`keyof T` দিয়ে অবজেক্ট টাইপের সব প্রপার্টির নাম এবং `T[K]` দিয়ে সেই প্রপার্টির মানের টাইপ পাওয়া যায়।',
      '`as const` ও `typeof` একসঙ্গে ব্যবহার করলে একটি রানটাইম কনফিগারেশন অবজেক্ট থেকেই নির্ভুল লিটারেল টাইপ তৈরি করা যায়।',
      'Structural typing-এর কারণে রানটাইমের অবজেক্টে অতিরিক্ত প্রপার্টি থাকতে পারে, তাই `Object.keys()` সাধারণ `string[]` ফেরত দেয়।',
    ],
    exercise: {
      title: 'তালিকা থেকে নির্দিষ্ট প্রপার্টির মানগুলো তুলে আনুন (`pluck`)',
      description: 'এমন একটি Generic ফাংশন `pluck` লিখুন যা অবজেক্টের একটি তালিকা এবং তার একটি বৈধ প্রপার্টির নাম (`key`) ইনপুট নেবে, আর প্রতিটি অবজেক্ট থেকে সেই প্রপার্টির মানগুলো নিয়ে একটি নতুন অ্যারে ফেরত দেবে। বইয়ের তালিকা থেকে `"title"` এবং `"price"` তুলে এনে দেখান যে ফলাফলের টাইপ স্বয়ংক্রিয়ভাবে আলাদা হচ্ছে।',
      starterCode: `// TODO: T এবং K extends keyof T ব্যবহার করে pluck ফাংশনটির টাইপ সম্পন্ন করুন
function pluck(items, key) {
  return items.map((item) => item[key]);
}

const books = [
  { title: "Generic", price: 320 },
  { title: "Modules", price: 400 },
];
`,
      solution: `function pluck<T, K extends keyof T>(
  items: readonly T[],
  key: K,
): T[K][] {
  return items.map((item) => item[key]);
}

const books = [
  { title: "Generic", price: 320 },
  { title: "Modules", price: 400 },
];
const names = pluck(books, "title");
const prices = pluck(books, "price");
console.log(names.join(", "), prices.map((price) => price.toFixed(2)));`,
      explanation: 'এখানে `K extends keyof T` নিশ্চিত করেছে যে শুধু বইয়ের অবজেক্টে থাকা প্রপার্টির নামই দেওয়া যাবে। আর রিটার্ন টাইপ `T[K][]` হওয়ায় `"title"` দিলে ফলাফল হয় `string[]` এবং `"price"` দিলে ফলাফল হয় `number[]`।',
    },
    quiz: {
      question: '`type Book = { title: string; price: number }` হলে `Book[keyof Book]`-এর ফলাফল কী হবে?',
      options: ['`string | number`', '`"title" | "price"`', '`Book[]`', '`string & number`'],
      answer: 0,
      explanation: 'প্রথমে `keyof Book` থেকে পাওয়া যায় `"title" | "price"`। এরপর `Book["title" | "price"]` ইনডেক্সড অ্যাক্সেস করলে ওই দুই প্রপার্টির মানের টাইপের ইউনিয়ন অর্থাৎ `string | number` পাওয়া যায়।',
    },
    references: [
      { label: 'TypeScript Handbook: Keyof Type Operator', url: 'https://www.typescriptlang.org/docs/handbook/2/keyof-types.html' },
      { label: 'TypeScript Handbook: Typeof Type Operator', url: 'https://www.typescriptlang.org/docs/handbook/2/typeof-types.html' },
      { label: 'TypeScript Handbook: Indexed Access Types', url: 'https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html' },
    ],
  },
  {
    id: 'mapped-utility-types',
    title: 'Mapped Type ও Built-in Utility Types',
    subtitle: 'একই অবজেক্টের টাইপ বারবার না লিখে প্রয়োজন অনুযায়ী ফর্ম, আপডেট বা শুধু-পড়ার টাইপ তৈরি করুন।',
    part: 4,
    duration: 32,
    level: 'মধ্যবর্তী',
    objectives: [
      'Mapped type (`[K in keyof T]`) কীভাবে একটি টাইপের সব প্রপার্টি ঘুরে নতুন টাইপ তৈরি করে তা বোঝা।',
      '`Pick`, `Omit`, `Partial`, `Required`, `Readonly` ও `Record`-এর সঠিক ব্যবহার আয়ত্ত করা।',
      'Shallow utility টাইপের সীমাবদ্ধতা এবং টাইপ থেকে প্রপার্টি বাদ দেওয়া বনাম রানটাইম ডেটা মোছার পার্থক্য বোঝা।',
    ],
    sections: [
      {
        id: 'mapped-property-transformations',
        title: 'Mapped Type: প্রপার্টিগুলোর ওপর টাইপ-স্তরের লুপ',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার অ্যাপে `FeatureConfig` নামের একটি টাইপ আছে যেখানে বিভিন্ন ফিচারের বিস্তারিত সেটিংস থাকে। এখন আপনি আরেকটি টাইপ চান যেখানে ওই একই ফিচারগুলোর নাম থাকবে, কিন্তু প্রতিটির মান হবে শুধু `boolean` ফ্ল্যাগ (ফিচারটি চালু নাকি বন্ধ)। সব প্রপার্টির নাম আবার হাতে না লিখে আমরা Mapped Type ব্যবহার করতে পারি।',
          },
          {
            kind: 'paragraph',
            text: '`[K in keyof T]` দেখতে অনেকটা জাভাস্ক্রিপ্টের `for...in` লুপের মতো। এটি `T` টাইপের প্রতিটি প্রপার্টির নাম (`K`) একে একে নেয় এবং নতুন টাইপটি তৈরি করে। চাইলে প্রপার্টির আগে `readonly` বা শেষে `?` যোগ করা যায়, আবার `-readonly` বা `-?` দিয়ে আগে থেকে থাকা মডিফায়ার সরিয়েও ফেলা যায়!',
          },
          {
            kind: 'code',
            filename: 'feature-flags.ts',
            language: 'typescript',
            caption: 'Mapped type দিয়ে বুলিয়ান ফ্ল্যাগ তৈরি এবং -readonly দিয়ে পরিবর্তনযোগ্য টাইপ বানানো।',
            code: `type FeatureConfig = {
  search: { minLength: number };
  bookmarks: { limit: number };
};

// প্রতিটি প্রপার্টির নাম ঠিক রেখে মানের টাইপ boolean করে দেওয়া হলো
type Flags<T> = { [K in keyof T]: boolean };

// readonly মডিফায়ার সরিয়ে প্রপার্টিগুলোকে পরিবর্তনযোগ্য করা হলো
type Writable<T> = { -readonly [K in keyof T]: T[K] };

const flags: Flags<FeatureConfig> = {
  search: true,
  bookmarks: false,
};

const settings: Writable<Readonly<{ fontSize: number }>> = {
  fontSize: 18,
};
settings.fontSize = 20;
console.log(flags.search, settings.fontSize);`,
          },
          {
            kind: 'paragraph',
            text: 'খেয়াল রাখবেন, Mapped Type কেবল কম্পাইল-টাইমে নতুন টাইপের কাঠামো তৈরি করে; এটি রানটাইমে নিজে থেকে কোনো অবজেক্ট রূপান্তর করে না। ভবিষ্যতে `FeatureConfig`-এ নতুন কোনো ফিচার যোগ হলে `Flags<FeatureConfig>` স্বয়ংক্রিয়ভাবেই সেই নতুন প্রপার্টির বুলিয়ান মান দাবি করবে।',
          },
        ],
      },
      {
        id: 'mapped-built-in-utilities',
        title: 'প্রতিদিনের কাজে ব্যবহৃত Built-in Utility Types',
        blocks: [
          {
            kind: 'paragraph',
            text: 'টাইপস্ক্রিপ্টে আমাদের প্রতিদিনের কাজের জন্য বেশ কিছু রেডিমেড Mapped Type দেওয়াই থাকে, যেগুলোকে বলা হয় Utility Types। যেমন: `Pick<T, K>` একটি টাইপ থেকে শুধু নির্দিষ্ট কয়েকটি প্রপার্টি বেছে নেয়; `Omit<T, K>` নির্দিষ্ট প্রপার্টি বাদ দিয়ে বাকিগুলো রাখে; `Partial<T>` সব প্রপার্টিকে অপশনাল করে দেয়; আর `Record<K, V>` নির্দিষ্ট কিছু `key`-এর জন্য একই ধরনের মানের অবজেক্ট টাইপ তৈরি করে।',
          },
          {
            kind: 'paragraph',
            text: 'একটি বাস্তব উদাহরণ দেখা যাক। ধরুন ব্যবহারকারী বইয়ের তথ্য এডিট করছেন। আপনি নিশ্চয়ই চান না তিনি বইয়ের `id` বদলে ফেলুন! তাই আপডেট ফাংশনে সরাসরি `Partial<Book>` না নিয়ে `Partial<Pick<Book, "title" | "price">>` নেওয়া অনেক বেশি নিরাপদ। এতে শুধু নাম ও দামই অপশনাল হিসেবে পাঠানো যাবে।',
          },
          {
            kind: 'code',
            filename: 'book-patch.ts',
            language: 'typescript',
            caption: 'Pick, Partial এবং Record ব্যবহার করে বই আপডেট ও স্ট্যাটাস লেবেলের টাইপ তৈরি।',
            code: `type Book = {
  readonly id: string;
  title: string;
  price: number;
};

// শুধু title এবং price আপডেট করা যাবে, দুটোই অপশনাল
type BookPatch = Partial<Pick<Book, "title" | "price">>;
type BookSummary = Pick<Book, "id" | "title">;

function updateBook(book: Book, patch: BookPatch): Book {
  return {
    ...book,
    title: patch.title ?? book.title,
    price: patch.price ?? book.price,
  };
}

const updated = updateBook(
  { id: "b-1", title: "প্রথম সংস্করণ", price: 300 },
  { title: "দ্বিতীয় সংস্করণ" },
);

const summary: BookSummary = { id: updated.id, title: updated.title };
const labels: Record<"draft" | "published", string> = {
  draft: "খসড়া",
  published: "প্রকাশিত",
};
console.log(summary, labels.published);`,
          },
          {
            kind: 'paragraph',
            text: 'নিজে নতুন কোনো কাস্টম Mapped Type বানানোর আগে দেখুন এই স্ট্যান্ডার্ড ইউটিলিটিগুলো দিয়ে কাজ হয় কি না। কারণ `Pick`, `Omit`, `Partial` দেখলে যেকোনো টাইপস্ক্রিপ্ট ডেভেলপার এক পলকেই আপনার কোডের উদ্দেশ্য বুঝে ফেলবেন।',
          },
        ],
      },
      {
        id: 'mapped-shallow-partial-readonly',
        title: 'সতর্কতা: `Partial` এবং `Readonly` কিন্তু কেবল উপরের স্তরে কাজ করে!',
        blocks: [
          {
            kind: 'paragraph',
            text: '`Partial<T>` এবং `Readonly<T>` ব্যবহারের সময় একটি সাধারণ ভুল ধারণা তৈরি হয় যে এগুলো বুঝি অবজেক্টের ভেতরের সব নেস্টেড অবজেক্টকেও অপশনাল বা অপরিবর্তনীয় করে দেয়। আসলে তা নয়—এগুলো কাজ করে কেবল প্রথম বা উপরের স্তরে (shallow)। নিচের `Profile` টাইপে `address` একটি নেস্টেড অবজেক্ট। `Readonly<Profile>` করলে আপনি `view.name` বদলাতে পারবেন না ঠিকই, কিন্তু `view.address.city` বদলে ফেললে কম্পাইলার বাধা দেবে না!',
          },
          {
            kind: 'code',
            filename: 'shallow-utilities.ts',
            language: 'typescript',
            caption: 'Readonly এবং Partial-এর shallow (এক-স্তরের) আচরণ।',
            code: `type Profile = {
  name: string;
  address: { city: string; postalCode: string };
};

const original: Profile = {
  name: "রাফি",
  address: { city: "ঢাকা", postalCode: "1207" },
};

const view: Readonly<Profile> = original;
// উপরের স্তরের view.name বদলানো যাবে না, কিন্তু ভেতরের city বদলানো যাচ্ছে!
view.address.city = "চট্টগ্রাম";
console.log(original.address.city);

// address পুরোপুরি বাদ দেওয়া যাবে, কিন্তু দিলে ভেতরের সব প্রপার্টিই দিতে হবে
const patch: Partial<Profile> = {
  address: { city: "সিলেট", postalCode: "3100" },
};
console.log(patch);

if (false) {
  // @ts-expect-error Partial ভেতরের postalCode-কে স্বয়ংক্রিয়ভাবে অপশনাল করে না
  const incomplete: Partial<Profile> = { address: { city: "সিলেট" } };
  console.log(incomplete);
}`,
          },
          {
            kind: 'paragraph',
            text: 'একইভাবে `Partial<Profile>` মানে হলো আপনি চাইলে পুরো `address` প্রপার্টিটাই না দিতে পারেন; কিন্তু যদি `address` দেন, তবে তার ভেতরের `city` এবং `postalCode` দুটোই দিতে হবে। ভেতরের প্রপার্টিগুলোকেও অপশনাল বা `readonly` করতে চাইলে আলাদাভাবে নেস্টেড টাইপ ডিজাইন করতে হবে।',
          },
        ],
      },
      {
        id: 'mapped-contracts-not-data-removal',
        title: '`Omit` শুধু টাইপ থেকে নাম বাদ দেয়, রানটাইম ডেটা মোছে না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এটি নিরাপত্তার দিক থেকে অত্যন্ত গুরুত্বপূর্ণ একটি বিষয়। ধরুন আপনার `User` অবজেক্টে `passwordHash` নামের একটি গোপন প্রপার্টি আছে। আপনি `type PublicUser = Omit<User, "passwordHash">` লিখলেন এবং একটি পূর্ণ `User` অবজেক্টকে সরাসরি `PublicUser` হিসেবে রিটার্ন করে দিলেন। টাইপস্ক্রিপ্ট কোনো এরর দেবে না, কিন্তু রানটাইমে ওই জাভাস্ক্রিপ্ট অবজেক্টের ভেতরে `passwordHash` ঠিকই থেকে যাবে! সেই অবজেক্টটি `JSON.stringify` করে API রেসপন্সে পাঠালে পাসওয়ার্ড হ্যাশ ফাঁস হয়ে যাবে।',
          },
          {
            kind: 'callout',
            title: 'গোপন তথ্য বাদ দিতে নতুন অবজেক্ট তৈরি করুন',
            text: '`Omit` কেবল কোড এডিটর ও কম্পাইলারের চোখে প্রপার্টিটি আড়াল করে, রানটাইম মেমরি থেকে মুছে ফেলে না। তাই সংবেদনশীল তথ্য বাদ দেওয়ার সময় অবশ্যই শুধু অনুমোদিত প্রপার্টিগুলো বেছে নিয়ে নতুন অবজেক্ট (`{ id: user.id, name: user.name }`) তৈরি করুন।',
          },
        ],
      },
    ],
    takeaways: [
      'Mapped type (`[K in keyof T]`) দিয়ে একটি টাইপের সব প্রপার্টি থেকে নতুন কাঠামোর টাইপ তৈরি করা যায়।',
      '`Pick`, `Omit`, `Partial`, `Required`, `Readonly` ও `Record` ব্যবহার করলে কোড সংক্ষিপ্ত ও সহজবোধ্য হয়।',
      '`Partial` ও `Readonly` কেবল উপরের স্তরে কাজ করে, আর `Omit` রানটাইম অবজেক্ট থেকে কোনো প্রপার্টি মুছে দেয় না।',
    ],
    exercise: {
      title: 'নিরাপদ Public User ও প্রোফাইল আপডেট',
      description: 'একটি `User` টাইপ থেকে `passwordHash` বাদ দিয়ে `PublicUser` টাইপ তৈরি করুন এবং শুধু `name` ও `email` আপডেটের জন্য `UserPatch` টাইপ বানান। এরপর `publishUser` ফাংশনে রানটাইম অবজেক্ট থেকেও যেন `passwordHash` বাদ পড়ে তা নিশ্চিত করুন।',
      starterCode: `type User = {
  readonly id: string;
  name: string;
  email: string;
  passwordHash: string;
};

// TODO: Omit এবং Partial/Pick দিয়ে PublicUser ও UserPatch তৈরি করুন
// TODO: publishUser ফাংশনটি লিখুন যাতে রানটাইমেও passwordHash না থাকে
`,
      solution: `type User = {
  readonly id: string;
  name: string;
  email: string;
  passwordHash: string;
};
type PublicUser = Omit<User, "passwordHash">;
type UserPatch = Partial<Pick<User, "name" | "email">>;

function publishUser(user: User): PublicUser {
  return { id: user.id, name: user.name, email: user.email };
}

const patch: UserPatch = { name: "মেহজাবিন" };
const publicUser = publishUser({
  id: "u-1",
  name: patch.name ?? "পাঠক",
  email: "reader@example.com",
  passwordHash: "private-hash",
});
console.log(publicUser);`,
      explanation: '`Omit<User, "passwordHash">` দিয়ে পাবলিক টাইপ তৈরি করা হয়েছে, আর `publishUser` ফাংশনে `{ ...user }` না লিখে স্পষ্টভাবে শুধু `id`, `name` ও `email` নিয়ে নতুন অবজেক্ট রিটার্ন করা হয়েছে—যাতে রানটাইমেও গোপন হ্যাশটি আর না থাকে।',
    },
    quiz: {
      question: '`Partial<{ address: { city: string; code: string } }>` টাইপটি সম্পর্কে কোন তথ্যটি সঠিক?',
      options: [
        '`address.city` এবং `address.code` দুটোই স্বয়ংক্রিয়ভাবে অপশনাল হয়ে যায়।',
        '`address` প্রপার্টিটি পুরোপুরি বাদ দেওয়া যায়, কিন্তু দিলে তার ভেতরের `city` ও `code` দুটোই দিতে হবে।',
        'ভেতরের সব নেস্টেড অবজেক্ট রানটাইমে ফ্রিজ হয়ে যায়।',
        '`address` প্রপার্টি দেওয়া সম্পূর্ণ নিষিদ্ধ হয়ে যায়।',
      ],
      answer: 1,
      explanation: '`Partial` কেবল প্রথম স্তরের প্রপার্টিকে (`address`) অপশনাল করে। নেস্টেড অবজেক্টের ভেতরের আবশ্যিক প্রপার্টিগুলো আগের মতোই আবশ্যিক থেকে যায়।',
    },
    references: [
      { label: 'TypeScript Handbook: Mapped Types', url: 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html' },
      { label: 'TypeScript Reference: Utility Types', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html' },
      { label: 'TypeScript Handbook: Readonly Properties', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties' },
    ],
  },
  {
    id: 'conditional-infer',
    title: 'Conditional Type ও infer',
    subtitle: 'টাইপের গঠন পরীক্ষা করে সিদ্ধান্ত নিন এবং জটিল টাইপের ভেতর থেকে প্রয়োজনীয় অংশটুকু বের করে আনুন।',
    part: 4,
    duration: 35,
    level: 'অ্যাডভান্সড',
    objectives: [
      '`T extends U ? X : Y` ব্যবহার করে টাইপের গঠনের ওপর ভিত্তি করে ফলাফল নির্ধারণ করা।',
      'Union টাইপের ওপর Distributive Conditional কীভাবে কাজ করে এবং `[T] extends [U]` দিয়ে তা কীভাবে নিয়ন্ত্রণ করা যায় তা বোঝা।',
      '`infer` কীওয়ার্ড দিয়ে অ্যারে, টিউপল বা ফাংশনের ভেতর থেকে নির্দিষ্ট টাইপ বের করে আনা।',
    ],
    sections: [
      {
        id: 'conditional-assignability-branches',
        title: 'টাইপের জগতে `if-else`: Conditional Type',
        blocks: [
          {
            kind: 'paragraph',
            text: 'জাভাস্ক্রিপ্টে আমরা যেমন `condition ? valueIfTrue : valueIfFalse` (টার্নারি অপারেটর) দিয়ে মানের ওপর শর্ত বসাই, টাইপস্ক্রিপ্টে ঠিক তেমনি টাইপের ওপর শর্ত বসানো যায়! এর ফরম্যাট হলো `T extends U ? X : Y`। সহজ বাংলায় এর মানে: "যদি `T` টাইপটি `U`-এর শর্ত পূরণ করে, তবে ফলাফল হবে `X` টাইপ; নইলে ফলাফল হবে `Y` টাইপ।"',
          },
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার অ্যাপে বিভিন্ন ধরনের রেসপন্স অবজেক্ট আসে। কিছু অবজেক্টে `{ data: ... }` থাকে, আবার কিছু অবজেক্টে শুধু এরর মেসেজ থাকে। আমরা একটি `Payload<T>` টাইপ বানাতে পারি যা পরীক্ষা করে দেখবে `T`-এর ভেতরে `data` প্রপার্টি আছে কি না—থাকলে সেই `data`-র টাইপটি বের করে দেবে, আর না থাকলে `never` দেবে।',
          },
          {
            kind: 'code',
            filename: 'payload-type.ts',
            language: 'typescript',
            caption: 'Conditional type ব্যবহার করে রেসপন্স অবজেক্টে data প্রপার্টি থাকলে তার টাইপ বের করা।',
            code: `type Payload<T> = T extends { data: unknown }
  ? T["data"]
  : never;

// এখানে data প্রপার্টি আছে, তাই ফলাফল হবে { title: string; pages: number }
type BookPayload = Payload<{ data: { title: string; pages: number } }>;

// এখানে data নেই, তাই ফলাফল হবে never
type MissingPayload = Payload<{ message: string }>;

const book: BookPayload = { title: "টাইপের শর্ত", pages: 160 };
console.log(book.title);

if (false) {
  // @ts-expect-error never টাইপে কোনো মানই রাখা যায় না
  const missing: MissingPayload = "not a payload";
  console.log(missing);
}`,
          },
          {
            kind: 'paragraph',
            text: 'লক্ষ্য করুন, প্রথম শাখায় (`?`-এর পরে) কম্পাইলার নিশ্চিত জানে যে `T`-এর ভেতরে `data` প্রপার্টি আছে, তাই সেখানে নিরাপদে `T["data"]` লেখা গেছে। আর মিথ্যা শাখায় `never` দেওয়ার মানে হলো এমন অবজেক্ট থেকে কোনো পেলোড মান পাওয়া সম্ভব নয়।',
          },
        ],
      },
      {
        id: 'conditional-union-distribution',
        title: 'Union-এর ওপর বণ্টন (Distribution) এবং Tuple দিয়ে তা থামানো',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Conditional Type-এ যখন `extends`-এর বাম পাশে সরাসরি একটি টাইপ প্যারামিটার `T` থাকে এবং আপনি সেখানে একটি Union টাইপ (যেমন `string | number`) পাঠান, তখন একটি মজার ঘটনা ঘটে। টাইপস্ক্রিপ্ট পুরো ইউনিয়নকে একসঙ্গে না দেখে প্রতিটি সদস্যের ওপর শর্তটি আলাদাভাবে চালায় এবং শেষে ফলাফলগুলোকে আবার ইউনিয়ন করে দেয়! একে বলে Distributive Conditional Type।',
          },
          {
            kind: 'paragraph',
            text: 'যেমন নিচের `ToArray<string | number>` প্রথমে `ToArray<string>` হিসাব করে পায় `string[]`, তারপর `ToArray<number>` হিসাব করে পায় `number[]`—ফলে চূড়ান্ত টাইপ হয় `string[] | number[]` (অর্থাৎ হয় শুধু স্ট্রিংয়ের অ্যারে, নয়তো শুধু সংখ্যার অ্যারে; দুটোর মিশ্রণ নয়!)। কিন্তু আপনি যদি চান পুরো ইউনিয়নটি একসঙ্গে হিসাব হয়ে `(string | number)[]` তৈরি করুক, তবে দুই পাশেই ব্র্যাকেট দিয়ে টিউপলে মুড়িয়ে দিন: `[T] extends [unknown]`।',
          },
          {
            kind: 'code',
            filename: 'distributive-types.ts',
            language: 'typescript',
            caption: 'Union টাইপের ওপর স্বয়ংক্রিয় বণ্টন (distribution) এবং ব্র্যাকেট দিয়ে একত্রে হিসাব করা।',
            code: `// প্রতিটি ইউনিয়ন সদস্যের জন্য আলাদাভাবে চলবে: string[] | number[]
type ToArray<T> = T extends unknown ? T[] : never;

// পুরো ইউনিয়নকে একসঙ্গে রাখবে: (string | number)[]
type Together<T> = [T] extends [unknown] ? T[] : never;

// never চেক করার সময়ও ব্র্যাকেট দেওয়া জরুরি
type IsNever<T> = [T] extends [never] ? true : false;

const separate: ToArray<string | number> = ["book", "reader"];
const together: Together<string | number> = ["book", 10];
const empty: IsNever<never> = true;
console.log(separate, together, empty);

if (false) {
  // @ts-expect-error মিশ্র অ্যারেটি এককভাবে string[] কিংবা number[] কোনোটাই নয়
  const mixed: ToArray<string | number> = ["book", 10];
  console.log(mixed);
}`,
          },
          {
            kind: 'paragraph',
            text: '`IsNever<T>`-এর উদাহরণটি বিশেষভাবে মনে রাখার মতো। টাইপস্ক্রিপ্টে `never`-কে ধরা হয় একটি খালি ইউনিয়ন হিসেবে। তাই ব্র্যাকেট ছাড়া `T extends never ? true : false` লিখলে এবং তাতে `never` পাঠালে শর্তটি একবারও চলে না এবং ফলাফল `true` না হয়ে সরাসরি `never` হয়ে যায়! `[T] extends [never]` লিখলে সেই সমস্যার সমাধান হয়ে যায়।',
          },
        ],
      },
      {
        id: 'conditional-infer-structure',
        title: '`infer`: গঠনের ভেতর থেকে টাইপ টেনে বের করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক সময় আমরা শুধু পরীক্ষা করতে চাই না যে একটি টাইপ অ্যারে কি না বা ফাংশন কি না—বরং আমরা জানতে চাই "অ্যারের ভেতরের উপাদানটির টাইপ কী?" কিংবা "ফাংশনটি কী রিটার্ন করে?"। ঠিক এই জায়গাতেই জাদুর মতো কাজ করে `infer` কীওয়ার্ড! শর্তের ডান পাশে (`extends`-এর পরে) যে অংশটির টাইপ আপনি বের করতে চান, তার জায়গায় `infer Item` বা `infer Output` লিখে দিলে টাইপস্ক্রিপ্ট নিজেই সেই অংশের টাইপটি ধরে ফেলে এবং সত্য শাখায় (`?`-এর পরে) ব্যবহারের সুযোগ দেয়।',
          },
          {
            kind: 'code',
            filename: 'infer-parts.ts',
            language: 'typescript',
            caption: 'infer ব্যবহার করে অ্যারের উপাদান, টিউপলের প্রথম অংশ এবং ফাংশনের রিটার্ন টাইপ বের করা।',
            code: `// ১. যেকোনো অ্যারে থেকে উপাদানের টাইপ বের করা
type ElementOf<T> = T extends readonly (infer Item)[] ? Item : never;

// ২. টিউপলের প্রথম উপাদানের টাইপ বের করা
type FirstOf<T> = T extends readonly [infer First, ...unknown[]]
  ? First
  : never;

// ৩. যেকোনো ফাংশনের রিটার্ন টাইপ বের করা
type ReturnOf<T> = T extends (...args: never[]) => infer Output
  ? Output
  : never;

function findTitle(id: number): string | undefined {
  return id === 1 ? "Generic" : undefined;
}

const item: ElementOf<readonly number[]> = 42;
const first: FirstOf<readonly ["intro", 2]> = "intro";
const title: ReturnOf<typeof findTitle> = findTitle(1);
console.log(item, first, title);`,
          },
          {
            kind: 'paragraph',
            text: 'উপরের তিনটি উদাহরণ খেয়াল করলে দেখবেন `infer` আসলে প্যাটার্ন ম্যাচিংয়ের মতো কাজ করে। যেমন `T extends readonly (infer Item)[]` বলছে: যদি `T` দেখতে কোনো অ্যারের মতো হয়, তবে তার ভেতরের উপাদানটিকে `Item` নাম দাও এবং ফলাফল হিসেবে `Item` ফেরত দাও। প্রমিসের ভেতরের টাইপ বের করার জন্য টাইপস্ক্রিপ্টে আগে থেকেই `Awaited<T>` নামের বিল্ট-ইন ইউটিলিটি দেওয়া আছে, যা নেস্টেড প্রমিসও সুন্দরভাবে খুলে দিতে পারে।',
          },
        ],
      },
      {
        id: 'conditional-infer-limitations',
        title: 'কখন Conditional Type না লিখে সহজ পথ বেছে নেবেন?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Conditional Type এবং `infer` খুবই শক্তিশালী, কিন্তু অপ্রয়োজনে সব জায়গায় ব্যবহার করলে কোড দুর্বোধ্য হয়ে ওঠে। মনে রাখবেন, `infer` কেবল `extends` শর্তের ভেতরেই লেখা যায়। আর কোনো Generic ফাংশনের রিটার্ন টাইপ যদি জটিল কন্ডিশনাল টাইপ হয়, তবে ফাংশনের ভেতরে সাধারণ `if/else` করলেও টাইপস্ক্রিপ্ট সব সময় সেই রিটার্ন টাইপ নিজে থেকে মিলিয়ে নিতে পারে না। তখন জোর করে `as` বসানোর চেয়ে সাধারণ ইউনিয়ন রিটার্ন টাইপ বা ফাংশন ওভারলোড ব্যবহার করা অনেক বেশি পরিচ্ছন্ন।',
          },
          {
            kind: 'callout',
            title: 'বিল্ট-ইন ইউটিলিটি আগে দেখুন',
            text: 'ফাংশনের রিটার্ন টাইপের জন্য `ReturnType<T>`, প্যারামিটারের জন্য `Parameters<T>`, প্রমিসের জন্য `Awaited<T>` এবং ইউনিয়ন ছাঁকতে `Extract<T, U>` ও `Exclude<T, U>` টাইপস্ক্রিপ্টে তৈরিই আছে। এগুলো সবই ভেতরে ভেতরে Conditional Type ও `infer` দিয়ে বানানো—তাই নতুন করে চাকা আবিষ্কার না করে স্ট্যান্ডার্ড ইউটিলিটিগুলো ব্যবহার করুন।',
          },
        ],
      },
    ],
    takeaways: [
      '`T extends U ? X : Y` টাইপের কাঠামো মিলিয়ে দেখে কম্পাইল-টাইমে নতুন টাইপ বেছে নেয়।',
      'ইউনিয়ন টাইপ সরাসরি `T`-তে এলে প্রতিটি সদস্যের ওপর আলাদাভাবে শর্ত চলে; পুরো ইউনিয়ন একসঙ্গে রাখতে `[T] extends [U]` ব্যবহার করুন।',
      '`infer` দিয়ে অ্যারের উপাদান, টিউপলের অংশ বা ফাংশনের ফলাফলের মতো ভেতরের টাইপ সহজেই বের করে আনা যায়।',
    ],
    exercise: {
      title: 'প্রমিস বা তালিকা থেকে ভেতরের উপাদানের টাইপ বের করুন',
      description: 'এমন একটি টাইপ `AsyncItems<T>` তৈরি করুন যা `Promise<readonly string[]>` কিংবা সরাসরি `readonly number[]`—যাই দেওয়া হোক না কেন, প্রমিস থাকলে তা খুলে ভেতরের তালিকার উপাদানের টাইপটি বের করে দেবে। প্রমিস আনর‍্যাপ করতে `Awaited<T>` এবং তালিকা থেকে উপাদান বের করতে `infer` ব্যবহার করুন।',
      starterCode: `// TODO: infer ব্যবহার করে ArrayItem<T> এবং Awaited ব্যবহার করে AsyncItems<T> লিখুন
type ArrayItem<T> = unknown;
type AsyncItems<T> = unknown;

const title: AsyncItems<Promise<readonly string[]>> = "টাইপের গল্প";
const total: AsyncItems<readonly number[]> = 30;
console.log(title, total);
`,
      solution: `type ArrayItem<T> = T extends readonly (infer Item)[] ? Item : never;
type AsyncItems<T> = ArrayItem<Awaited<T>>;

const title: AsyncItems<Promise<readonly string[]>> = "টাইপের গল্প";
const total: AsyncItems<readonly number[]> = 30;
console.log(title, total);

if (false) {
  // @ts-expect-error সংখ্যার প্রমিস কোনো তালিকা নয়, তাই এর ফলাফল never
  const invalid: AsyncItems<Promise<number>> = 30;
  console.log(invalid);
}`,
      explanation: 'প্রথমে `Awaited<T>` প্রমিসের ভেতরের টাইপটি বের করে (আর প্রমিস না হলে টাইপটি যেমন আছে তেমনই রাখে)। এরপর `ArrayItem` চেক করে ফলাফলটি কোনো অ্যারে কি না—হলে `infer Item` দিয়ে উপাদানের টাইপ ফেরত দেয়, নইলে `never` দেয়।',
    },
    quiz: {
      question: '`type A<T> = T extends unknown ? T[] : never` হলে `A<string | number>`-এর ফলাফল কী হবে?',
      options: ['`(string | number)[]`', '`never[]`', '`string[] | number[]`', '`string & number`'],
      answer: 2,
      explanation: '`extends`-এর বাম পাশে সরাসরি `T` থাকায় এটি ইউনিয়নের প্রতিটি সদস্যের ওপর আলাদাভাবে বণ্টিত (distribute) হয়। ফলে প্রথমে `string[]` এবং পরে `number[]` তৈরি হয়ে `string[] | number[]` পাওয়া যায়।',
    },
    references: [
      { label: 'TypeScript Handbook: Conditional Types', url: 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html' },
      { label: 'TypeScript Reference: Awaited', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html#awaitedtype' },
    ],
  },
  {
    id: 'template-literal-types',
    title: 'Template Literal Type ও Key Remapping',
    subtitle: 'স্ট্রিংয়ের নির্দিষ্ট ফরম্যাট, ইভেন্টের নাম ও ট্রান্সলেশন কি-তে বানান ভুলের সুযোগ পুরোপুরি বন্ধ করুন।',
    part: 5,
    duration: 30,
    level: 'অ্যাডভান্সড',
    objectives: [
      'ব্যাকটিক (`` `${A}.${B}` ``) দিয়ে একাধিক লিটারেল ইউনিয়ন জোড়া লাগিয়ে সুনির্দিষ্ট স্ট্রিং টাইপ তৈরি করা।',
      'Mapped type-এ `as` এবং `Capitalize` ব্যবহার করে প্রপার্টির নাম ও পেলোডের সম্পর্ক অক্ষুণ্ণ রাখা।',
      'Template literal type-এর ব্যবহারিক সুবিধা এবং রানটাইম স্ট্রিং ভ্যালিডেশনের পার্থক্য বোঝা।',
    ],
    sections: [
      {
        id: 'template-finite-string-products',
        title: 'ছোট ছোট অংশ জুড়ে নির্ভুল স্ট্রিং টাইপ',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনি বাংলা ও ইংরেজি দুই ভাষার একটি বইয়ের অ্যাপ বানাচ্ছেন। সেখানে প্রতিটি পেজের টাইটেলের জন্য ট্রান্সলেশন কি (translation key) রয়েছে, যেমন `"bn.home.title"` বা `"en.library.title"`। আপনি যদি ফাংশনের প্যারামিটারে সাধারণ `string` লেখেন, তবে কেউ ভুল করে `"bn.librery.title"` লিখলেও কম্পাইলার ধরতে পারবে না।',
          },
          {
            kind: 'paragraph',
            text: 'জাভাস্ক্রিপ্টে যেমন ব্যাকটিক (`` `...` ``) দিয়ে স্ট্রিং জোড়া লাগানো হয়, টাইপস্ক্রিপ্টে ঠিক একইভাবে টাইপ জোড়া লাগানো যায়! ভেতরে যদি ইউনিয়ন টাইপ দেন, তবে টাইপস্ক্রিপ্ট নিজেই সবগুলো সম্ভাব্য কম্বিনেশন তৈরি করে নেয়। নিচে দুটি ভাষা (`"bn" | "en"`) এবং দুটি পেজ (`"home" | "library"`) মিলে স্বয়ংক্রিয়ভাবে মোট ৪টি বৈধ ট্রান্সলেশন কি তৈরি হয়েছে।',
          },
          {
            kind: 'code',
            filename: 'translation-keys.ts',
            language: 'typescript',
            caption: 'Template literal type দিয়ে বহুভাষিক অ্যাপের সব ট্রান্সলেশন কি-র নির্ভুল চুক্তি।',
            code: `type Language = "bn" | "en";
type Page = "home" | "library";

// স্বয়ংক্রিয়ভাবে ৪টি কম্বিনেশন তৈরি হবে
type TranslationKey = \`\${Language}.\${Page}.title\`;

const dictionary: Record<TranslationKey, string> = {
  "bn.home.title": "শুরু",
  "bn.library.title": "বইয়ের সংগ্রহ",
  "en.home.title": "Home",
  "en.library.title": "Library",
};

function translate(key: TranslationKey): string {
  return dictionary[key];
}
console.log(translate("bn.library.title"));`,
          },
          {
            kind: 'paragraph',
            text: '`Record<TranslationKey, string>` ব্যবহার করার ফলে ডিকশনারি অবজেক্টে ৪টির মধ্যে একটি অনুবাদও যদি বাদ পড়ে, তবে কোড এডিটর সাথে সাথেই জানিয়ে দেবে কোন কি-টি মিসিং আছে! তবে মনে রাখবেন, বিশাল বড় দু-তিনটি ইউনিয়ন একসঙ্গে জোড়া লাগালে হাজার হাজার কম্বিনেশন তৈরি হয়ে কম্পাইলার ধীর হয়ে যেতে পারে—তাই পরিমিত ও সুনির্দিষ্ট ক্ষেত্রগুলোতেই এটি ব্যবহার করুন।',
          },
        ],
      },
      {
        id: 'template-correlated-event-handlers',
        title: 'ইভেন্টের নামের সাথে তার ডেটার সম্পর্ক বাঁধা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন একটি `Book` অবজেক্টের `title` বদলালে `titleChanged` ফাংশন চলবে এবং তার ইনপুট হবে `string`; আবার `price` বদলালে `priceChanged` চলবে এবং তার ইনপুট হবে `number`। আমরা যদি Mapped Type-এর ভেতরে `as` দিয়ে প্রপার্টির নামের শেষে `Changed` জুড়ে দিই, তাহলে প্রপার্টির নাম এবং কলব্যাক ফাংশনের প্যারামিটারের টাইপ (`Book[K]`) একে অপরের সাথে নিখুঁতভাবে বাঁধা থাকবে!',
          },
          {
            kind: 'code',
            filename: 'book-events.ts',
            language: 'typescript',
            caption: 'Mapped type ও template literal মিলিয়ে প্রতিটি ইভেন্টের জন্য সঠিক পেলোড টাইপ নিশ্চিত করা।',
            code: `type Book = { title: string; price: number };

type BookEvents = {
  [K in keyof Book as \`\${K}Changed\`]: (value: Book[K]) => void;
};

const handlers: BookEvents = {
  // এখানে title স্বয়ংক্রিয়ভাবে string এবং price স্বয়ংক্রিয়ভাবে number
  titleChanged: (title) => console.log(title.toUpperCase()),
  priceChanged: (price) => console.log(price.toFixed(2)),
};

handlers.titleChanged("নতুন সংস্করণ");
handlers.priceChanged(480);

if (false) {
  // @ts-expect-error দামের ইভেন্টে স্ট্রিং পাঠানো যাবে না, সংখ্যা পাঠাতে হবে
  handlers.priceChanged("480");
}`,
          },
          {
            kind: 'paragraph',
            text: 'এর ফলে `Book` টাইপে ভবিষ্যতে `pages: number` যোগ করলে `BookEvents`-এ স্বয়ংক্রিয়ভাবে `pagesChanged: (value: number) => void` তৈরি হয়ে যাবে। ইভেন্টের নাম এবং পেলোড আলাদা ইউনিয়নে রাখলে ভুল ইভেন্টে ভুল টাইপের ডেটা চলে যাওয়ার যে ঝুঁকি থাকত, এখানে তা পুরোপুরি দূর হয়ে গেল।',
          },
        ],
      },
      {
        id: 'template-remapped-accessor-keys',
        title: '`Capitalize` ও Key Remapping দিয়ে নাম রূপান্তর',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক সময় আমাদের `title` প্রপার্টি থেকে `getTitle` বা `price` থেকে `getPrice` নামের মেথড তৈরি করতে হয়। এখানে `get`-এর পরে প্রপার্টির নামের প্রথম অক্ষরটি বড় হাতের (`T` বা `P`) হওয়া দরকার। এজন্য টাইপস্ক্রিপ্টে চারটি বিল্ট-ইন স্ট্রিং হেল্পার টাইপ আছে: `Capitalize<S>`, `Uncapitalize<S>`, `Uppercase<S>` এবং `Lowercase<S>`।',
          },
          {
            kind: 'paragraph',
            text: 'একটি ছোট কৌশল মনে রাখবেন: কোনো Generic টাইপ `T`-এর `keyof T`-তে স্ট্রিং ছাড়াও `number` বা `symbol` থাকতে পারে। তাই টেমপ্লেট লিটারেলের ভেতরে `K & string` লিখে নিলে কম্পাইলার নিশ্চিত হয় যে আমরা কেবল স্ট্রিং নামগুলোকেই রূপান্তর করছি।',
          },
          {
            kind: 'code',
            filename: 'typed-accessors.ts',
            language: 'typescript',
            caption: 'Capitalize এবং key remapping দিয়ে স্বয়ংক্রিয়ভাবে getter মেথডের টাইপ তৈরি।',
            code: `type Accessors<T> = {
  [K in keyof T as \`get\${Capitalize<K & string>}\`]: () => T[K];
};

const book = { title: "বইয়ের টাইপ", price: 410 };

const accessors: Accessors<typeof book> = {
  getTitle: () => book.title,
  getPrice: () => book.price,
};

console.log(accessors.getTitle(), accessors.getPrice().toFixed(2));`,
          },
          {
            kind: 'paragraph',
            text: 'এখানেও খেয়াল করুন, `Accessors<typeof book>` কেবল মেথডগুলোর নামের ও রিটার্ন টাইপের চুক্তি তৈরি করেছে; আসল `getTitle` এবং `getPrice` ফাংশন দুটি আমাদের রানটাইম অবজেক্টে লিখে দিতে হয়েছে।',
          },
        ],
      },
      {
        id: 'template-patterns-and-validation',
        title: 'প্যাটার্ন টাইপ ও রানটাইম ভ্যালিডেশনের সীমানা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'টেমপ্লেট লিটারেলে নির্দিষ্ট শব্দের বদলে `${number}px` বা `https://${string}`-এর মতো প্যাটার্নও লেখা যায়। এতে `"16px"` গ্রহণ করা হবে কিন্তু `"16rem"` আটকে যাবে। তবে মনে রাখতে হবে, `${number}px` কিন্তু পূর্ণাঙ্গ সিএসএস ভ্যালিডেটর নয়, কিংবা `https://${string}` মানেই যে ইউআরএলটি আসলেই বৈধ ও নিরাপদ তা নয়। ব্যবহারকারীর ফর্ম বা API থেকে আসা সাধারণ `string`-কে এমন প্যাটার্ন টাইপে নেওয়ার আগে রানটাইমে রেগুলার এক্সপ্রেশন বা পার্সার দিয়ে যাচাই করে নেওয়া উচিত।',
          },
          {
            kind: 'callout',
            title: 'কখন ব্যবহার করবেন?',
            text: 'অ্যাপের ভেতরের ইভেন্টের নাম, রাউট প্যাটার্ন, পারমিশন কি (`"books:read"`) বা ডিজাইন টোকেনের (`"spacing-sm"`) মতো সুনির্দিষ্ট নামের সেট প্রকাশ করতে Template Literal Type সবচেয়ে কার্যকর। জটিল টেক্সট পার্সিংয়ের দায়িত্ব রানটাইম কোডের হাতেই ছেড়ে দিন।',
          },
        ],
      },
    ],
    takeaways: [
      'Template literal type একাধিক লিটারেল ইউনিয়ন মিলিয়ে সব বৈধ স্ট্রিং কম্বিনেশন স্বয়ংক্রিয়ভাবে তৈরি করে।',
      'Mapped type-এ `as` এবং `Capitalize` ব্যবহার করে প্রপার্টির নাম বদলেও মূল প্রপার্টির টাইপের (`T[K]`) সম্পর্ক ধরে রাখা যায়।',
      'প্যাটার্ন লিটারেল টাইপ কোডে বানান ভুল কমায়, তবে বাইরের ইনপুট যাচাইয়ের জন্য রানটাইম ভ্যালিডেশন অপরিহার্য।',
    ],
    exercise: {
      title: 'টাইপ-নিরাপদ Permission Matrix তৈরি করুন',
      description: '`"books"` ও `"authors"` রিসোর্সের জন্য `"read"` এবং `"edit"` অপারেশন মিলিয়ে `Permission` নামের একটি Template Literal Type তৈরি করুন (যেমন `"books:read"`)। এরপর `Record<Permission, boolean>` ব্যবহার করে সব পারমিশনের মান নির্ধারণ করুন এবং `allowed` নামের একটি চেকিং ফাংশন লিখুন।',
      starterCode: `type Collection = "books" | "authors";
type Operation = "read" | "edit";

// TODO: Template literal দিয়ে Permission টাইপ এবং grants Record তৈরি করুন
`,
      solution: `type Collection = "books" | "authors";
type Operation = "read" | "edit";
type Permission = \`\${Collection}:\${Operation}\`;

const grants: Record<Permission, boolean> = {
  "books:read": true,
  "books:edit": false,
  "authors:read": true,
  "authors:edit": false,
};

function allowed(permission: Permission): boolean {
  return grants[permission];
}
console.log(allowed("books:read"));`,
      explanation: 'দুটি রিসোর্স ও দুটি অপারেশন মিলে মোট ৪টি পারমিশন স্ট্রিং তৈরি হয়েছে। `Record<Permission, boolean>` নিশ্চিত করেছে যে একটি পারমিশনও তালিকা থেকে বাদ পড়েনি এবং `allowed` ফাংশনে কোনো ভুল বানানের পারমিশন পাঠানো যাবে না।',
    },
    quiz: {
      question: 'দুটি ভাষা (`Language`) এবং তিনটি পেজের (`Page`) লিটারেল ইউনিয়ন দিয়ে `` `${Language}.${Page}` `` লিখলে মোট কয়টি স্ট্রিংয়ের ইউনিয়ন তৈরি হবে?',
      options: ['৫টি', '৬টি', '২টি', 'একটি সাধারণ `string`'],
      answer: 1,
      explanation: 'প্রতিটি ভাষার সাথে প্রতিটি পেজ যুক্ত হয়ে কার্তেসীয় গুণফলের নিয়মে ২ × ৩ = ৬টি নির্দিষ্ট স্ট্রিং লিটারেলের ইউনিয়ন তৈরি হবে।',
    },
    references: [
      { label: 'TypeScript Handbook: Template Literal Types', url: 'https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html' },
      { label: 'TypeScript Handbook: Key Remapping', url: 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as' },
    ],
  },
  {
    id: 'advanced-type-patterns',
    title: 'Recursive Type ও Branded Type',
    subtitle: 'অধ্যায়-উপঅধ্যায়ের মতো নেস্টেড ডেটা মডেল করুন এবং একই স্ট্রিং বা সংখ্যার ভিন্ন পরিচয় আলাদা রাখুন।',
    part: 5,
    duration: 35,
    level: 'অ্যাডভান্সড',
    objectives: [
      'নিজের নাম নিজের ভেতরে ব্যবহার করে (Recursive Type) ট্রি বা নেস্টেড ডেটা কাঠামো তৈরি করা।',
      '`DeepReadonly`-এর মতো রিকার্সিভ ইউটিলিটি টাইপ কীভাবে কাজ করে তা বোঝা।',
      '`unique symbol` ও Branded Type ব্যবহার করে `UserId` এবং `BookId`-এর মতো একই প্রিমিটিভের ভিন্ন পরিচয় আলাদা করা।',
    ],
    sections: [
      {
        id: 'patterns-recursive-domain-models',
        title: 'Recursive Type: যখন একটি গঠনের ভেতরে একই গঠন আবার থাকে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একটি বইয়ের সূচিপত্র বা ফোল্ডার স্ট্রাকচারের কথা ভাবুন। একটি মূল অধ্যায়ের ভেতরে কয়েকটি উপঅধ্যায় থাকতে পারে, আবার সেই উপঅধ্যায়ের ভেতরেও আরও ছোট অংশ থাকতে পারে। কিংবা কমেন্ট সেকশনে একটি কমেন্টের নিচে রিপ্লাই, তার নিচে আরও রিপ্লাই থাকে। এখানে কত স্তর পর্যন্ত গভীরে যাবে তা আগে থেকে গুনে আলাদা আলাদা টাইপ লেখা অসম্ভব।',
          },
          {
            kind: 'paragraph',
            text: 'এই ধরনের কাঠামো প্রকাশ করার জন্য আমরা এমন একটি টাইপ লিখি যা নিজের ভেতরেই নিজেকে ব্যবহার করে—একেই বলে Recursive Type। নিচের `TreeNode<T>` টাইপটি দেখুন: প্রতিটি নোডে একটি `value` আছে আর `children` নামের একটি তালিকা আছে, যার প্রতিটি উপাদান আবার একেকটি `TreeNode<T>`! যখন কোনো নোডের আর কোনো উপঅধ্যায় থাকে না, তখন তার `children` হয় খালি অ্যারে `[]`।',
          },
          {
            kind: 'code',
            filename: 'chapter-tree.ts',
            language: 'typescript',
            caption: 'Recursive type দিয়ে বইয়ের সূচিপত্রের ট্রি কাঠামো এবং নোড গণনা।',
            code: `type TreeNode<T> = {
  readonly value: T;
  readonly children: readonly TreeNode<T>[];
};

function countNodes<T>(node: TreeNode<T>): number {
  return 1 + node.children.reduce(
    (total, child) => total + countNodes(child),
    0,
  );
}

const contents: TreeNode<string> = {
  value: "TypeScript বই",
  children: [
    { value: "মৌলিক ধারণা", children: [] },
    { value: "Generic ও উন্নত টাইপ", children: [] },
  ],
};
console.log(countNodes(contents)); // 3`,
          },
          {
            kind: 'paragraph',
            text: 'ছোট ও পরিচিত ট্রি ডেটার জন্য রিকার্সিভ ফাংশন খুবই পরিষ্কার। তবে বাইরের উৎস থেকে আসা ডেটা যদি অতিরিক্ত গভীর হয় কিংবা ভুল করে চক্রাকার (circular reference) হয়ে থাকে, তখন রানটাইমে কল স্ট্যাক পূর্ণ হয়ে এরর হতে পারে—তাই বড় ডেটায় গভীরতার সীমা (depth limit) বা সাধারণ লুপ ব্যবহার করা নিরাপদ।',
          },
        ],
      },
      {
        id: 'patterns-deep-transformations',
        title: '`DeepReadonly`: ভেতরের সব স্তরকে অপরিবর্তনীয় করা',
        blocks: [
          {
            kind: 'paragraph',
            text: '১৯তম পাঠে আমরা দেখেছিলাম যে বিল্ট-ইন `Readonly<T>` কেবল উপরের স্তরের প্রপার্টিকে অপরিবর্তনীয় করে, ভেতরের নেস্টেড অবজেক্ট বা অ্যারেকে নয়। এখন আমরা যদি রিকার্সন এবং Mapped Type একসঙ্গে কাজে লাগাই, তাহলেই তৈরি করে ফেলতে পারি `DeepReadonly<T>`! এটি দেখে ইনপুটটি অ্যারে বা অবজেক্ট কি না—হলে তার প্রতিটি প্রপার্টির ওপর আবার নিজেকেই (`DeepReadonly<T[K]>`) প্রয়োগ করে, আর সাধারণ স্ট্রিং বা সংখ্যা পেলে থেমে যায়।',
          },
          {
            kind: 'code',
            filename: 'deep-readonly-data.ts',
            language: 'typescript',
            caption: 'Recursive mapped type দিয়ে নেস্টেড অবজেক্ট ও অ্যারের সব স্তরকে readonly করা।',
            code: `type DeepReadonly<T> = T extends readonly unknown[]
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

type Settings = {
  profile: { name: string };
  tags: string[];
};

const settings: DeepReadonly<Settings> = {
  profile: { name: "নাবিলা" },
  tags: ["typescript", "bangla"],
};
console.log(settings.profile.name, settings.tags.length);

if (false) {
  // @ts-expect-error ভেতরের নেস্টেড প্রপার্টিও এখন readonly!
  settings.profile.name = "রাফি";
  // @ts-expect-error ভেতরের অ্যারেতেও এখন push করা যাবে না!
  settings.tags.push("new");
}`,
          },
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, এই `DeepReadonly` সাধারণ JSON বা প্লেইন ডেটা অবজেক্টের জন্য দারুণ কাজ করে। কিন্তু `Date`, `Map`, `Set` বা ক্লাস ইনস্ট্যান্সের ক্ষেত্রে মেথডের আচরণ আলাদা হওয়ায় সেগুলোর ওপর অন্ধভাবে সাধারণ রিকার্সিভ ম্যাপিং না চালানোই ভালো। আর এটি কিন্তু কম্পাইল-টাইমের সুরক্ষা, রানটাইমের `Object.freeze` নয়।',
          },
        ],
      },
      {
        id: 'patterns-branded-domain-identities',
        title: 'Branded Type: একই স্ট্রিং হলেও `UserId` আর `BookId` এক নয়!',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার অ্যাপে ইউজারের আইডিও স্ট্রিং (`"user_12"`), আবার বইয়ের আইডিও স্ট্রিং (`"book_12"`)। আপনি যদি শুধু `type UserId = string` এবং `type BookId = string` লেখেন, তবে টাইপস্ক্রিপ্টের কাছে দুটোই আসলে সাধারণ `string`! ফলে ইউজারের প্রোফাইল লোড করার ফাংশনে ভুল করে বইয়ের আইডি পাঠিয়ে দিলেও কম্পাইলার কোনো বাধা দেবে না।',
          },
          {
            kind: 'paragraph',
            text: 'এই ভুল ঠেকানোর জনপ্রিয় কৌশল হলো Branded Type। আমরা `unique symbol` দিয়ে একটি কাল্পনিক মার্কার বা "ব্র্যান্ড" তৈরি করে স্ট্রিংয়ের সাথে জুড়ে দিই (`string & { readonly [userIdBrand]: true }`)। রানটাইমে এটি সাধারণ স্ট্রিংই থাকে—কোনো অতিরিক্ত মেমরি খরচ হয় না। কিন্তু টাইপস্ক্রিপ্টের চোখে এখন `UserId`, `BookId` এবং সাধারণ `string` সম্পূর্ণ আলাদা তিনটি পরিচয়!',
          },
          {
            kind: 'code',
            filename: 'branded-user-id.ts',
            language: 'typescript',
            caption: 'Branded type এবং পার্সার ফাংশন দিয়ে UserId ও BookId-র গুলিয়ে যাওয়া রোধ করা।',
            code: `declare const userIdBrand: unique symbol;
declare const bookIdBrand: unique symbol;

type UserId = string & { readonly [userIdBrand]: true };
type BookId = string & { readonly [bookIdBrand]: true };

// শুধু এই ভ্যালিডেশন ফাংশন পার হলেই সাধারণ স্ট্রিং UserId তকমা পাবে
function parseUserId(value: unknown): UserId | undefined {
  if (typeof value !== "string" || !/^user_[1-9][0-9]*$/.test(value)) {
    return undefined;
  }
  return value as UserId;
}

function readerPath(id: UserId): string {
  return "/readers/" + encodeURIComponent(id);
}

const id = parseUserId("user_12");
if (id !== undefined) {
  console.log(readerPath(id));
}

if (false) {
  // @ts-expect-error যাচাই না করা সাধারণ স্ট্রিং সরাসরি পাঠানো যাবে না
  readerPath("user_12");
  const other: BookId = "book_12" as BookId;
  // @ts-expect-error BookId এবং UserId-র ব্র্যান্ড আলাদা!
  readerPath(other);
}`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে সবচেয়ে ভালো নিয়ম হলো: পুরো প্রজেক্টে ছড়িয়ে-ছিটিয়ে `as UserId` না লিখে শুধুমাত্র `parseUserId`-এর মতো একটি ভ্যালিডেশন ফাংশনের ভেতরেই সেটি রাখা। তাহলে আপনার অ্যাপের ভেতরে যেখানেই `UserId` টাইপের মান দেখবেন, আপনি নিশ্চিন্ত থাকবেন যে সেটি ফরম্যাট চেক পেরিয়েই এসেছে!',
          },
        ],
      },
      {
        id: 'patterns-recursion-and-brand-limits',
        title: 'বাস্তব প্রজেক্টে এগুলোর সীমা কোথায়?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Branded Type এবং Recursive Type আমাদের কোডকে অনেক বেশি নিরাপদ করে, তবে এদের সীমাও জানা থাকা দরকার। কোনো ব্র্যান্ডেড মানকে যদি JSON-এ সেভ করে আবার পড়া হয়, তবে সেটি আবার সাধারণ স্ট্রিং বা সংখ্যা হয়ে ফিরে আসে—তাই বাইরে থেকে ডেটা এলে আবার পার্সার ফাংশন চালাতে হবে। আর অতিরিক্ত জটিল রিকার্সিভ টাইপ লিখলে কোড এডিটরের অটোকমপ্লিট ধীর হয়ে যেতে পারে।',
          },
          {
            kind: 'callout',
            title: 'যেখানে ভুল হওয়ার ঝুঁকি বেশি, সেখানেই ব্র্যান্ড ব্যবহার করুন',
            text: 'প্রজেক্টের প্রতিটি সাধারণ স্ট্রিং বা সংখ্যাকে ব্র্যান্ড করার দরকার নেই। কিন্তু `UserId` বনাম `OrderId`, কিংবা `Taka` বনাম `Paisa`-র মতো জায়গায় যেখানে দুটি একই প্রিমিটিভ গুলিয়ে গেলে বড় বাগ হতে পারে, সেখানে Branded Type অসাধারণ কাজ করে।',
          },
        ],
      },
    ],
    takeaways: [
      'Recursive type দিয়ে ট্রি, ফোল্ডার বা কমেন্ট থ্রেডের মতো নেস্টেড ডেটা কাঠামো খুব সহজে প্রকাশ করা যায়।',
      'Branded type রানটাইমে কোনো বাড়তি অবজেক্ট না বানিয়েই একই প্রিমিটিভ টাইপের (`string` বা `number`) ভিন্ন ডোমেইন পরিচয় আলাদা রাখে।',
      'যেকোনো জায়গায় `as Brand` না লিখে একটি নির্দিষ্ট ভ্যালিডেশন বা পার্সার ফাংশনের মাধ্যমেই ব্র্যান্ডেড মান তৈরি করা উচিত।',
    ],
    exercise: {
      title: 'যাচাই করা `PageCount` ব্র্যান্ড তৈরি করুন',
      description: 'বইয়ের পৃষ্ঠা সংখ্যা কখনো ঋণাত্মক বা ভগ্নাংশ হতে পারে না। ধনাত্মক পূর্ণসংখ্যার জন্য `PageCount` নামের একটি Branded Type এবং `parsePageCount(value: unknown)` ফাংশন লিখুন। এরপর শুধু যাচাই করা `PageCount` গ্রহণ করে এমন একটি `sheetCount` ফাংশন লিখে কাগজের পাতার সংখ্যা (`Math.ceil(pages / 2)`) বের করুন।',
      starterCode: `declare const pageCountBrand: unique symbol;
// TODO: PageCount টাইপ, parsePageCount এবং sheetCount ফাংশন লিখুন
`,
      solution: `declare const pageCountBrand: unique symbol;
type PageCount = number & { readonly [pageCountBrand]: "PageCount" };

function parsePageCount(value: unknown): PageCount | undefined {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) {
    return undefined;
  }
  return value as PageCount;
}

function sheetCount(pages: PageCount): number {
  return Math.ceil(pages / 2);
}

const pages = parsePageCount(121);
if (pages !== undefined) {
  console.log(sheetCount(pages)); // 61
}
console.log(parsePageCount(-1)); // undefined`,
      explanation: '`parsePageCount` ফাংশনটি প্রথমে নিশ্চিত করে যে মানটি আসলেই একটি ধনাত্মক পূর্ণসংখ্যা (`Number.isSafeInteger(value) && value > 0`)। কেবল সেই পরীক্ষা পাস করলেই সংখ্যাটিকে `PageCount` ব্র্যান্ড দেওয়া হচ্ছে, ফলে `sheetCount` ফাংশনে ভুল করে `-5` বা `0` পাঠানোর কোনো সুযোগ থাকে না।',
    },
    quiz: {
      question: 'ভ্যালিডেশন ফাংশন ছাড়া সরাসরি `const id = input as UserId` লিখলে কী ঘটে?',
      options: [
        'সার্ভার থেকে স্বয়ংক্রিয়ভাবে আইডিটির বৈধতা যাচাই হয়ে আসে।',
        'রানটাইমে স্ট্রিংয়ের গায়ে সত্যিকারের একটি `unique symbol` প্রপার্টি যুক্ত হয়।',
        'কম্পাইলারকে শুধু টাইপটি মেনে নিতে বলা হয়, কিন্তু রানটাইমে কোনো ফরম্যাট চেক হয় না।',
        'ইনপুটের ফরম্যাট ভুল হলে সাথে সাথে রানটাইম এরর ছোড়া হয়।',
      ],
      answer: 2,
      explanation: '`as UserId` হলো কেবল কম্পাইল-টাইম assertion, যা জাভাস্ক্রিপ্টে রূপান্তরের সময় মুছে যায়। তাই পার্সার ফাংশনের ভেতরে বাস্তব `if` চেক ছাড়া শুধু `as UserId` লিখলে ভুল মানও ঢুকে পড়তে পারে।',
    },
    references: [
      { label: 'TypeScript 4.1: Recursive Conditional Types', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types' },
      { label: 'TypeScript Reference: Unique Symbol', url: 'https://www.typescriptlang.org/docs/handbook/symbols.html#unique-symbol' },
      { label: 'TypeScript Handbook: Type Assertions', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions' },
    ],
  },
  {
    id: 'modules-declarations',
    title: 'Module ও Declaration File (.d.ts)',
    subtitle: 'কোডকে একাধিক ফাইলে গুছিয়ে রাখুন, `import type` ব্যবহার করুন এবং `.d.ts` ফাইলের ভূমিকা বুঝুন।',
    part: 5,
    duration: 30,
    level: 'মধ্যবর্তী',
    objectives: [
      'Module-এর মাধ্যমে রানটাইম ভ্যালু ও টাইপ আলাদাভাবে `export` ও `import` করা।',
      '`import type` এবং `verbatimModuleSyntax` কেন বান্ডলার ও ট্রান্সপাইলারের জন্য জরুরি তা বোঝা।',
      'Declaration file (`.d.ts`), `@types` প্যাকেজ এবং module augmentation কীভাবে কাজ করে তা জানা।',
    ],
    sections: [
      {
        id: 'modules-explicit-public-boundaries',
        title: 'Module: ফাইলের নিজস্ব সীমানা এবং স্পষ্ট Export',
        blocks: [
          {
            kind: 'paragraph',
            text: 'প্রজেক্ট বড় হওয়ার সাথে সাথে সব কোড এক ফাইলে রাখা অসম্ভব হয়ে পড়ে। জাভাস্ক্রিপ্ট ও টাইপস্ক্রিপ্টে প্রতিটি ফাইলকে একটি স্বতন্ত্র Module হিসেবে ধরা হয় (যদি তার ভেতরে অন্তত একটি `import` বা `export` থাকে)। একটি মডিউলের ভেতরে আপনি যা লিখবেন তা ডিফল্টভাবে ওই ফাইলের ভেতরেই সীমাবদ্ধ থাকে; কেবল যেগুলোর আগে `export` লিখবেন সেগুলোই অন্য ফাইল থেকে ব্যবহার করা যাবে।',
          },
          {
            kind: 'paragraph',
            text: 'টাইপস্ক্রিপ্ট মডিউলের একটি চমৎকার দিক হলো: আপনি একই ফাইল থেকে রানটাইম ফাংশন/ভ্যারিয়েবল এবং কম্পাইল-টাইম `type` বা `interface` দুটোই এক্সপোর্ট করতে পারেন। নিচের `book.ts` ফাইলে `Book` হলো শুধুই টাইপের চুক্তি, আর `summarize` হলো আসল জাভাস্ক্রিপ্ট ফাংশন।',
          },
          {
            kind: 'code',
            filename: 'book.ts',
            language: 'typescript',
            caption: 'একটি মডিউল থেকে টাইপ এবং রানটাইম ফাংশন এক্সপোর্ট করা।',
            code: `export type Book = {
  readonly id: string;
  title: string;
  pages: number;
};

export function summarize(book: Book): string {
  return book.title + " (" + book.pages + " পৃষ্ঠা)";
}`,
          },
          {
            kind: 'paragraph',
            text: 'মডিউলের ভেতরের ছোটখাটো সহায়ক ফাংশনগুলো অযথা `export` না করাই ভালো। যেটুকু বাইরের ফাইলের সত্যিই দরকার শুধু সেটুকু এক্সপোর্ট করলে ভবিষ্যতে ভেতরের কোড পরিবর্তন বা রিফ্যাক্টর করা অনেক সহজ হয়।',
          },
        ],
      },
      {
        id: 'modules-type-only-value-imports',
        title: '`import type` বনাম সাধারণ Import',
        blocks: [
          {
            kind: 'paragraph',
            text: 'যখন আপনি অন্য ফাইল থেকে কোনো ফাংশন বা কনস্ট্যান্ট আনেন, সেটি রানটাইমে জাভাস্ক্রিপ্টেরও দরকার হয়। কিন্তু যখন শুধু `Book`-এর মতো একটি টাইপ আনেন, সেটি কিন্তু কম্পাইল হওয়ার পর জাভাস্ক্রিপ্ট ফাইলে আর থাকে না! এজন্য শুধু টাইপ ইমপোর্ট করার সময় `import type { Book }` বা `import { summarize, type Book }` লেখা সবচেয়ে ভালো নিয়ম।',
          },
          {
            kind: 'paragraph',
            text: 'আধুনিক প্রজেক্টে `tsconfig.json`-এ `"verbatimModuleSyntax": true` চালু রাখলে টাইপস্ক্রিপ্ট এই নিয়মটি কঠোরভাবে মেনে চলে: যেগুলোতে `type` লেখা আছে সেগুলো কম্পাইলের সময় পুরোপুরি মুছে ফেলে, আর বাকি সব সাধারণ `import` হুবহু রেখে দেয়। এতে Vite, esbuild বা SWC-এর মতো দ্রুতগতির টুলগুলো কোনো দ্বিধা ছাড়াই প্রতিটি ফাইল আলাদাভাবে ট্রান্সপাইল করতে পারে।',
          },
          {
            kind: 'code',
            filename: 'reader.ts',
            language: 'typescript',
            caption: 'রানটাইম ফাংশনের জন্য সাধারণ import এবং শুধু টাইপের জন্য import type ব্যবহার।',
            code: `import { summarize } from "./book.js";
import type { Book } from "./book.js";

const book: Book = {
  id: "b-1",
  title: "মডিউলের পরিচয়",
  pages: 180,
};
console.log(summarize(book));`,
          },
          {
            kind: 'paragraph',
            text: 'হয়তো দেখে ভাবছেন: ফাইলটার নাম তো `book.ts`, তাহলে ইমপোর্টে `"./book.js"` লেখা কেন? কারণ Node.js-এর আধুনিক ES Module (`NodeNext`) নিয়মে ব্রাউজার ও নোড রানটাইম শেষ পর্যন্ত কম্পাইল হওয়া `.js` ফাইলটিকেই লোড করে। তাই টাইপস্ক্রিপ্ট সোর্স ফাইলে `./book.js` লিখলেও নিজে থেকেই `book.ts` ফাইলটিকে খুঁজে নেয় এবং কম্পাইলের পর পাথটি ঠিকঠাক রাখে!',
          },
        ],
      },
      {
        id: 'modules-declaration-file-contracts',
        title: 'Declaration File (`.d.ts`) আসলে কী করে?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনি যখন `npm` থেকে কোনো প্যাকেজ ইনস্টল করেন, তার ভেতরে সাধারণত কম্পাইল করা `.js` ফাইল থাকে। তাহলে আপনার কোড এডিটর সেই লাইব্রেরির ফাংশনের প্যারামিটার আর রিটার্ন টাইপ জানে কীভাবে? এর উত্তর হলো `.d.ts` বা Declaration File! এটি যেন একটি জাভাস্ক্রিপ্ট ফাইলের "টাইপের মানচিত্র"—যেখানে ফাংশনের ভেতরের কোড থাকে না, থাকে শুধু তার নাম, প্যারামিটার ও রিটার্ন টাইপ।',
          },
          {
            kind: 'code',
            filename: 'book.d.ts',
            language: 'typescript',
            caption: 'book.ts কম্পাইল করলে যেমন .d.ts ডিক্লারেশন ফাইল তৈরি হয়।',
            code: `export type Book = {
  readonly id: string;
  title: string;
  pages: number;
};

export declare function summarize(book: Book): string;`,
          },
          {
            kind: 'paragraph',
            text: '`tsconfig.json`-এ `"declaration": true` চালু থাকলে টাইপস্ক্রিপ্ট নিজেই আপনার `.ts` ফাইল থেকে `.js` এবং `.d.ts` দুটোই বানিয়ে দেয়—তাই নিজের প্রজেক্টের জন্য হাতে `.d.ts` লেখার দরকার হয় না। আর কোনো পুরোনো জাভাস্ক্রিপ্ট লাইব্রেরির সাথে যদি `.d.ts` না থাকে, তবে সাধারণত `@types/package-name` ইনস্টল করলেই তার টাইপ পাওয়া যায়।',
          },
        ],
      },
      {
        id: 'modules-resolution-and-augmentation',
        title: 'Ambient Module ও সঠিকভাবে টাইপ যোগ করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কখনো যদি এমন কোনো ছোট মডিউল বা অ্যাসেট ব্যবহার করেন যার কোনো টাইপ নেই, তখন `declare module "..."` লিখে কম্পাইলারকে তার টাইপের কাঠামো চিনিয়ে দেওয়া যায়। আবার বিদ্যমান কোনো লাইব্রেরির ইন্টারফেসে নতুন প্রপার্টি যোগ করার প্রক্রিয়াকে বলে Module Augmentation। তবে খেয়াল রাখবেন: `.d.ts` ফাইল কেবল কম্পাইলারকে প্রতিশ্রুতি দেয় যে রানটাইমে এমন ফাংশন বা প্রপার্টি থাকবে—সেটি নিজে থেকে কোনো রানটাইম কোড তৈরি করে না!',
          },
          {
            kind: 'callout',
            title: 'খালি `declare module` দিয়ে এরর লুকাবেন না',
            text: 'কোনো প্যাকেজ খুঁজে না পেলে দ্রুত এরর থামাতে অনেকে `declare module "some-pkg"` লিখে সবকিছুকে `any` বানিয়ে দেন। এতে কম্পাইলার চুপ হয়ে গেলেও রানটাইমে অ্যাপ ক্র্যাশ করার ঝুঁকি থেকে যায়। তাই আগে দেখুন প্যাকেজটি সত্যিই ইনস্টল করা আছে কি না এবং তার `@types` প্যাকেজ পাওয়া যায় কি না।',
          },
        ],
      },
    ],
    takeaways: [
      'প্রতিটি ফাইল নিজস্ব মডিউল হিসেবে কাজ করে; শুধু `export` করা টাইপ ও ফাংশনই অন্য ফাইলে ব্যবহার করা যায়।',
      'শুধু টাইপ আনার সময় `import type` ব্যবহার করলে কম্পাইল হওয়া জাভাস্ক্রিপ্টে অপ্রয়োজনীয় ইমপোর্ট থাকে না।',
      '`.d.ts` ডিক্লারেশন ফাইল জাভাস্ক্রিপ্ট কোডের টাইপের চুক্তি বর্ণনা করে, কিন্তু নিজে কোনো রানটাইম কোড চালায় না।',
    ],
    exercise: {
      title: 'দুটি মডিউলে টাইপ এবং ফাংশন আলাদা করুন',
      description: '`model.ts` মডিউলে `Reader` টাইপ (`id` ও `name`) এক্সপোর্ট করুন এবং `display.ts` মডিউলে সেটিকে `import type` দিয়ে এনে `displayName(reader: Reader)` ফাংশন লিখুন। নাম খালি বা শুধু স্পেস হলে `"অতিথি পাঠক"` ফেরত দিন।',
      starterCode: `// @filename: model.ts
// TODO: Reader টাইপ এক্সপোর্ট করুন

// @filename: display.ts
// TODO: "./model.js" থেকে Reader-কে type-only import করুন এবং displayName ফাংশন লিখুন
`,
      solution: `// @filename: model.ts
export type Reader = { readonly id: string; name: string };

// @filename: display.ts
import type { Reader } from "./model.js";

export function displayName(reader: Reader): string {
  return reader.name.trim() || "অতিথি পাঠক";
}

console.log(displayName({ id: "u-1", name: " নাবিলা " }));`,
      explanation: '`model.ts` কেবল টাইপটি প্রকাশ করছে, তাই `display.ts`-এ `import type { Reader } from "./model.js"` ব্যবহার করা হয়েছে। কম্পাইলের পর এই টাইপ ইমপোর্টটি মুছে যাবে এবং শুধু `displayName` ফাংশনটি জাভাস্ক্রিপ্টে থাকবে।',
    },
    quiz: {
      question: '`import type { Book } from "./book.js"` সম্পর্কে নিচের কোন কথাটি সঠিক?',
      options: [
        'এটি রানটাইমে `book.js` ফাইলটি লোড হওয়া নিশ্চিত করে।',
        'এটি কেবল টাইপ চেকিংয়ের কাজে লাগে এবং কম্পাইল হওয়া জাভাস্ক্রিপ্ট থেকে সম্পূর্ণ মুছে যায়।',
        'এটি রানটাইমে প্রতিটি `Book` অবজেক্টের প্রপার্টি যাচাই করে।',
        'এটি নতুন একটি জাভাস্ক্রিপ্ট ক্লাস তৈরি করে।',
      ],
      answer: 1,
      explanation: '`import type` দিয়ে আনা নাম কেবল টাইপের জায়গায় ব্যবহার করা যায় এবং জাভাস্ক্রিপ্ট আউটপুটে এর কোনো অস্তিত্ব থাকে না।',
    },
    references: [
      { label: 'TypeScript Modules Reference', url: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html' },
      { label: 'TypeScript: Declaration Files Introduction', url: 'https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html' },
      { label: 'TypeScript TSConfig: Verbatim Module Syntax', url: 'https://www.typescriptlang.org/tsconfig/verbatimModuleSyntax.html' },
    ],
  },
  {
    id: 'tsconfig-tooling',
    title: 'tsconfig ও আধুনিক Tooling',
    subtitle: 'আপনার প্রজেক্ট ব্রাউজারে চলবে নাকি Node.js-এ—সেই অনুযায়ী সঠিক কম্পাইলার সেটিংস বেছে নিন।',
    part: 5,
    duration: 32,
    level: 'মধ্যবর্তী',
    objectives: [
      '`strict`, `target`, `lib` এবং `noEmit` অপশনগুলোর প্রত্যেকের আলাদা কাজ কী তা পরিষ্কারভাবে বোঝা।',
      'Bundler (যেমন Vite/Next.js/Expo) এবং সরাসরি Node.js প্রজেক্টের জন্য সঠিক `module` ও `moduleResolution` বেছে নেওয়া।',
      '`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` এবং বড় প্রজেক্টে `composite` Project References ব্যবহার করা।',
    ],
    sections: [
      {
        id: 'tooling-compiler-responsibilities',
        title: '`tsconfig.json`-এর মূল অপশনগুলো কোনটি কী কাজ করে?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেকেই নতুন প্রজেক্ট শুরু করার সময় অন্য কোনো প্রজেক্ট থেকে অন্ধভাবে `tsconfig.json` কপি করে নেন। অথচ মাত্র কয়েকটি মূল অপশনের কাজ জানলেই আপনি যেকোনো প্রজেক্টের কনফিগারেশন নিজে পড়ে বুঝতে পারবেন। সহজ কথায়: `target` ঠিক করে কম্পাইল হওয়া জাভাস্ক্রিপ্ট কোন সংস্করণের সিনট্যাক্স ব্যবহার করবে (যেমন `ES2022`); `lib` কম্পাইলারকে জানায় রানটাইমে কোন কোন বিল্ট-ইন API পাওয়া যাবে (যেমন ব্রাউজারে `"DOM"` থাকলে `document` বা `window` চিনবে); আর `strict: true` একসাথে টাইপস্ক্রিপ্টের সবচেয়ে গুরুত্বপূর্ণ নিরাপত্তা চেকগুলো চালু করে দেয়।',
          },
          {
            kind: 'paragraph',
            text: 'আধুনিক ফ্রন্টএন্ড বা মোবাইল অ্যাপে (যেমন Vite, Next.js বা Expo) কোড বান্ডল করার কাজটি করে আলাদা বান্ডলার। সেখানে টাইপস্ক্রিপ্টের কাজ কেবল টাইপ চেক করা, কোনো `.js` ফাইল তৈরি করা নয়—তাই সেখানে আমরা `"noEmit": true` এবং `"moduleResolution": "Bundler"` ব্যবহার করি।',
          },
          {
            kind: 'code',
            filename: 'tsconfig.bundler.json',
            language: 'json',
            caption: 'আধুনিক বান্ডলার-ভিত্তিক ব্রাউজার প্রজেক্টের জন্য আদর্শ tsconfig.json।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noEmit": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            kind: 'paragraph',
            text: 'একটি গুরুত্বপূর্ণ কথা মনে রাখবেন: `lib`-এ `"DOM"` যোগ করলেই Node.js সার্ভারে হঠাৎ `window` বা `document` তৈরি হয়ে যাবে না! `lib` কেবল কম্পাইলারকে টাইপের খবর দেয়; রানটাইমে সেই ফিচার সত্যিই আছে কি না বা পলিফিল (polyfill) লাগবে কি না তা আপনার রানটাইম পরিবেশের ওপর নির্ভর করে।',
          },
        ],
      },
      {
        id: 'tooling-module-resolver-pairs',
        title: 'Bundler বনাম Node.js: সঠিক `moduleResolution` নির্বাচন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনার কোড যদি কোনো বান্ডলার ছাড়া সরাসরি Node.js-এ চলে (যেমন ব্যাকএন্ড API বা CLI টুল), তবে `"moduleResolution": "Bundler"` ব্যবহার করা ঠিক নয়। কারণ Node.js-এর নিজস্ব মডিউল খোঁজার নিয়ম আলাদা। সরাসরি Node.js প্রজেক্টে `"module": "NodeNext"` এবং `"moduleResolution": "NodeNext"` একসঙ্গে ব্যবহার করাই আধুনিক নিয়ম।',
          },
          {
            kind: 'code',
            filename: 'tsconfig.node.json',
            language: 'json',
            caption: 'সরাসরি Node.js-এ কম্পাইল ও রান করার প্রজেক্টের জন্য tsconfig.json।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "types": ["node"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "verbatimModuleSyntax": true,
    "rootDir": "src",
    "outDir": "dist",
    "noEmitOnError": true
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে `"rootDir": "src"` এবং `"outDir": "dist"` বলে দিচ্ছে যে `src` ফোল্ডারের `.ts` ফাইলগুলো কম্পাইল হয়ে `dist` ফোল্ডারে `.js` হিসেবে জমা হবে। আর `"noEmitOnError": true` থাকায় কোডে কোনো টাইপ এরর থাকলে ভুল `.js` ফাইল তৈরি হওয়া বন্ধ থাকবে।',
          },
        ],
      },
      {
        id: 'tooling-additional-strict-boundaries',
        title: 'বাড়তি সুরক্ষার দুটি দারুণ ফ্ল্যাগ',
        blocks: [
          {
            kind: 'paragraph',
            text: '`"strict": true` দিলেও দুটি অত্যন্ত কাজের চেক স্বয়ংক্রিয়ভাবে চালু হয় না। প্রথমটি হলো `"noUncheckedIndexedAccess": true`—এটি চালু করলে কোনো অ্যারে বা ডিকশনারি অবজেক্ট থেকে ইনডেক্স দিয়ে মান পড়লে (যেমন `visits["generics"]`) টাইপস্ক্রিপ্ট মনে করিয়ে দেবে যে মানটি `undefined`-ও হতে পারে! আর দ্বিতীয়টি হলো `"exactOptionalPropertyTypes": true`, যা অপশনাল প্রপার্টি না পাঠানো এবং প্রপার্টির মান স্পষ্টভাবে `undefined` পাঠানোর মধ্যকার পার্থক্য কঠোরভাবে পরীক্ষা করে।',
          },
          {
            kind: 'code',
            filename: 'strict-boundaries.ts',
            language: 'typescript',
            caption: 'noUncheckedIndexedAccess এবং exactOptionalPropertyTypes চালু থাকলে যেভাবে নিরাপদ কোড লিখতে হয়।',
            code: `type Preferences = { theme?: "light" | "dark" };
const preferences: Preferences = {};
const visits: Record<string, number> = { intro: 3 };

// noUncheckedIndexedAccess চালু থাকলে count-এর টাইপ হবে number | undefined
const count = visits["generics"];
if (count !== undefined) {
  console.log(count.toFixed(0));
}
console.log(preferences.theme ?? "light");

if (false) {
  // @ts-expect-error exactOptionalPropertyTypes চালু থাকলে স্পষ্ট undefined দেওয়া যাবে না
  const invalid: Preferences = { theme: undefined };
  console.log(invalid);
}`,
          },
          {
            kind: 'paragraph',
            text: 'যদি সত্যিই কোনো অপশনাল প্রপার্টিতে স্পষ্টভাবে `undefined` পাঠানোর অনুমতি দিতে চান, তবে টাইপ ঘোষণার সময় `theme?: "light" | "dark" | undefined` লিখে দিলেই হবে।',
          },
        ],
      },
      {
        id: 'tooling-verification-workflow',
        title: 'কম্পাইলার ডায়াগনস্টিকস ও সমস্যার কারণ খুঁজে বের করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক সময় বান্ডলারে অ্যাপ রান হয়ে গেলেও ভেতরে টাইপের ভুল থেকে যায়, কারণ অনেক দ্রুতগতির বান্ডলার শুধু টাইপ মুছে জাভাস্ক্রিপ্ট বানায়, পূর্ণ টাইপ চেক করে না। তাই সব সময় আলাদাভাবে `tsc --noEmit` চালিয়ে টাইপ পরীক্ষা করা উচিত। কখনো যদি বুঝতে না পারেন কোন ফাইলগুলো প্রজেক্টে যুক্ত হয়েছে বা কোনো ইমপোর্ট কেন কাজ করছে না, তবে নিচের কমান্ডগুলো দারুণ কাজে আসে।',
          },
          {
            kind: 'code',
            filename: 'typecheck.sh',
            language: 'bash',
            caption: 'টাইপ চেকিং, চূড়ান্ত কনফিগ দেখা এবং মডিউল রেজোলিউশন ডিবাগ করার কমান্ড।',
            code: `bunx tsc -p tsconfig.bundler.json --noEmit
bunx tsc -p tsconfig.bundler.json --showConfig
bunx tsc -p tsconfig.bundler.json --traceResolution`,
          },
          {
            kind: 'callout',
            title: '`paths` অ্যালিয়াস কিন্তু রানটাইম পাথ বদলায় না',
            text: '`tsconfig.json`-এ `paths` (যেমন `@/*`) যোগ করলে কোড এডিটর ও টাইপস্ক্রিপ্ট ফাইলটি খুঁজে পায় ঠিকই, কিন্তু `tsc` কম্পাইল করার সময় `.js` ফাইলে ওই `@/...` পাথটি পরিবর্তন করে দেয় না। তাই বান্ডলার বা রানটাইমেও সেই পাথ অ্যালিয়াসের সাপোর্ট থাকতে হবে।',
          },
        ],
      },
      {
        id: 'tooling-composite-project-references',
        title: 'বড় প্রজেক্টে Project References ও Incremental Build',
        blocks: [
          {
            kind: 'paragraph',
            text: 'মনোরেপো (monorepo) বা বড় প্রজেক্টে যেখানে একাধিক প্যাকেজ একে অপরের ওপর নির্ভর করে (যেমন `book-core` এবং `reader-cli`), সেখানে পুরো প্রজেক্ট বারবার প্রথম থেকে কম্পাইল করা সময়সাপেক্ষ। এজন্য টাইপস্ক্রিপ্টে আছে Project References। যে প্রজেক্টটিকে অন্য প্রজেক্ট ব্যবহার করবে, তার `tsconfig.json`-এ `"composite": true` এবং `"declaration": true` চালু রাখতে হয়।',
          },
          {
            kind: 'code',
            filename: 'book-core/tsconfig.json',
            language: 'json',
            caption: 'মূল লাইব্রেরি প্যাকেজে composite এবং declaration চালু করা।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "composite": true,
    "declaration": true,
    "rootDir": "src",
    "outDir": "dist",
    "tsBuildInfoFile": "dist/book-core.tsbuildinfo"
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            kind: 'paragraph',
            text: 'এরপর যে প্যাকেজটি `book-core`-কে ব্যবহার করবে (যেমন `reader-cli`), তার কনফিগে `"references": [{ "path": "../book-core" }]` যোগ করে দিলেই টাইপস্ক্রিপ্ট দুই প্রজেক্টের নির্ভরতার সম্পর্ক বুঝে নেয়।',
          },
          {
            kind: 'code',
            filename: 'reader-cli/tsconfig.json',
            language: 'json',
            caption: 'নির্ভরশীল প্যাকেজে references ব্যবহার করে মূল প্যাকেজকে যুক্ত করা।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "composite": true,
    "declaration": true,
    "rootDir": "src",
    "outDir": "dist",
    "tsBuildInfoFile": "dist/reader-cli.tsbuildinfo"
  },
  "include": ["src/**/*.ts"],
  "references": [{ "path": "../book-core" }]
}`,
          },
          {
            kind: 'code',
            filename: 'build-references.sh',
            language: 'bash',
            caption: 'tsc -b (build mode) দিয়ে স্বয়ংক্রিয়ভাবে সঠিক ক্রমে সব প্রজেক্ট বিল্ড করা।',
            code: `npm exec -- tsc -b reader-cli --verbose
npm exec -- tsc -p reader-cli
npm exec -- tsc -b reader-cli --dry --verbose`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে `tsc -b` (build mode) চালালে টাইপস্ক্রিপ্ট আগে দেখে `book-core`-এ কোনো পরিবর্তন হয়েছে কি না—হলে আগে সেটিকে বিল্ড করে, তারপর `reader-cli` বিল্ড করে। আর কোনো পরিবর্তন না থাকলে `.tsbuildinfo` ক্যাশ ফাইল দেখে মুহূর্তের মধ্যেই কাজ শেষ করে ফেলে!',
          },
        ],
      },
    ],
    takeaways: [
      'বান্ডলার প্রজেক্টে `"moduleResolution": "Bundler"` ও `"noEmit": true`, আর সরাসরি Node.js প্রজেক্টে `"NodeNext"` জোড়া ব্যবহার করুন।',
      '`noUncheckedIndexedAccess` চালু করলে অ্যারে বা অবজেক্ট ইনডেক্সিং থেকে আসা অপ্রত্যাশিত `undefined` বাগ সহজেই ধরা পড়ে।',
      'বড় প্রজেক্টে `"composite": true` এবং `tsc -b` ব্যবহার করলে নির্ভরশীল প্যাকেজগুলো সঠিক ক্রমে ও দ্রুত বিল্ড হয়।',
    ],
    exercise: {
      title: 'বান্ডলার প্রজেক্টের জন্য নিরাপদ `tsconfig.json` তৈরি করুন',
      description: 'ব্রাউজার ও বান্ডলারভিত্তিক একটি প্রজেক্টের জন্য এমন একটি `tsconfig.json` লিখুন যা কোনো জাভাস্ক্রিপ্ট ফাইল তৈরি করবে না (`noEmit`), `strict` চেকিং চালু রাখবে, টাইপ ইমপোর্ট স্পষ্ট রাখবে (`verbatimModuleSyntax`), এবং ইনডেক্স ও অপশনাল প্রপার্টির ক্ষেত্রে বাড়তি সতর্কতা (`noUncheckedIndexedAccess` ও `exactOptionalPropertyTypes`) নিশ্চিত করবে।',
      starterCode: `{
  "compilerOptions": {
    // TODO: প্রয়োজনীয় compilerOptions যোগ করুন
  },
  "include": ["src/**/*.ts"]
}`,
      solution: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noEmit": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  },
  "include": ["src/**/*.ts"]
}`,
      explanation: 'এখানে বান্ডলার পরিবেশের জন্য `"module": "ESNext"` ও `"moduleResolution": "Bundler"` রাখা হয়েছে, `"noEmit": true` দিয়ে ফাইল তৈরি বন্ধ রাখা হয়েছে এবং কঠোর টাইপ নিরাপত্তার ফ্ল্যাগগুলো সক্রিয় করা হয়েছে।',
    },
    quiz: {
      question: 'কোনো বান্ডলার ছাড়া সরাসরি আধুনিক Node.js-এ চালানোর প্রজেক্টে কোন সেটিংস জোড়াটি সবচেয়ে উপযুক্ত?',
      options: [
        '`"module": "ESNext"`, `"moduleResolution": "Classic"`',
        '`"module": "CommonJS"`, `"moduleResolution": "Bundler"`',
        '`"module": "NodeNext"`, `"moduleResolution": "NodeNext"`',
        '`"module": "AMD"`, `"moduleResolution": "NodeNext"`',
      ],
      answer: 2,
      explanation: '`NodeNext` জোড়াটি Node.js-এর আসল ES Module এবং CommonJS রেজোলিউশন নিয়ম হুবহু অনুসরণ করে।',
    },
    references: [
      { label: 'TypeScript TSConfig Reference', url: 'https://www.typescriptlang.org/tsconfig/' },
      { label: 'TypeScript: Choosing Compiler Options', url: 'https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html' },
      { label: 'TypeScript Modules Reference: Paths', url: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html#paths' },
      { label: 'TypeScript Handbook: Project References', url: 'https://www.typescriptlang.org/docs/handbook/project-references.html' },
      { label: 'TypeScript TSConfig: Incremental', url: 'https://www.typescriptlang.org/tsconfig/incremental.html' },
      { label: 'TypeScript TSConfig: Build Info File', url: 'https://www.typescriptlang.org/tsconfig/tsBuildInfoFile.html' },
    ],
  },
  {
    id: 'library-authoring',
    title: 'টাইপ-নিরাপদ Library ও Package Design',
    subtitle: 'অন্য ডেভেলপাররা যেন আপনার তৈরি প্যাকেজ ব্যবহার করার সময় নিখুঁত অটোকমপ্লিট ও স্পষ্ট টাইপ পান।',
    part: 5,
    duration: 35,
    level: 'অ্যাডভান্সড',
    objectives: [
      'ব্যবহারকারীর জন্য সহজবোধ্য ও সৎ পাবলিক API সিগনেচার ডিজাইন করা।',
      '`package.json`-এর `exports` ও `types` দিয়ে লাইব্রেরির এন্ট্রি পয়েন্ট এবং `.d.ts` ফাইল প্রকাশ করা।',
      'লাইব্রেরি রিলিজ করার আগে বিল্ড কনফিগ এবং টাইপ-লেভেল টেস্ট দিয়ে যাচাই করা।',
    ],
    sections: [
      {
        id: 'library-honest-public-contracts',
        title: 'ভালো লাইব্রেরি API কেমন হওয়া উচিত?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনি যখন নিজের প্রজেক্টের কোনো ইউটিলিটি বা কম্পোনেন্ট আলাদা প্যাকেজ হিসেবে প্রকাশ করেন, তখন যিনি সেটি ব্যবহার করবেন তিনি আপনার ভেতরের কোড দেখতে পান না—তিনি দেখেন কেবল আপনার ফাংশন সিগনেচার ও এক্সপোর্ট করা টাইপ। তাই ভালো লাইব্রেরির প্রথম শর্ত হলো: ব্যবহারকারীকে যেন অযথা প্রতি কলে `<T>` বা `as Something` লিখতে না হয়, আবার ফাংশনের ফলাফলও যেন পুরোপুরি স্পষ্ট থাকে।',
          },
          {
            kind: 'paragraph',
            text: 'উদাহরণস্বরূপ, একটি তালিকা থেকে আইটেম খোঁজার ফাংশন যদি না পাওয়ার ক্ষেত্রে শুধু `undefined` ফেরত দেয়, তবে তালিকার ভেতরেই বৈধ উপাদান হিসেবে `undefined` থাকলে দ্বিধা তৈরি হতে পারে। এর বদলে নিচের `Lookup<T>` ডিসক্রিমিনেটেড ইউনিয়নটি দেখুন: `{ found: true, value: T } | { found: false }`। এতে আইটেম পাওয়া গেছে কি না তা ১০০% পরিষ্কার থাকে!',
          },
          {
            kind: 'code',
            filename: 'src/index.ts',
            language: 'typescript',
            caption: 'স্পষ্ট রিটার্ন টাইপ এবং স্বয়ংক্রিয় ইনফারেন্সসহ একটি পাবলিক লাইব্রেরি ফাংশন।',
            code: `export type Lookup<T> =
  | { readonly found: true; readonly value: T }
  | { readonly found: false };

export function findItem<T>(
  items: readonly T[],
  matches: (item: T) => boolean,
): Lookup<T> {
  for (const item of items) {
    if (matches(item)) {
      return { found: true, value: item };
    }
  }
  return { found: false };
}`,
          },
          {
            kind: 'paragraph',
            text: 'পাবলিক ফাংশনে সব সময় রিটার্ন টাইপ (`: Lookup<T>`) স্পষ্টভাবে লিখে দেওয়া ভালো। এতে আপনার ভেতরের কোডে ভবিষ্যতে পরিবর্তন এলেও ব্যবহারকারীর কাছে প্রকাশিত টাইপ হঠাৎ বদলে যায় না এবং `.d.ts` জেনারেট হওয়াও দ্রুত হয়।',
          },
        ],
      },
      {
        id: 'library-consumer-inference-tests',
        title: 'ব্যবহারকারীর চোখ দিয়ে নিজের API পরীক্ষা করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'লাইব্রেরি লেখার পর নিজেকে প্রশ্ন করুন: "অন্য একজন ডেভেলপার যখন আমার ফাংশনটি ইমপোর্ট করে কল করবেন, তখন তাঁর কোড এডিটরে অভিজ্ঞতা কেমন হবে?" নিচের `consumer.ts` ফাইলটি দেখুন। ব্যবহারকারী শুধু অ্যারে এবং কলব্যাক ফাংশন দিয়েছেন—তাতেই `item`-এর টাইপ এবং `if (result.found)` ব্লকের ভেতরে `result.value.title` নিজে থেকেই চিনে নিয়েছে!',
          },
          {
            kind: 'code',
            filename: 'consumer.ts',
            language: 'typescript',
            caption: 'ব্যবহারকারীর দিক থেকে লাইব্রেরির অটোকমপ্লিট ও ভুল ব্যবহারের পরীক্ষা।',
            code: `import { findItem } from "reading-kit";

const result = findItem(
  [{ id: "b-1", title: "লাইব্রেরির চুক্তি" }],
  (item) => item.id === "b-1",
);

if (result.found) {
  console.log(result.value.title.toUpperCase());
} else {
  console.log("বই পাওয়া যায়নি");
}

if (false) {
  // @ts-expect-error সংখ্যার তালিকার ওপর স্ট্রিংয়ের শর্ত চালানো যাবে না
  findItem([1, 2, 3], (value: string) => value.length > 0);
}`,
          },
          {
            kind: 'paragraph',
            text: 'লাইব্রেরির টেস্ট সুইটে শুধু সঠিক কোড নয়, `@ts-expect-error` দিয়ে ভুল কোডও সত্যিই কম্পাইলার আটকাচ্ছে কি না তা পরীক্ষা করে রাখা উচিত। তাহলে ভবিষ্যতে কখনো ভুল করে আপনার টাইপ ঢিলেঢালা বা `any` হয়ে গেলে টেস্টেই ধরা পড়ে যাবে।',
          },
        ],
      },
      {
        id: 'library-package-entry-points',
        title: '`package.json`-এ `exports` এবং `.d.ts` কনফিগার করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'লাইব্রেরি পাবলিশ করার সময় `package.json` ফাইলে বলে দিতে হয় ব্যবহারকারী যখন `import { ... } from "reading-kit"` লিখবেন, তখন রানটাইম কোন `.js` ফাইলটি নেবে এবং টাইপস্ক্রিপ্ট কোন `.d.ts` ফাইলটি পড়বে। আধুনিক নোড ও বান্ডলারের জন্য `"exports"` ফিল্ড ব্যবহার করা সবচেয়ে ভালো, কারণ এটি আপনার ভেতরের প্রাইভেট ফাইলগুলোকে বাইরে থেকে সরাসরি ইমপোর্ট করা বন্ধ রাখে।',
          },
          {
            kind: 'code',
            filename: 'package.json',
            language: 'json',
            caption: 'টাইপস্ক্রিপ্ট লাইব্রেরির জন্য আদর্শ package.json কনফিগারেশন।',
            code: `{
  "name": "reading-kit",
  "version": "1.0.0",
  "type": "module",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsc -p tsconfig.build.json"
  }
}`,
          },
          {
            kind: 'paragraph',
            text: 'একটি গুরুত্বপূর্ণ নিয়ম: `"exports"`-এর ভেতরে `"types"` লাইনটি সব সময় `"import"` বা `"default"`-এর আগে রাখবেন, যাতে টাইপস্ক্রিপ্ট প্রথমেই ডিক্লারেশন ফাইলটি খুঁজে পায়। আর `"files": ["dist"]` নিশ্চিত করে যে অপ্রয়োজনীয় টেস্ট বা কনফিগ ফাইল ছাড়া কেবল বিল্ড হওয়া `dist` ফোল্ডারটিই প্যাকেজে যাবে।',
          },
        ],
      },
      {
        id: 'library-build-and-release-contracts',
        title: 'লাইব্রেরি বিল্ড করার `tsconfig.build.json`',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অ্যাপ্লিকেশন প্রজেক্টে আমরা `"noEmit": true` রাখলেও লাইব্রেরি বিল্ড করার সময় আমাদের সত্যিকারের `.js` এবং `.d.ts` ফাইল তৈরি করতে হবে। তাই লাইব্রেরির বিল্ড কনফিগে `"declaration": true` এবং `"outDir": "dist"` থাকা আবশ্যক। এছাড়া লাইব্রেরির পাবলিক টাইপে কখনোই আপনার প্রজেক্টের নিজস্ব পাথ অ্যালিয়াস (`@/types`) রাখবেন না, কারণ ব্যবহারকারীর প্রজেক্টে সেই অ্যালিয়াস কাজ করবে না।',
          },
          {
            kind: 'code',
            filename: 'tsconfig.build.json',
            language: 'json',
            caption: 'জাভাস্ক্রিপ্ট এবং .d.ts ডিক্লারেশন ফাইল জেনারেট করার জন্য বিল্ড কনফিগ।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "verbatimModuleSyntax": true,
    "declaration": true,
    "noEmitOnError": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            kind: 'callout',
            title: 'টাইপের পরিবর্তনও কিন্তু Breaking Change হতে পারে!',
            text: 'আপনি হয়তো জাভাস্ক্রিপ্ট কোডের একটি লাইনও বদলাননি, কিন্তু কোনো ফাংশনের ইনপুট টাইপ আগের চেয়ে কঠোর করেছেন। এর ফলেও কিন্তু আপনার লাইব্রেরির ব্যবহারকারীদের বিল্ড ভেঙে যেতে পারে! তাই লাইব্রেরির নতুন ভার্সন প্রকাশের সময় টাইপের সামঞ্জস্যতার (type compatibility) দিকেও সমান নজর রাখুন।',
          },
        ],
      },
    ],
    takeaways: [
      'পাবলিক লাইব্রেরির ফাংশন সিগনেচারে স্পষ্ট রিটার্ন টাইপ রাখুন এবং ইনপুট থেকে স্বয়ংক্রিয়ভাবে টাইপ অনুমান (infer) হতে দিন।',
      '`package.json`-এর `"exports"`-এ `"types"` এবং `"import"` স্পষ্টভাবে উল্লেখ করে পাবলিক এন্ট্রি পয়েন্ট নির্দিষ্ট করুন।',
      'রিলিজের আগে রানটাইম টেস্টের পাশাপাশি `@ts-expect-error` দিয়ে টাইপ-লেভেল টেস্টও চালান।',
    ],
    exercise: {
      title: '`Lookup<T>` ফলাফলকে রূপান্তর করার `mapLookup` হেল্পার লিখুন',
      description: 'আমাদের তৈরি `Lookup<T>` টাইপের জন্য এমন একটি Generic ফাংশন `mapLookup<T, U>` লিখুন যা `result.found` সত্য হলে ভেতরের `value`-কে কলব্যাক ফাংশন দিয়ে নতুন টাইপ `U`-তে রূপান্তর করে `{ found: true, value: ... }` ফেরত দেবে, আর না পাওয়া গেলে `{ found: false }` ফেরত দেবে।',
      starterCode: `export type Lookup<T> =
  | { readonly found: true; readonly value: T }
  | { readonly found: false };

// TODO: mapLookup<T, U> ফাংশনটি সম্পন্ন করুন
export function mapLookup(result, transform) {
  // ...
}
`,
      solution: `export type Lookup<T> =
  | { readonly found: true; readonly value: T }
  | { readonly found: false };

export function mapLookup<T, U>(
  result: Lookup<T>,
  transform: (value: T) => U,
): Lookup<U> {
  if (!result.found) {
    return { found: false };
  }
  return { found: true, value: transform(result.value) };
}

const name = mapLookup(
  { found: true, value: { title: "TypeScript" } },
  (book) => book.title.toUpperCase(),
);
if (name.found) {
  console.log(name.value);
}`,
      explanation: '`mapLookup` ফাংশনে ইনপুট `Lookup<T>` এবং রূপান্তর ফাংশন `(value: T) => U` নেওয়া হয়েছে। ফলে ব্যবহারকারী যখন `(book) => book.title.toUpperCase()` পাস করেন, তখন ফলাফল স্বয়ংক্রিয়ভাবে `Lookup<string>` হয়ে যায়।',
    },
    quiz: {
      question: '`package.json`-এর `exports` ফিল্ডের ভেতরে `"types"` কন্ডিশনটির কাজ কী?',
      options: [
        'ব্যবহারকারীর অ্যাপে রানটাইমে সব ডেটা ভ্যালিডেট করা।',
        'সোর্স কোড থেকে স্বয়ংক্রিয়ভাবে জাভাস্ক্রিপ্ট কোড তৈরি করা।',
        'টাইপস্ক্রিপ্ট কম্পাইলার ও কোড এডিটরকে প্যাকেজের `.d.ts` ডিক্লারেশন ফাইলের অবস্থান চিনিয়ে দেওয়া।',
        'প্যাকেজের ভেতরের সব প্রাইভেট ফাইল বাইরে থেকে ইমপোর্ট করার অনুমতি দেওয়া।',
      ],
      answer: 2,
      explanation: '`"types"` কন্ডিশনটি টাইপস্ক্রিপ্টকে জানায় ওই এন্ট্রি পয়েন্টের টাইপ ডিক্লারেশন (`.d.ts`) ফাইলটি কোথায় আছে।',
    },
    references: [
      { label: 'TypeScript: Publishing Declaration Files', url: 'https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html' },
      { label: 'TypeScript: Declaration Do’s and Don’ts', url: 'https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html' },
      { label: 'TypeScript Modules Reference: Package Exports', url: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html#packagejson-exports' },
    ],
  },
  {
    id: 'promises-async',
    title: 'Promise ও async/await',
    subtitle: 'নেটওয়ার্ক রিকোয়েস্ট, একসঙ্গে একাধিক কাজ চালানো এবং মাঝপথে রিকোয়েস্ট বাতিল করার নিয়মগুলো সহজে শিখুন।',
    part: 6,
    duration: 32,
    level: 'মধ্যবর্তী',
    objectives: [
      '`Promise<T>` এবং `async/await` কীভাবে ভবিষ্যতের ফলাফলের টাইপ প্রকাশ করে তা বোঝা।',
      'একাধিক কাজ একসঙ্গে চালাতে `Promise.all` এবং আংশিক ফলাফলের জন্য `Promise.allSettled` ব্যবহার করা।',
      '`AbortController` ও `AbortSignal` দিয়ে দীর্ঘসূত্রিতা বা অপ্রয়োজনীয় রিকোয়েস্ট নিরাপদে বাতিল করা।',
    ],
    sections: [
      {
        id: 'async-promised-values-and-await',
        title: '`Promise<T>` মানে কী এবং `async/await` কীভাবে কাজ করে?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সার্ভার থেকে বইয়ের তথ্য আনা বা ফাইল পড়ার মতো কাজগুলো সাথে সাথে শেষ হয় না—কিছুটা সময় নেয়। জাভাস্ক্রিপ্টে এই "ভবিষ্যতে পাওয়া যাবে এমন ফলাফল"-কে প্রকাশ করা হয় `Promise` দিয়ে। টাইপস্ক্রিপ্টে `Promise<number>` মানে হলো: কাজটি সফলভাবে শেষ (fulfilled) হলে আমরা একটি `number` পাব।',
          },
          {
            kind: 'paragraph',
            text: 'কোনো ফাংশনের আগে `async` লিখলে সেটি সব সময় একটি `Promise` রিটার্ন করে। আর সেই ফাংশনের ভেতরে কোনো প্রমিসের আগে `await` লিখলে টাইপস্ক্রিপ্ট প্রমিসের মোড়কটি খুলে ভেতরের আসল মানটির (`number` বা `string`) টাইপ আমাদের হাতে তুলে দেয়! তবে মনে রাখবেন, `Promise<T>` শুধু সফল ফলাফলের টাইপ `T` জানায়; প্রমিসটি ব্যর্থ (rejected) হলে কী ধরনের এরর আসবে তা `T`-তে লেখা থাকে না।',
          },
          {
            kind: 'code',
            filename: 'async-page-count.ts',
            language: 'typescript',
            caption: 'Promise<number> এবং async/await দিয়ে অ্যাসিনক্রোনাস ডেটা পড়া।',
            code: `function loadPageCount(): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(180), 20);
  });
}

async function describeBook(): Promise<string> {
  // await করার ফলে pages ভ্যারিয়েবলের টাইপ সরাসরি number
  const pages = await loadPageCount();
  return "বইটিতে " + pages + " পৃষ্ঠা আছে";
}

describeBook()
  .then((description) => console.log(description))
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "অজানা ব্যর্থতা");
  });`,
          },
          {
            kind: 'paragraph',
            text: 'একটি সূক্ষ্ম বিষয় খেয়াল রাখবেন: `await` কেবল ওই `async` ফাংশনের পরের লাইনগুলোকে অপেক্ষায় রাখে, পুরো ব্রাউজার বা জাভাস্ক্রিপ্ট ইঞ্জিনকে ফ্রিজ করে দেয় না।',
          },
        ],
      },
      {
        id: 'async-concurrency-and-failures',
        title: 'একের পর এক নয়, স্বাধীন কাজগুলো চালান একসঙ্গে (`Promise.all`)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার পেজে বইয়ের নাম এবং বইয়ের দাম দুটি আলাদা API থেকে আসে এবং একটির জন্য অন্যটির তথ্যের দরকার নেই। আপনি যদি প্রথমটিতে `await` করে তারপর দ্বিতীয়টি কল করেন, তবে অযথা দ্বিগুণ সময় নষ্ট হবে! এর চেয়ে দুটো প্রমিস একসঙ্গে শুরু করে `Promise.all([loadTitle(), loadPrice()])` ব্যবহার করলে কাজ দুটি সমান্তরালে চলবে এবং টাইপস্ক্রিপ্ট ফলাফল হিসেবে `[string, number]` টিউপল ফেরত দেবে।',
          },
          {
            kind: 'code',
            filename: 'parallel-summary.ts',
            language: 'typescript',
            caption: 'Promise.all দিয়ে দুটি স্বাধীন অ্যাসিনক্রোনাস কাজ একসঙ্গে সম্পন্ন করা।',
            code: `async function loadTitle(): Promise<string> {
  return "টাইপস্ক্রিপ্ট বাংলা বই";
}

async function loadPrice(): Promise<number> {
  return 450;
}

async function loadSummary(): Promise<{ title: string; price: number }> {
  // দুটো কাজ একসঙ্গে শুরু হবে এবং ফলাফল টিউপল হিসেবে আসবে
  const [title, price] = await Promise.all([loadTitle(), loadPrice()]);
  return { title, price };
}

loadSummary()
  .then((book) => console.log(book.title, book.price.toFixed(2)))
  .catch((error: unknown) => console.error(error));`,
          },
          {
            kind: 'paragraph',
            text: 'তবে `Promise.all`-এর একটি বৈশিষ্ট্য মনে রাখা খুব জরুরি: তালিকার যেকোনো একটি প্রমিস ব্যর্থ (reject) হলেই পুরো `Promise.all` সাথে সাথে ব্যর্থ হয়ে যায়! আর আপনি যদি চান কোনো একটি কাজ ব্যর্থ হলেও বাকি সফল কাজগুলোর ফলাফল পেতে, তবে ব্যবহার করুন `Promise.allSettled(...)`। সেটি প্রতিটি কাজের জন্য `{ status: "fulfilled", value: ... }` অথবা `{ status: "rejected", reason: ... }` অবজেক্টের তালিকা দেয়।',
          },
        ],
      },
      {
        id: 'async-abort-signal-and-cleanup',
        title: '`AbortController` দিয়ে অপ্রয়োজনীয় রিকোয়েস্ট বাতিল করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন ব্যবহারকারী একটি বইয়ের পেজে ঢুকে আবার সাথে সাথে অন্য পেজে চলে গেলেন, কিংবা সার্ভার ৫ সেকেন্ডেও সাড়া দিচ্ছে না। তখন আগের নেটওয়ার্ক রিকোয়েস্টটি চালু রাখার কোনো মানে হয় না। `fetch`-এর মতো আধুনিক API-গুলোতে রিকোয়েস্ট বাতিল করার জন্য আমরা `AbortController` ব্যবহার করি। এর `controller.signal`-টি `fetch`-এ পাঠিয়ে দেওয়া হয় এবং প্রয়োজন হলে `controller.abort()` কল করলেই রিকোয়েস্টটি থেমে যায়।',
          },
          {
            kind: 'code',
            filename: 'abort-request.ts',
            language: 'typescript',
            caption: 'AbortController এবং টাইমআউট ব্যবহার করে ধীরগতির রিকোয়েস্ট নিরাপদে বাতিল করা।',
            code: `async function loadText(url: string, signal: AbortSignal): Promise<string> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.text();
}

async function run(): Promise<void> {
  const controller = new AbortController();
  // ৫ সেকেন্ডের মধ্যে কাজ না হলে রিকোয়েস্ট বাতিল করা হবে
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const text = await loadText("https://example.com/book.txt", controller.signal);
    console.log(text);
  } catch (error: unknown) {
    if (controller.signal.aborted) {
      console.log("সময় শেষ হওয়ায় অনুরোধটি বাতিল করা হয়েছে");
      return;
    }
    throw error;
  } finally {
    // কাজ শেষ বা এরর যাই হোক, টাইমারটি অবশ্যই পরিষ্কার করতে হবে
    clearTimeout(timer);
  }
}

run().catch((error: unknown) => console.error(error));`,
          },
          {
            kind: 'paragraph',
            text: '`finally` ব্লকে `clearTimeout(timer)` লেখাটি ভুলে যাবেন না। রিকোয়েস্ট যদি ১ সেকেন্ডেই সফল হয়ে যায়, তবে ওই টাইমারটি মুছে ফেলা দরকার যাতে অকারণে মেমরিতে ঝুলে না থাকে।',
          },
        ],
      },
      {
        id: 'async-composition-and-ordering',
        title: 'লুপের ভেতরে `async/await` ব্যবহারের সাধারণ ভুল',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অ্যারের `.forEach()` মেথডের ভেতরে কখনো `async` ফাংশন দেবেন না! কারণ `forEach` ভেতরের প্রমিসের জন্য অপেক্ষা করে না—ফলে আপনার কাজ শেষ হওয়ার আগেই পরের লাইনের কোড চলে যাবে এবং কোনো এরর হলে তাও ধরা পড়বে না। যদি কাজগুলো একটির পর একটি ক্রমানুসারে চালাতে চান তবে সাধারণ `for (const item of items)` লুপের ভেতরে `await` লিখুন। আর যদি একসঙ্গে চালাতে চান তবে `await Promise.all(items.map(...))` ব্যবহার করুন।',
          },
          {
            kind: 'list',
            items: [
              'একটির ফলাফলের ওপর পরের কাজ নির্ভর করলে `for...of` লুপ ও `await` ব্যবহার করুন।',
              'অল্প কিছু স্বাধীন কাজ দ্রুত শেষ করতে চাইলে `map` ও `Promise.all` ব্যবহার করুন।',
              'লোকাল `try/catch` ব্লকের ভেতরে প্রমিসের এরর ধরতে চাইলে রিটার্ন করার আগে অবশ্যই `return await promise` লিখুন।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      '`Promise<T>` কেবল সফল ফলাফলের টাইপ প্রকাশ করে; প্রতিটি `async` ফাংশনই একটি প্রমিস ফেরত দেয়।',
      '`Promise.all` সব কাজ একসঙ্গে চালায় কিন্তু একটি ব্যর্থ হলেই রিজেক্ট হয়; আংশিক ফলাফল দরকার হলে `Promise.allSettled` বেছে নিন।',
      '`forEach`-এ `async` কলব্যাক না দিয়ে `for...of` অথবা `Promise.all(items.map(...))` ব্যবহার করুন এবং `AbortSignal` দিয়ে রিকোয়েস্ট বাতিলের ব্যবস্থা রাখুন।',
    ],
    exercise: {
      title: 'একাধিক বইয়ের দাম একসঙ্গে এনে মোট দাম বের করুন',
      description: '`priceFor(id)` ফাংশনটি বইয়ের আইডি নিয়ে অ্যাসিনক্রোনাসভাবে দাম ফেরত দেয়। `totalPrice(ids)` ফাংশনটি লিখুন যা `Promise.all` ব্যবহার করে সব বইয়ের দাম একসঙ্গে আনবে এবং যোগফল ফেরত দেবে।',
      starterCode: `async function priceFor(id: string): Promise<number> {
  if (id === "b-1") return 420;
  if (id === "b-2") return 350;
  throw new Error("অচেনা বই: " + id);
}

// TODO: Promise.all ব্যবহার করে totalPrice ফাংশনটি সম্পন্ন করুন
async function totalPrice(ids: readonly string[]): Promise<number> {
  return 0;
}
`,
      solution: `async function priceFor(id: string): Promise<number> {
  if (id === "b-1") return 420;
  if (id === "b-2") return 350;
  throw new Error("অচেনা বই: " + id);
}

async function totalPrice(ids: readonly string[]): Promise<number> {
  const prices = await Promise.all(ids.map((id) => priceFor(id)));
  return prices.reduce((sum, price) => sum + price, 0);
}

totalPrice(["b-1", "b-2"])
  .then((total) => console.log(total)) // 770
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "দাম পাওয়া যায়নি");
  });`,
      explanation: '`ids.map((id) => priceFor(id))` প্রতিটি আইডির জন্য প্রমিস তৈরি করে, আর `await Promise.all(...)` সব প্রমিস সফল হলে সংখ্যার অ্যারে (`number[]`) ফেরত দেয়। এরপর `.reduce()` দিয়ে যোগফল বের করা হয়েছে।',
    },
    quiz: {
      question: '`Promise.all([p1, p2, p3])`-এ যদি `p2` প্রমিসটি রিজেক্ট (reject) হয়, তবে কী ঘটবে?',
      options: [
        'বাকি সফল ফলগুলোর সাথে শুধু দুই নম্বর জায়গায় `undefined` পাওয়া যাবে।',
        '`p1` এবং `p3`-এর চলমান নেটওয়ার্ক কাজ স্বয়ংক্রিয়ভাবে বাতিল (cancel) হয়ে যাবে।',
        'পুরো `Promise.all` সাথে সাথে রিজেক্ট হয়ে যাবে, তবে অন্য চলমান কাজগুলো নিজে থেকে বাতিল হবে না।',
        'সব কাজ শেষ না হওয়া পর্যন্ত কোনো এরর দেখা যাবে না।',
      ],
      answer: 2,
      explanation: '`Promise.all` যেকোনো একটি প্রমিস ব্যর্থ হলেই রিজেক্ট করে (fail-fast), কিন্তু অন্য প্রমিসগুলোকে থামানোর জন্য আলাদা `AbortController` ব্যবহার করতে হয়।',
    },
    references: [
      { label: 'MDN: Async Function', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function' },
      { label: 'MDN: Promise.all', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all' },
      { label: 'MDN: AbortController', url: 'https://developer.mozilla.org/docs/Web/API/AbortController' },
    ],
  },
  {
    id: 'errors-result',
    title: 'Error Handling ও Result Pattern',
    subtitle: 'অজানা এরর নিরাপদে ধরুন এবং প্রত্যাশিত ব্যর্থতাকে ফাংশনের রিটার্ন টাইপেই স্পষ্ট করে তুলুন।',
    part: 6,
    duration: 33,
    level: 'অ্যাডভান্সড',
    objectives: [
      '`catch (error: unknown)` ব্লকে নিরাপদে এররের ধরন পরীক্ষা করে বার্তা তৈরি করা।',
      '`Result<T, E>` ডিসক্রিমিনেটেড ইউনিয়ন ব্যবহার করে সফল মান ও প্রত্যাশিত এরর আলাদা করা।',
      '`switch` ও `never` দিয়ে সব ধরনের এরর কেস সামলানো (exhaustive checking) এবং কখন `throw` আর কখন `Result` ব্যবহার করবেন তা জানা।',
    ],
    sections: [
      {
        id: 'errors-unknown-exception-boundaries',
        title: 'কেন `catch` ব্লকে এররের টাইপ `unknown` হয়?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'জাভাস্ক্রিপ্টের একটি অদ্ভুত বৈশিষ্ট্য হলো: এখানে শুধু `throw new Error("...")` নয়, কেউ চাইলে একটি সাধারণ স্ট্রিং (`throw "ভুল"`), সংখ্যা বা `null`-ও ছুড়ে দিতে পারে! তাই `try/catch` ব্লকের `catch (error: unknown)` অংশে সরাসরি `error.message` লিখলে রানটাইমে কোড ক্র্যাশ করতে পারে।',
          },
          {
            kind: 'paragraph',
            text: 'এজন্য স্ট্রিক্ট টাইপস্ক্রিপ্টে ধরা পড়া এররকে `unknown` হিসেবে নেওয়া হয় এবং প্রথমে `error instanceof Error` দিয়ে পরীক্ষা করে তবেই `.message` পড়া হয়। এই কাজটুকু একটি ছোট `errorMessage` হেল্পার ফাংশনে রেখে দিলে পুরো প্রজেক্টে বারবার একই চেক লিখতে হয় না।',
          },
          {
            kind: 'code',
            filename: 'catch-unknown.ts',
            language: 'typescript',
            caption: 'catch ব্লকে unknown এররকে নিরাপদে পরীক্ষা করে মেসেজ বের করা।',
            code: `function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "একটি অজানা সমস্যা হয়েছে";
}

function parseJson(text: string): unknown {
  return JSON.parse(text);
}

try {
  const value = parseJson("{bad-json}");
  console.log(value);
} catch (error: unknown) {
  console.error(errorMessage(error));
}`,
          },
          {
            kind: 'paragraph',
            text: 'লক্ষ্য করুন, `parseJson`-এর রিটার্ন টাইপও আমরা `any`-র বদলে `unknown` রেখেছি—কারণ স্ট্রিংটি বৈধ JSON হলেও তার ভেতরে কী ডেটা আছে তা যাচাই না করে বলা সম্ভব নয়।',
          },
        ],
      },
      {
        id: 'errors-discriminated-result-values',
        title: '`Result<T, E>` প্যাটার্ন: যখন ব্যর্থতাও একটি স্বাভাবিক ফলাফল',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ব্যবহারকারী ফর্মে বইয়ের সংখ্যা লেখার সময় ভুল করে অক্ষর লিখেছেন কিংবা ৯৯টির বেশি বই চেয়েছেন—এটি কিন্তু কোনো অপ্রত্যাশিত সার্ভার ক্র্যাশ নয়, খুবই স্বাভাবিক ও প্রত্যাশিত একটি ঘটনা। অথচ সাধারণ ফাংশনে আপনি যদি `throw new Error(...)` করেন, তবে ফাংশনের রিটার্ন টাইপ (`: number`) দেখে বোঝার কোনো উপায় থাকে না যে ফাংশনটি কী কী কারণে ব্যর্থ হতে পারে!',
          },
          {
            kind: 'paragraph',
            text: 'এর সমাধান হলো `Result<T, E>` ডিসক্রিমিনেটেড ইউনিয়ন: হয় `{ ok: true, value: T }`, নয়তো `{ ok: false, error: E }`। এর সবচেয়ে বড় সুবিধা হলো: যিনি ফাংশনটি কল করবেন, তিনি `if (result.ok)` চেক না করে ভুল করেও `result.value` ব্যবহার করতে পারবেন না, আর কোড এডিটর নিজেই বলে দেবে কী কী ধরনের এরর (`QuantityError`) হতে পারে!',
          },
          {
            kind: 'code',
            filename: 'quantity-result.ts',
            language: 'typescript',
            caption: 'Result<T, E> প্যাটার্ন ব্যবহার করে ইনপুট ভ্যালিডেশনের সফলতা ও ব্যর্থতা প্রকাশ করা।',
            code: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

type QuantityError =
  | { kind: "invalid-format" }
  | { kind: "out-of-range"; min: number; max: number };

function parseQuantity(input: string): Result<number, QuantityError> {
  if (!/^[0-9]+$/.test(input)) {
    return { ok: false, error: { kind: "invalid-format" } };
  }
  const quantity = Number(input);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
    return { ok: false, error: { kind: "out-of-range", min: 1, max: 99 } };
  }
  return { ok: true, value: quantity };
}

const result = parseQuantity("12");
if (result.ok) {
  console.log("পরিমাণ:", result.value);
} else {
  console.log("ত্রুটির ধরন:", result.error.kind);
}`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, এখানে এরর হিসেবে শুধু একটা গড়পড়তা স্ট্রিং না পাঠিয়ে আমরা `{ kind: "out-of-range", min: 1, max: 99 }` অবজেক্ট পাঠিয়েছি, যাতে UI নিজের পছন্দমতো সুন্দর বাংলা মেসেজ তৈরি করে দেখাতে পারে।',
          },
        ],
      },
      {
        id: 'errors-exhaustive-error-messages',
        title: '`never` দিয়ে সব এরর কেস সামলানো নিশ্চিত করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'যখন আপনি `QuantityError`-এর প্রতিটি ধরনের জন্য ইউজারকে বাংলা বার্তা দেখাতে একটি `switch (error.kind)` লিখবেন, তখন কীভাবে নিশ্চিত হবেন যে কোনো কেস বাদ পড়েনি? `default` ব্লকে `const impossible: never = error;` লিখে রাখলে ভবিষ্যতে নতুন কোনো এরর ধরন যোগ করার সাথে সাথেই টাইপস্ক্রিপ্ট আপনাকে মনে করিয়ে দেবে সেই নতুন এররের মেসেজ লিখতে!',
          },
          {
            kind: 'code',
            filename: 'exhaustive-error-message.ts',
            language: 'typescript',
            caption: 'Exhaustive switch দিয়ে প্রতিটি সম্ভাব্য এররের জন্য বাংলা বার্তা তৈরি।',
            code: `type QuantityError =
  | { kind: "invalid-format" }
  | { kind: "out-of-range"; min: number; max: number };

function quantityMessage(error: QuantityError): string {
  switch (error.kind) {
    case "invalid-format":
      return "শুধু ইংরেজি পূর্ণসংখ্যার অঙ্ক লিখুন";
    case "out-of-range":
      return error.min + " থেকে " + error.max + "-এর মধ্যে সংখ্যা লিখুন";
    default: {
      const impossible: never = error;
      return impossible;
    }
  }
}

console.log(quantityMessage({ kind: "out-of-range", min: 1, max: 99 }));`,
          },
          {
            kind: 'paragraph',
            text: 'এই পদ্ধতিতে বিজনেস লজিক এবং ইউজার ইন্টারফেসের টেক্সট সুন্দরভাবে আলাদা থাকে। চাইলে একই এরর অবজেক্ট থেকে বাংলা বা ইংরেজি যেকোনো ভাষার মেসেজ দেখানো যায়।',
          },
        ],
      },
      {
        id: 'errors-result-and-exception-policy',
        title: 'কখন `Result` ব্যবহার করবেন আর কখন `throw`?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একটি সহজ নিয়ম মনে রাখুন: যে ব্যর্থতাগুলো স্বাভাবিকভাবেই ঘটতে পারে এবং কলারকে যেগুলোর জন্য আলাদা সিদ্ধান্ত নিতে হবে (যেমন ফর্ম ইনপুট ভুল হওয়া, আইটেম খুঁজে না পাওয়া, বা পারমিশন না থাকা)—সেগুলোর জন্য `Result<T, E>` চমৎকার। আর প্রোগ্রামিং বাগ বা সিস্টেম পর্যায়ের অপ্রত্যাশিত ক্র্যাশের জন্য সাধারণ `throw` এবং উপরের স্তরের এরর বাউন্ডারি বা লগার ব্যবহার করাই ভালো।',
          },
          {
            kind: 'callout',
            title: '`catch` ব্লকে নীরবে এরর গিলে ফেলবেন না',
            text: 'অনেক সময় ডেভেলপাররা `catch` ব্লকে কিছু না লিখে বা শুধু একটি ভুয়া ডিফল্ট মান রিটার্ন করে এরর চাপা দিয়ে দেন। এতে আসল বাগ খুঁজে পাওয়া দুঃসাধ্য হয়ে ওঠে। এরর ধরলে হয় সেটিকে অর্থবহ `Result`-এ রূপান্তর করুন, নয়তো লগ করে উপযুক্ত ব্যবস্থা নিন।',
          },
        ],
      },
    ],
    takeaways: [
      '`catch (error: unknown)` ব্লকে সব সময় `instanceof Error` বা `typeof` চেক করে তবেই এররের তথ্য পড়ুন।',
      '`Result<T, E>` প্রত্যাশিত ব্যর্থতাকে ফাংশন সিগনেচারের অংশ করে তোলে, ফলে এরর চেক করতে ভুলে যাওয়ার সুযোগ থাকে না।',
      '`switch`-এর `default` শাখায় `never` চেক রাখলে নতুন এরর কেস যোগ হওয়ার সাথে সাথে কম্পাইলার সতর্ক করে দেয়।',
    ],
    exercise: {
      title: 'নিরাপদ ভাগের `divide` ফাংশন লিখুন (`Result` দিয়ে)',
      description: 'দুটি সংখ্যা ভাগ করার জন্য `divide(a, b)` ফাংশন লিখুন যা `Result<number, DivideError>` ফেরত দেবে। ইনপুট যদি সসীম সংখ্যা না হয় (`!Number.isFinite`), ভাজক যদি `0` হয়, কিংবা ভাগের ফলাফল যদি অসীম হয়ে যায়—প্রতিটির জন্য আলাদা এরর কোড ফেরত দিন।',
      starterCode: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };
type DivideError = "non-finite-input" | "division-by-zero" | "non-finite-result";

// TODO: divide ফাংশনটি সম্পন্ন করুন
function divide(a: number, b: number): Result<number, DivideError> {
  return { ok: true, value: a / b };
}
`,
      solution: `type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };
type DivideError = "non-finite-input" | "division-by-zero" | "non-finite-result";

function divide(a: number, b: number): Result<number, DivideError> {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, error: "non-finite-input" };
  }
  if (b === 0) {
    return { ok: false, error: "division-by-zero" };
  }
  const value = a / b;
  if (!Number.isFinite(value)) {
    return { ok: false, error: "non-finite-result" };
  }
  return { ok: true, value };
}

const result = divide(10, 2);
if (result.ok) {
  console.log(result.value.toFixed(2));
} else {
  console.log(result.error);
}`,
      explanation: 'জাভাস্ক্রিপ্টে `10 / 0` কোনো এরর না ছুড়ে `Infinity` দেয় এবং `NaN`-ও `number` টাইপের মধ্যেই পড়ে। তাই ইনপুট, ভাজক `0` হওয়া এবং চূড়ান্ত ফল—তিনটিই পরীক্ষা করে নিরাপদ `Result` ফেরত দেওয়া হয়েছে।',
    },
    quiz: {
      question: '`Result<T, E>` রিটার্ন করা ফাংশন থেকে নিরাপদে `value` পড়ার সঠিক উপায় কোনটি?',
      options: [
        'আগে `if (result.ok)` দিয়ে সফল শাখা নিশ্চিত করে তারপর `result.value` পড়া।',
        'ফলাফলটিকে জোর করে `as { value: T }` করে নেওয়া।',
        'এরর শাখা উপেক্ষা করে সরাসরি `result.value` পড়া।',
        'ধরে নেওয়া যে `Result` লিখলে রানটাইমে আর কোনোদিন এরর হবে না।',
      ],
      answer: 0,
      explanation: '`result.ok` ডিসক্রিমিন্যান্ট প্রপার্টিটি পরীক্ষা করলে টাইপস্ক্রিপ্ট নিজে থেকেই নিশ্চিত হয় যে এই শাখায় `value` মজুত আছে।',
    },
    references: [
      { label: 'TypeScript Handbook: Discriminated Unions', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions' },
      { label: 'TypeScript Handbook: Exhaustiveness Checking', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking' },
      { label: 'MDN: Try Catch', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch' },
    ],
  },
  {
    id: 'runtime-validation',
    title: 'Runtime Validation ও Data Parsing',
    subtitle: 'API, ফর্ম বা LocalStorage থেকে আসা অজানা ডেটাকে পরীক্ষা করে নিরাপদ টাইপে রূপান্তর করুন।',
    part: 6,
    duration: 36,
    level: 'অ্যাডভান্সড',
    objectives: [
      'কেন `JSON.parse(text) as Book` লেখা বিপজ্জনক এবং কেন বাইরের ডেটাকে শুরুতে `unknown` ধরা উচিত তা বোঝা।',
      'Type guard (`value is Book`) লিখে অবজেক্ট এবং অ্যারের প্রতিটি প্রপার্টি রানটাইমে যাচাই করা।',
      'শুধু হ্যাঁ/না না বলে পার্সার ফাংশন দিয়ে ডেটা পরিষ্কার (trim/normalize) করা ও সুনির্দিষ্ট এরর পাথ ফেরত দেওয়া।',
    ],
    sections: [
      {
        id: 'validation-untrusted-data-boundaries',
        title: 'বাইরের ডেটাকে কখনো চোখ বন্ধ করে বিশ্বাস করবেন না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক নতুন টাইপস্ক্রিপ্ট ডেভেলপার মনে করেন: `const book = JSON.parse(raw) as Book` লিখলেই বোধহয় ডেটাটি নিরাপদ `Book` হয়ে গেল! আসলে তা মোটেও নয়। `as Book` লেখার মানে হলো আপনি কম্পাইলারকে বলছেন: "তুমি কিছু চেক কোরো না, আমি গ্যারান্টি দিচ্ছি এটা `Book`।" কিন্তু ব্যাকএন্ড সার্ভার যদি কোনো কারণে `pages: "একশত"` পাঠায় বা `title` প্রপার্টি না পাঠায়, তবে রানটাইমে অ্যাপ ক্র্যাশ করবে!',
          },
          {
            kind: 'paragraph',
            text: 'এজন্য অ্যাপের সীমানায় (trust boundary)—যেমন API রেসপন্স, `localStorage`, URL কুয়েরি বা ফর্ম ইনপুট—সব ডেটাকে প্রথমে `unknown` হিসেবে গ্রহণ করতে হয়। এরপর রানটাইমে আসল জাভাস্ক্রিপ্ট চেক চালিয়ে নিশ্চিত হতে হয় ডেটার গঠন সত্যিই আমাদের প্রত্যাশিত টাইপের সাথে মিলছে কি না।',
          },
          {
            kind: 'callout',
            title: 'JSON বৈধ হওয়া আর ডেটা সঠিক হওয়া এক কথা নয়',
            text: '`JSON.parse()` কেবল পরীক্ষা করে টেক্সটটিতে কমা বা কোটেশন ঠিক আছে কি না। কিন্তু সেই JSON-এর ভেতরে বইয়ের নাম আছে কি না বা পৃষ্ঠা সংখ্যা ধনাত্মক কি না—সেটি পরীক্ষা করার দায়িত্ব আপনার ভ্যালিডেটর বা পার্সারের।',
          },
        ],
      },
      {
        id: 'validation-manual-object-array-guards',
        title: 'নিজের হাতে নিখুঁত Type Guard (`value is Book`) লেখা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কোনো `unknown` মান আসলেই `Book` কি না তা পরীক্ষা করার জন্য আমরা একটি Type Guard ফাংশন লিখতে পারি, যার রিটার্ন টাইপ হবে `value is Book`। তবে সাবধান: কম্পাইলার আপনার এই ফাংশনের ভেতরের লজিক অন্ধভাবে বিশ্বাস করবে! তাই প্রথমেই চেক করতে হবে মানটি আসল অবজেক্ট কি না (`typeof value === "object" && value !== null && !Array.isArray(value)`)। এরপর একে একে প্রতিটি প্রপার্টির টাইপ ও শর্ত যাচাই করতে হবে।',
          },
          {
            kind: 'code',
            filename: 'manual-book-guard.ts',
            language: 'typescript',
            caption: 'অবজেক্ট এবং অ্যারের প্রতিটি উপাদান রানটাইমে যাচাই করার Type Guard।',
            code: `type Book = { id: string; title: string; pages: number };

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  return "id" in value && typeof value.id === "string" && value.id.trim() !== ""
    && "title" in value && typeof value.title === "string" && value.title.trim() !== ""
    && "pages" in value && typeof value.pages === "number"
    && Number.isSafeInteger(value.pages) && value.pages > 0;
}

function isBookArray(value: unknown): value is Book[] {
  return Array.isArray(value) && value.every((item: unknown) => isBook(item));
}

const input: unknown = JSON.parse(
  '[{"id":"b-1","title":"টাইপের সীমানা","pages":160}]',
);
if (isBookArray(input)) {
  console.log(input.map((book) => book.title));
} else {
  console.log("বইয়ের তালিকা সঠিক নয়");
}`,
          },
          {
            kind: 'paragraph',
            text: 'খেয়াল করুন, `isBookArray`-তে আমরা শুধু প্রথম উপাদানটি দেখে থেমে যাইনি—`value.every(...)` দিয়ে তালিকার প্রতিটি উপাদানই বৈধ `Book` কি না তা পরীক্ষা করেছি।',
          },
        ],
      },
      {
        id: 'validation-parsing-normalization-errors',
        title: 'Type Guard-এর চেয়েও ভালো: Parser ফাংশন ("Parse, don’t just validate")',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সাধারণ Type Guard শুধু `true` বা `false` বলে। কিন্তু ডেটা ভুল হলে ঠিক কোন প্রপার্টিতে (`$.pages` নাকি `$.title`) কেন ভুল হয়েছে তা জানতে এবং নামের দুপাশের বাড়তি স্পেস কেটে (`trim()`) পরিষ্কার নতুন অবজেক্ট তৈরি করতে Parser ফাংশন অনেক বেশি কার্যকর! নিচের `parseBook` ফাংশনটি দেখুন—এটি সফল হলে শুধুমাত্র অনুমোদিত প্রপার্টিগুলো নিয়ে একটি ঝকঝকে নতুন `Book` অবজেক্ট ফেরত দেয়, আর ব্যর্থ হলে ভুল প্রপার্টির পাথ ও বাংলা মেসেজ জানায়।',
          },
          {
            kind: 'code',
            filename: 'book-parser.ts',
            language: 'typescript',
            caption: 'ডেটা যাচাই, স্পেস পরিষ্কার (trim) এবং সুনির্দিষ্ট এরর পাথসহ একটি পূর্ণাঙ্গ পার্সার।',
            code: `type Book = { id: string; title: string; pages: number };
type Issue = { path: string; message: string };
type Parsed<T> = { ok: true; value: T } | { ok: false; error: Issue };

function parseBook(value: unknown): Parsed<Book> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { ok: false, error: { path: "$", message: "বইয়ের অবজেক্ট প্রয়োজন" } };
  }
  if (!("id" in value) || typeof value.id !== "string" || value.id.trim() === "") {
    return { ok: false, error: { path: "$.id", message: "বৈধ আইডি প্রয়োজন" } };
  }
  if (!("title" in value) || typeof value.title !== "string" || value.title.trim() === "") {
    return { ok: false, error: { path: "$.title", message: "বইয়ের নাম প্রয়োজন" } };
  }
  if (!("pages" in value) || typeof value.pages !== "number"
    || !Number.isSafeInteger(value.pages) || value.pages <= 0) {
    return { ok: false, error: { path: "$.pages", message: "ধনাত্মক পূর্ণসংখ্যা প্রয়োজন" } };
  }
  return {
    ok: true,
    value: { id: value.id.trim(), title: value.title.trim(), pages: value.pages },
  };
}

const result = parseBook({ id: " b-1 ", title: " TypeScript ", pages: 160 });
if (result.ok) console.log(result.value);
else console.log(result.error.path, result.error.message);`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে নতুন অবজেক্ট তৈরি করার ফলে ইনপুট JSON-এ যদি অচেনা বা অপ্রয়োজনীয় বাড়তি কোনো প্রপার্টি থেকেও থাকে, তা আমাদের অ্যাপের ভেতরের মডেলে ঢুকতে পারছে না।',
          },
        ],
      },
      {
        id: 'validation-schema-maintenance-and-tests',
        title: 'বড় প্রজেক্টে Schema ও টেস্ট রক্ষণাবেক্ষণ',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ছোট প্রজেক্টে হাতে লেখা পার্সার খুবই হালকা এবং কোনো বাড়তি ডিপেন্ডেন্সি ছাড়াই কাজ করে। আর প্রজেক্টে যদি অনেকগুলো বড় ফর্ম বা API রেসপন্স থাকে, তবে অনেকে Zod বা Valibot-এর মতো স্কিমা লাইব্রেরিও ব্যবহার করেন—যেখানে স্কিমা থেকেই টাইপস্ক্রিপ্ট টাইপ (`z.infer`) এবং রানটাইম পার্সার (`safeParse`) একসাথে পাওয়া যায়। আপনি হাতে লেখেন বা লাইব্রেরি ব্যবহার করেন—মূল নীতি একই: বাইরের ডেটাকে আগে সীমানায় পার্স করুন, তারপর অ্যাপের ভেতরে প্রবেশ করান।',
          },
          {
            kind: 'list',
            items: [
              'সব সময় `null`, অ্যারে, মিসিং প্রপার্টি, খালি স্ট্রিং এবং `NaN`/ঋণাত্মক সংখ্যার মতো এজ-কেস (edge cases) দিয়ে পার্সার টেস্ট করুন।',
              'ইনপুট ডেটায় অচেনা প্রপার্টি থাকলে তা বাদ দেবেন নাকি এরর দেবেন, সেই নীতি শুরুতেই স্পষ্ট রাখুন।',
              'পার্সারের ভেতরে `as Book` না লিখে প্রতিটি ফিল্ড চেক করে নতুন অবজেক্ট রিটার্ন করুন, যাতে কম্পাইলার নিজেই টাইপ মিলিয়ে দেখে।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'API, ফর্ম বা স্টোরেজ থেকে আসা ডেটাকে প্রথমে `unknown` ধরুন; শুধু `as T` লিখলে রানটাইমে কোনো নিরাপত্তা পাওয়া যায় না।',
      'জাভাস্ক্রিপ্টে `typeof null === "object"`, তাই অবজেক্ট চেক করার সময় অবশ্যই `value !== null && !Array.isArray(value)` দেখে নিন।',
      'ভালো পার্সার ফাংশন ডেটা যাচাইয়ের পাশাপাশি অপ্রয়োজনীয় প্রপার্টি ছেঁটে ফেলে এবং ভুল হলে সুনির্দিষ্ট এরর মেসেজ দেয়।',
    ],
    exercise: {
      title: '`unknown` ইনপুট থেকে `Reader` প্রোফাইল পার্স করুন',
      description: 'এমন একটি `parseReader(input: unknown)` ফাংশন লিখুন যা পরীক্ষা করবে ইনপুটটি একটি অবজেক্ট কি না, তাতে বৈধ `name: string` (যা খালি স্ট্রিং নয়) এবং `newsletter: boolean` আছে কি না। সফল হলে নামের দুপাশের স্পেস কেটে (`trim`) নতুন `Reader` অবজেক্ট ফেরত দিন, আর ব্যর্থ হলে বাংলা এরর বার্তাসহ `{ ok: false, error: ... }` ফেরত দিন।',
      starterCode: `type Reader = { name: string; newsletter: boolean };
type Parsed<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

// TODO: parseReader ফাংশনটি সম্পন্ন করুন
function parseReader(input: unknown): Parsed<Reader> {
  return { ok: false, error: "এখনো সম্পন্ন হয়নি" };
}
`,
      solution: `type Reader = { name: string; newsletter: boolean };
type Parsed<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function parseReader(input: unknown): Parsed<Reader> {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, error: "অবজেক্ট প্রয়োজন" };
  }
  if (!("name" in input) || typeof input.name !== "string" || input.name.trim() === "") {
    return { ok: false, error: "নাম খালি রাখা যাবে না" };
  }
  if (!("newsletter" in input) || typeof input.newsletter !== "boolean") {
    return { ok: false, error: "newsletter অবশ্যই boolean হতে হবে" };
  }
  return {
    ok: true,
    value: { name: input.name.trim(), newsletter: input.newsletter },
  };
}

const result = parseReader({ name: " নাবিলা ", newsletter: false, extra: 123 });
if (result.ok) console.log(result.value);
else console.log(result.error);`,
      explanation: 'এখানে `newsletter` ফিল্ডটি `typeof input.newsletter === "boolean"` দিয়ে চেক করা হয়েছে, যাতে `false` মানটিও বৈধ হিসেবে গৃহীত হয়। আর রিটার্ন করার সময় শুধু `name` ও `newsletter` নিয়ে নতুন অবজেক্ট তৈরি করায় অতিরিক্ত `extra: 123` প্রপার্টিটি বাদ পড়ে গেছে।',
    },
    quiz: {
      question: 'যদি কোনো ফাংশনে শুধু `return JSON.parse(raw) as T` লেখা থাকে, তবে আসলে কী ঘটে?',
      options: [
        'সার্ভার থেকে আসা প্রতিটি প্রপার্টি রানটাইমে স্বয়ংক্রিয়ভাবে যাচাই হয়।',
        'কম্পাইলার কোনো প্রশ্ন ছাড়াই টাইপটি মেনে নেয়, কিন্তু রানটাইমে ডেটার গঠন আদৌ পরীক্ষা করা হয় না।',
        'ভুল টাইপের ডেটা স্বয়ংক্রিয়ভাবে সঠিক টাইপে রূপান্তরিত হয়ে যায়।',
        'JSON থেকে সব অচেনা প্রপার্টি মুছে ফেলা হয়।',
      ],
      answer: 1,
      explanation: '`as T` কেবল কম্পাইল-টাইম assertion। রানটাইমে আসল ডেটা যাচাই করতে হলে অবশ্যই গার্ড বা পার্সার ফাংশন চালাতে হবে।',
    },
    references: [
      { label: 'TypeScript Handbook: Type Predicates', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates' },
      { label: 'MDN: JSON.parse', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse' },
      { label: 'Zod Official Docs: Basic Usage (Optional)', url: 'https://zod.dev/basics' },
    ],
  },
  {
    id: 'typed-api-client',
    title: 'টাইপ-নিরাপদ API Client তৈরি',
    subtitle: 'HTTP স্ট্যাটাস, JSON চেক, ডিকোডার এবং রিকোয়েস্ট ক্যান্সেলেশন মিলিয়ে একটি নির্ভরযোগ্য নেটওয়ার্ক লেয়ার গড়ে তুলুন।',
    part: 6,
    duration: 40,
    level: 'অ্যাডভান্সড',
    objectives: [
      '`fetchJson<T>`-এ অন্ধ `as T` না লিখে ডিকোডার ফাংশনের (`Decoder<T>`) মাধ্যমে সত্যিকারের টাইপ-নিরাপত্তা নিশ্চিত করা।',
      'HTTP স্ট্যাটাস কোড (`response.ok`), কনটেন্ট-টাইপ হেডার এবং JSON পার্সিং ধাপে ধাপে সামলানো।',
      'নিরাপদ URL তৈরি (`encodeURIComponent`) ও `AbortSignal`-সহ এন্ডপয়েন্ট র‍্যাপার ফাংশন লেখা।',
    ],
    sections: [
      {
        id: 'api-decoder-driven-contracts',
        title: 'কেন সাধারণ `fetch<T>(url)` আসলে নিরাপদ নয়?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক টিউটোরিয়ালে দেখা যায় `async function get<T>(url: string): Promise<T> { const res = await fetch(url); return res.json() as Promise<T>; }`। এটি দেখতে খুব আকর্ষণীয় হলেও এখানে মারাত্মক একটি ফাঁক আছে: যিনি ফাংশনটি কল করছেন তিনি কোণ বন্ধনীতে যা খুশি লিখতে পারেন (`get<Book>(...)`), আর রেসপন্সে সার্ভার যা-ই পাঠাক না কেন সেটি কোনো চেক ছাড়াই `Book` সেজে অ্যাপের ভেতরে ঢুকে পড়বে!',
          },
          {
            kind: 'paragraph',
            text: 'সত্যিকারের টাইপ-নিরাপদ API ক্লায়েন্ট বানানোর রহস্য হলো: `getJson` ফাংশনে দ্বিতীয় আর্গুমেন্ট হিসেবে একটি `decode: (value: unknown) => T` ফাংশন নেওয়া। তখন `T` আর কলারের মনগড়া ইচ্ছার ওপর নির্ভর করে না—বরং ডিকোডার ফাংশনটি রানটাইমে ডেটা যাচাই করে যে টাইপ ফেরত দেয়, সেটিই স্বয়ংক্রিয়ভাবে `getJson`-এর রিটার্ন টাইপ হয়ে যায়!',
          },
          {
            kind: 'callout',
            title: 'একটি API কলের ৪টি আলাদা ধাপ',
            text: 'নেটওয়ার্ক রিকোয়েস্ট সফল হওয়া মানেই ডেটা পাওয়া নয়। পরপর ৪টি ধাপ সফল হতে হয়: ১. নেটওয়ার্ক সংযোগ, ২. HTTP স্ট্যাটাস (`200-299`), ৩. বৈধ JSON সিনট্যাক্স, এবং ৪. আমাদের ডিকোডারের স্কিমা যাচাই। ভালো API ক্লায়েন্ট প্রতিটি ধাপ আলাদাভাবে সামলায়।',
          },
        ],
      },
      {
        id: 'api-http-status-and-json-body',
        title: 'ধাপে ধাপে HTTP স্ট্যাটাস ও JSON রেসপন্স চেক করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, সার্ভার যদি `404 Not Found` বা `500 Internal Server Error` দেয়, তবুও কিন্তু `fetch()` প্রমিস রিজেক্ট করে না! তাই JSON পড়ার আগেই `if (!response.ok)` পরীক্ষা করতে হবে। আবার অনেক সময় সার্ভার ভুল করে JSON-এর বদলে HTML এরর পেজ পাঠিয়ে দেয়—তাই `content-type` হেডারে আসলেই JSON লেখা আছে কি না তা দেখে নেওয়া খুবই বুদ্ধিমানের কাজ।',
          },
          {
            kind: 'code',
            filename: 'json-client.ts',
            language: 'typescript',
            caption: 'HTTP স্ট্যাটাস, কনটেন্ট-টাইপ এবং ডিকোডারসহ একটি পুনর্ব্যবহারযোগ্য getJson ফাংশন।',
            code: `export type Decoder<T> = (value: unknown) => T;

export class HttpError extends Error {
  readonly status: number;
  constructor(status: number) {
    super("HTTP " + status);
    this.name = "HttpError";
    this.status = status;
  }
}

export async function getJson<T>(
  url: string,
  decode: Decoder<T>,
  signal?: AbortSignal,
): Promise<T> {
  const options: RequestInit = { headers: { Accept: "application/json" } };
  if (signal !== undefined) options.signal = signal;

  const response = await fetch(url, options);
  if (!response.ok) throw new HttpError(response.status);
  if (response.status === 204) throw new Error("এই endpoint-এ JSON body প্রয়োজন");

  const header = response.headers.get("content-type") ?? "";
  const mime = header.split(";")[0]?.trim().toLowerCase() ?? "";
  const isJson = mime === "application/json"
    || (mime.startsWith("application/") && mime.endsWith("+json"));
  if (!isJson) throw new Error("Response-এর content type JSON নয়");

  const raw: unknown = await response.json();
  return decode(raw);
}`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, `response.json()`-এর ফলাফলকে আমরা `raw: unknown` হিসেবে নিয়েছি এবং শেষে `decode(raw)` কল করেছি। আর `HttpError` নামে আলাদা ক্লাস বানানোর ফলে কলার সহজেই `error instanceof HttpError` চেক করে স্ট্যাটাস কোড (`404` নাকি `500`) অনুযায়ী ব্যবস্থা নিতে পারবেন।',
          },
        ],
      },
      {
        id: 'api-explicit-book-decoder',
        title: 'বইয়ের ডেটার জন্য একটি পরিষ্কার Decoder লেখা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এবার আমরা আমাদের আগের পাঠের অভিজ্ঞতা কাজে লাগিয়ে `decodeBook` ফাংশনটি লিখব। এটি `unknown` ইনপুট নিয়ে প্রতিটি প্রপার্টি পরীক্ষা করবে—সব ঠিক থাকলে `Book` অবজেক্ট রিটার্ন করবে, আর কোনো প্রপার্টিতে গরমিল থাকলে স্পষ্ট মেসেজসহ এরর ছুড়ে দেবে।',
          },
          {
            kind: 'code',
            filename: 'book-decoder.ts',
            language: 'typescript',
            caption: 'সার্ভারের unknown JSON থেকে নিরাপদ Book ডোমেইন অবজেক্ট তৈরির ডিকোডার।',
            code: `export type Book = { readonly id: string; title: string; pages: number };

export function decodeBook(value: unknown): Book {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("$: বইয়ের অবজেক্ট প্রয়োজন");
  }
  if (!("id" in value) || typeof value.id !== "string"
    || !/^[A-Za-z0-9_-]+$/.test(value.id)) {
    throw new Error("$.id: আইডির ফরম্যাট সঠিক নয়");
  }
  if (!("title" in value) || typeof value.title !== "string" || value.title.trim() === "") {
    throw new Error("$.title: বইয়ের নাম খালি রাখা যাবে না");
  }
  if (!("pages" in value) || typeof value.pages !== "number"
    || !Number.isSafeInteger(value.pages) || value.pages <= 0) {
    throw new Error("$.pages: ধনাত্মক পূর্ণসংখ্যা প্রয়োজন");
  }
  return { id: value.id, title: value.title.trim(), pages: value.pages };
}`,
          },
          {
            kind: 'paragraph',
            text: 'এই ডিকোডারটিতে কোনো `as Book` লেখার দরকার হয়নি—আমাদের `if` চেকগুলো দেখেই টাইপস্ক্রিপ্ট শতভাগ নিশ্চিত হয়ে গেছে যে রিটার্ন করা অবজেক্টটি একটি বৈধ `Book`!',
          },
        ],
      },
      {
        id: 'api-endpoint-wrapper-and-cancellation',
        title: 'সবকিছু মিলিয়ে সম্পূর্ণ Endpoint Wrapper (`fetchBook`)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'UI কম্পোনেন্টের ভেতরে বারবার ইউআরএল বানানো বা ডিকোডার পাস করার চেয়ে প্রতিটি API এন্ডপয়েন্টের জন্য `fetchBook(id, signal)`-এর মতো একটি ছোট র‍্যাপার ফাংশন তৈরি করা সবচেয়ে ভালো অভ্যাস। এখানে আইডিতে কোনো অবৈধ অক্ষর আছে কি না তা শুরুতেই চেক করা হয়েছে এবং `encodeURIComponent(id)` দিয়ে নিরাপদ ইউআরএল বানানো হয়েছে।',
          },
          {
            kind: 'code',
            filename: 'books-client.ts',
            language: 'typescript',
            caption: 'getJson এবং decodeBook একত্রে ব্যবহার করে পূর্ণাঙ্গ ও নিরাপদ API কল।',
            code: `import { getJson, HttpError } from "./json-client.js";
import { decodeBook } from "./book-decoder.js";
import type { Book } from "./book-decoder.js";

function fetchBook(id: string, signal?: AbortSignal): Promise<Book> {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) {
    return Promise.reject(new Error("বইয়ের আইডিতে অননুমোদিত অক্ষর রয়েছে"));
  }
  const url = new URL("books/" + encodeURIComponent(id), "https://api.example.com/v1/");
  return getJson(url.toString(), decodeBook, signal);
}

async function showBook(): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const book = await fetchBook("b-1", controller.signal);
    console.log(book.title, book.pages);
  } catch (error: unknown) {
    if (controller.signal.aborted) {
      console.log("অনুরোধ বাতিল হয়েছে");
    } else if (error instanceof HttpError) {
      console.log("সার্ভারের স্ট্যাটাস:", error.status);
    } else {
      console.error(error instanceof Error ? error.message : "অজানা সমস্যা");
    }
  } finally {
    clearTimeout(timer);
  }
}

showBook().catch((error: unknown) => console.error(error));`,
          },
          {
            kind: 'callout',
            title: 'টেস্ট করার সময় শুধু সফল কেস নয়, ব্যর্থতাও টেস্ট করুন',
            text: 'আপনার API ক্লায়েন্ট টেস্ট করার সময় মক রেসপন্সে শুধু সঠিক `Book` না দিয়ে `404`, `500`, ভুল JSON, এবং ভুল স্কিমার ডেটা দিয়েও পরীক্ষা করুন—যাতে নিশ্চিত হওয়া যায় প্রতিটি ব্যর্থতাই আপনার কোড সুন্দরভাবে সামলাতে পারছে।',
          },
        ],
      },
    ],
    takeaways: [
      'Generic API ক্লায়েন্টে `T` সব সময় একটি রানটাইম ডিকোডার ফাংশনের (`(value: unknown) => T`) আউটপুট থেকে আসা উচিত।',
      '`fetch` ৪xx বা ৫xx স্ট্যাটাসে নিজে থেকে এরর ছোড়ে না, তাই JSON পড়ার আগেই `response.ok` এবং `content-type` পরীক্ষা করুন।',
      'URL পাথে ডাইনামিক আইডি বসানোর সময় ফরম্যাট চেক ও `encodeURIComponent` ব্যবহার করুন এবং `AbortSignal` সমর্থন রাখুন।',
    ],
    exercise: {
      title: 'কোনো JSON বডি ছাড়া `DELETE` এন্ডপয়েন্ট ক্লায়েন্ট লিখুন',
      description: 'বুকমার্ক মুছে ফেলার একটি `DELETE` এন্ডপয়েন্ট সফল হলে সাধারণত `204 No Content` (কোনো JSON বডি ছাড়া) ফেরত দেয়। আইডির ফরম্যাট চেক, নিরাপদ URL, `response.ok` পরীক্ষা এবং ঐচ্ছিক `AbortSignal` সমর্থনসহ `deleteBookmark(id, signal)` ফাংশনটি লিখুন যা `Promise<void>` ফেরত দেবে।',
      starterCode: `async function deleteBookmark(id: string, signal?: AbortSignal): Promise<void> {
  // TODO: আইডি যাচাই করুন, DELETE রিকোয়েস্ট পাঠান এবং response.ok পরীক্ষা করুন
}
`,
      solution: `async function deleteBookmark(id: string, signal?: AbortSignal): Promise<void> {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) {
    throw new Error("Bookmark আইডি সঠিক নয়");
  }
  const url = new URL(
    "bookmarks/" + encodeURIComponent(id),
    "https://api.example.com/v1/",
  );
  const options: RequestInit = { method: "DELETE" };
  if (signal !== undefined) options.signal = signal;
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("Bookmark মুছতে ব্যর্থ: HTTP " + response.status);
  }
}

deleteBookmark("bookmark-1")
  .then(() => console.log("Bookmark মুছে গেছে"))
  .catch((error: unknown) => console.error(error));`,
      explanation: 'যেহেতু `DELETE` এন্ডপয়েন্টটি কোনো JSON বডি ফেরত দেয় না, তাই এখানে অযথা `response.json()` কল করা হয়নি। কেবল `response.ok` পরীক্ষা করেই সফলভাবে `Promise<void>` সম্পন্ন করা হয়েছে।',
    },
    quiz: {
      question: 'একটি সত্যিকারের টাইপ-নিরাপদ JSON API ক্লায়েন্টে Generic টাইপ `T`-এর সবচেয়ে নির্ভরযোগ্য উৎস কোনটি?',
      options: [
        'ফাংশন কলের সময় কোণ বন্ধনীতে কলারের ইচ্ছেমতো লেখা টাইপ।',
        'সার্ভার রেসপন্সকে সরাসরি `any` হিসেবে রিটার্ন করা।',
        '`unknown` রেসপন্স যাচাই করে এমন একটি ডিকোডার ফাংশনের (`Decoder<T>`) রিটার্ন টাইপ।',
        '`response.ok` সত্য হলেই যেকোনো টাইপ সঠিক ধরে নেওয়া।',
      ],
      answer: 2,
      explanation: 'ডিকোডার ফাংশন রানটাইমে ডেটা পরীক্ষা করে `T` ফেরত দেয়, ফলে কম্পাইল-টাইমের টাইপ এবং রানটাইমের বাস্তব ডেটার মধ্যে কোনো অমিল থাকে না।',
    },
    references: [
      { label: 'MDN: Using the Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
      { label: 'MDN: Response.json', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Response/json' },
      { label: 'TypeScript Handbook: Generics', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
    ],
  },
  {
    id: 'collections-immutability',
    title: 'Collection ও Immutability',
    subtitle: 'কাজের ধরন বুঝে Array, Map বা Set বেছে নিন এবং মূল ডেটা নষ্ট না করে নিরাপদে স্টেট আপডেট করুন।',
    part: 6,
    duration: 35,
    level: 'অ্যাডভান্সড',
    objectives: [
      'কখন `Array`, কখন `Record`, কখন `Map` আর কখন `Set` ব্যবহার করবেন তা কাজের ধরন অনুযায়ী নির্বাচন করা।',
      '`ReadonlyArray`, `ReadonlyMap` ও `ReadonlySet` কীভাবে কাজ করে এবং এদের সীমা কোথায় তা বোঝা।',
      'Structural sharing দিয়ে অপরিবর্তনীয়ভাবে (immutably) নেস্টেড স্টেট আপডেট করা এবং `Object.freeze`-এর আচরণ জানা।',
    ],
    sections: [
      {
        id: 'collections-selecting-data-structures',
        title: 'Array, Map নাকি Set: কোন কাজের জন্য কোনটি সেরা?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেকেই অভ্যাসবশত সব ডেটাই সাধারণ অ্যারে বা অবজেক্টে রাখেন। কিন্তু কাজের ধরন অনুযায়ী সঠিক কালেকশন বেছে নিলে কোড অনেক দ্রুত ও পরিষ্কার হয়: ১. ক্রম বজায় রেখে তালিকা দেখাতে `Array`, ২. আইডি বা কি দিয়ে দ্রুত খুঁজতে এবং যেকোনো টাইপের কি ব্যবহার করতে `Map<K, V>`, আর ৩. কোনো ডুপ্লিকেট ছাড়া স্বতন্ত্র মানের তালিকা রাখতে (যেমন কোন কোন বই বুকমার্ক করা আছে) `Set<T>` ব্যবহার করুন।',
          },
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, `Map.get(key)` কিন্তু সব সময় `V | undefined` ফেরত দেয়, কারণ আপনার খোঁজা আইডিটি ম্যাপে নাও থাকতে পারে! তাই মান ব্যবহারের আগে `if (book !== undefined)` দিয়ে চেক করে নেওয়া ভালো।',
          },
          {
            kind: 'code',
            filename: 'indexed-collections.ts',
            language: 'typescript',
            caption: 'দ্রুত খোঁজার জন্য Map এবং ডুপ্লিকেট এড়াতে Set-এর ব্যবহার।',
            code: `type Book = { readonly id: string; readonly title: string };
const books: readonly Book[] = [
  { id: "b-1", title: "Collection" },
  { id: "b-2", title: "Immutability" },
];

// বইয়ের তালিকা থেকে id অনুযায়ী দ্রুত খোঁজার Map তৈরি
const byId = new Map<string, Book>(
  books.map((book) => [book.id, book] as const),
);

const book = byId.get("b-1");
if (book !== undefined) {
  console.log(book.title);
}

// Set নিজে থেকেই ডুপ্লিকেট "b-1" বাদ দিয়ে দেবে
const visited = new Set<string>(["b-1", "b-1", "b-2"]);
console.log(visited.size); // 2`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে `books.map((book) => [book.id, book] as const)` লেখার কারণে প্রতিটি জোড়া `[string, Book]` টিউপল হয়েছে, যা `new Map(...)` সুন্দরভাবে গ্রহণ করেছে।',
          },
        ],
      },
      {
        id: 'collections-readonly-reference-views',
        title: '`ReadonlyMap` ও `ReadonlySet`: শুধু পড়ার অনুমতি দেওয়া',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনি যখন কোনো ফাংশনে একটি `Map` বা `Set` পাঠান এবং চান না সেই ফাংশনটি `.set()`, `.add()` বা `.delete()` চালিয়ে আপনার কালেকশন বদলে ফেলুক, তখন প্যারামিটারের টাইপ হিসেবে `ReadonlyMap<K, V>` বা `ReadonlySet<T>` ব্যবহার করুন। খেয়াল রাখবেন: `Readonly<Map<K, V>>` লিখলে কিন্তু কাজ হবে না! কারণ `Readonly<T>` শুধু অবজেক্টের প্রপার্টিগুলোকে `readonly` করে, ম্যাপের `.set()` মেথডকে লুকায় না। তাই ম্যাপ ও সেটের জন্য সব সময় `ReadonlyMap` এবং `ReadonlySet` ব্যবহার করতে হয়।',
          },
          {
            kind: 'code',
            filename: 'readonly-map-view.ts',
            language: 'typescript',
            caption: 'ReadonlyMap ব্যবহার করে কালেকশন পরিবর্তনের মেথডগুলো বন্ধ রাখা।',
            code: `const mutable = new Map<string, { title: string }>([
  ["b-1", { title: "মূল নাম" }],
]);

// এই view রেফারেন্স দিয়ে নতুন আইটেম যোগ বা ডিলিট করা যাবে না
const view: ReadonlyMap<string, { title: string }> = mutable;

const book = view.get("b-1");
if (book !== undefined) {
  // তবে ভেতরের অবজেক্টটি নিজে readonly না হলে তার প্রপার্টি এখনও বদলানো সম্ভব
  book.title = "নতুন নাম";
}
mutable.set("b-2", { title: "দ্বিতীয় বই" });
console.log(view.size, mutable.get("b-1")?.title);

if (false) {
  // @ts-expect-error ReadonlyMap-এ set মেথড নেই
  view.set("b-3", { title: "তৃতীয় বই" });
}`,
          },
          {
            kind: 'paragraph',
            text: 'উদাহরণটি আমাদের আরও একটি গুরুত্বপূর্ণ সত্য মনে করিয়ে দেয়: `ReadonlyMap` কেবল নতুন কি যোগ বা মোছা বন্ধ করে; ভেতরের `{ title: string }` অবজেক্টটিকেও অপরিবর্তনীয় রাখতে চাইলে `ReadonlyMap<string, Readonly<{ title: string }>>` ব্যবহার করতে হবে।',
          },
        ],
      },
      {
        id: 'collections-structural-sharing-updates',
        title: 'মূল ডেটা না বদলে নেস্টেড স্টেট আপডেট (Structural Sharing)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'React, Redux বা যেকোনো আধুনিক স্টেট ম্যানেজমেন্টে পুরোনো স্টেটকে সরাসরি মিউটেট না করে নতুন অবজেক্ট তৈরি করতে হয়। কিন্তু তাই বলে প্রতিবার পুরো স্টেট অবজেক্টকে গভীরভাবে ক্লোন (deep clone) করারও দরকার নেই! শুধু যে অংশটুকু বদলেছে সেই পাথটুকু নতুন করে কপি করুন (`...` স্প্রেড দিয়ে), আর যে অংশটুকু বদলায়নি তার পুরোনো রেফারেন্সটিই রেখে দিন। এই কৌশলকে বলে Structural Sharing।',
          },
          {
            kind: 'code',
            filename: 'structural-sharing.ts',
            language: 'typescript',
            caption: 'bookmarks অপরিবর্তিত রেখে কেবল profile.tags-এর নতুন কপি তৈরি করা।',
            code: `type ReaderState = {
  readonly profile: {
    readonly name: string;
    readonly tags: readonly string[];
  };
  readonly bookmarks: readonly string[];
};

function addTag(state: ReaderState, tag: string): ReaderState {
  if (state.profile.tags.includes(tag)) return state;
  return {
    ...state,
    profile: { ...state.profile, tags: [...state.profile.tags, tag] },
  };
}

const before: ReaderState = {
  profile: { name: "নাবিলা", tags: ["bangla"] },
  bookmarks: ["b-1"],
};
const after = addTag(before, "typescript");

console.log(before.profile.tags.length, after.profile.tags.length); // 1, 2
// bookmarks বদলায়নি, তাই দুটো স্টেটেই একই অ্যারের রেফারেন্স শেয়ার হচ্ছে!
console.log(before.bookmarks === after.bookmarks); // true`,
          },
          {
            kind: 'paragraph',
            text: 'এতে পুরোনো `before` স্টেটটিও অক্ষত থাকল, আবার অপরিবর্তিত `bookmarks` অ্যারেটি নতুন করে কপি করার মেমরি ও সময়ও বেঁচে গেল।',
          },
        ],
      },
      {
        id: 'collections-runtime-freeze-boundaries',
        title: 'টাইপস্ক্রিপ্টের `readonly` বনাম জাভাস্ক্রিপ্টের `Object.freeze`',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সবশেষে এই দুটি ধারণার পার্থক্য পরিষ্কার করে নেওয়া যাক: টাইপস্ক্রিপ্টের `readonly` কাজ করে কেবল কম্পাইল-টাইমে, আর জাভাস্ক্রিপ্টের `Object.freeze()` কাজ করে রানটাইমে। তবে মজার ব্যাপার হলো, `Readonly<T>`-এর মতোই `Object.freeze()`-ও কিন্তু কেবল উপরের স্তরে (shallow) কাজ করে! অর্থাৎ বাইরের অবজেক্টকে ফ্রিজ করলেও ভেতরের নেস্টেড অবজেক্ট বা অ্যারেকে আলাদা করে ফ্রিজ না করলে সেটি রানটাইমে বদলানো যায়।',
          },
          {
            kind: 'code',
            filename: 'freeze-plain-settings.ts',
            language: 'typescript',
            caption: 'Object.freeze-এর shallow আচরণ এবং নেস্টেড অবজেক্টকে আলাদাভাবে ফ্রিজ করা।',
            code: `const shallow = Object.freeze({ profile: { name: "নাবিলা" } });
// শুধু বাইরের অবজেক্ট ফ্রিজ হয়েছে, তাই ভেতরের profile.name এখনও বদলানো যাচ্ছে
shallow.profile.name = "রাফি";
console.log(shallow.profile.name);

// ভেতরের প্রতিটি স্তর আলাদাভাবে ফ্রিজ করলে তবেই রানটাইমে সম্পূর্ণ অপরিবর্তনীয় হবে
const settings = Object.freeze({
  fontSize: 18,
  profile: Object.freeze({
    name: "নাবিলা",
    tags: Object.freeze(["bangla", "typescript"]),
  }),
});

console.log(Object.isFrozen(settings.profile.tags)); // true
console.log(Reflect.set(settings.profile, "name", "রাফি")); // false
console.log(settings.profile.name); // নাবিলা`,
          },
          {
            kind: 'callout',
            title: '`Object.freeze(new Map())` কিন্তু ম্যাপের এন্ট্রি লক করে না!',
            text: '`Map` এবং `Set` তাদের ডেটা সাধারণ অবজেক্ট প্রপার্টিতে রাখে না, রাখে ইন্টারনাল স্লটে। তাই একটি `Map` বা `Set`-এর ওপর `Object.freeze()` চালালেও তার ভেতরে `.set()` বা `.add()` দিয়ে নতুন মান ঢোকানো বন্ধ হয় না! সেগুলোর সুরক্ষার জন্য `ReadonlyMap` বা কাস্টম র‍্যাপার ব্যবহার করাই সঠিক পথ।',
          },
        ],
      },
    ],
    takeaways: [
      'ক্রমযুক্ত তালিকার জন্য `Array`, কি-ভ্যালু লুকআপের জন্য `Map` এবং ডুপ্লিকেটমুক্ত স্বতন্ত্র মানের জন্য `Set` বেছে নিন।',
      '`Map` ও `Set`-কে অপরিবর্তনীয় ভিউ হিসেবে পাঠাতে `ReadonlyMap` এবং `ReadonlySet` ব্যবহার করুন (`Readonly<Map>` নয়)।',
      'স্টেট আপডেটের সময় শুধু পরিবর্তিত পাথের অবজেক্টগুলো নতুন করে কপি করুন (structural sharing), এবং মনে রাখবেন `Object.freeze` কেবল এক স্তরে কাজ করে।',
    ],
    exercise: {
      title: 'মূল বুকমার্ক `Set` না বদলে নতুন `Set` তৈরি করুন (`toggleBookmark`)',
      description: 'এমন একটি ফাংশন `toggleBookmark(bookmarks: ReadonlySet<string>, id: string): ReadonlySet<string>` লিখুন যা মূল সেটটিকে কোনো পরিবর্তন না করে একটি নতুন সেট তৈরি করবে। আইডিটি আগে থেকে থাকলে নতুন সেট থেকে তা মুছে যাবে, আর না থাকলে যোগ হবে।',
      starterCode: `function toggleBookmark(
  bookmarks: ReadonlySet<string>,
  id: string,
): ReadonlySet<string> {
  // TODO: নতুন Set তৈরি করে id থাকলে মুছুন, না থাকলে যোগ করুন
  return bookmarks;
}
`,
      solution: `function toggleBookmark(
  bookmarks: ReadonlySet<string>,
  id: string,
): ReadonlySet<string> {
  const next = new Set(bookmarks);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

const before: ReadonlySet<string> = new Set(["b-1"]);
const after = toggleBookmark(before, "b-2");
console.log(before.has("b-2"), after.has("b-2")); // false, true`,
      explanation: '`new Set(bookmarks)` লিখে প্রথমে পুরোনো সেটের সব উপাদান নিয়ে একটি নতুন সেট তৈরি করা হয়েছে। এরপর সেই নতুন সেটে যোগ বা বিয়োগ করায় আগের `before` সেটটি সম্পূর্ণ অক্ষত রয়েছে।',
    },
    quiz: {
      question: '`Object.freeze(new Map<string, number>())` লিখলে রানটাইমে কী ঘটে?',
      options: [
        'ম্যাপের ভেতরের সব এন্ট্রি গভীরভাবে ফ্রিজ হয়ে যায়।',
        'ম্যাপের `.set()` এবং `.delete()` মেথড রানটাইমে নিষিদ্ধ হয়ে যায়।',
        'ম্যাপটি স্বয়ংক্রিয়ভাবে একটি সাধারণ জাভাস্ক্রিপ্ট অবজেক্টে রূপান্তরিত হয়।',
        'অবজেক্টের বাইরের প্রপার্টি ফ্রিজ হয় ঠিকই, কিন্তু ম্যাপের ভেতরের এন্ট্রি `.set()` বা `.delete()` দিয়ে তখনও বদলানো যায়।',
      ],
      answer: 3,
      explanation: '`Object.freeze` কেবল অবজেক্টের নিজস্ব প্রপার্টিগুলো ফ্রিজ করে, কিন্তু `Map` বা `Set`-এর ইন্টারনাল স্টোরেজ লক করে না।',
    },
    references: [
      { label: 'MDN: Map', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map' },
      { label: 'MDN: Set', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set' },
      { label: 'MDN: Object.freeze', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze' },
      { label: 'TypeScript Handbook: Readonly Array', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type' },
    ],
  },
];
