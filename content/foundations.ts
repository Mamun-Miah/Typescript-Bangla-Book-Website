import type { Lesson } from './types';

export const foundationLessons: Lesson[] = [
  {
    id: 'typescript-introduction',
    title: 'TypeScript পরিচিতি',
    subtitle: 'পরিচিত JavaScript-এর সাথেই টাইপের নিরাপত্তা—কোড চালানোর আগেই ছোটখাটো ভুল ধরে ফেলার সহজ উপায়।',
    part: 1,
    duration: 12,
    level: 'শুরুর পাঠ',
    objectives: [
      'JavaScript ও TypeScript-এর সম্পর্ক সহজ ভাষায় বোঝা এবং ব্যাখ্যা করা।',
      'কোড রান করার আগেই টাইপের সাহায্যে সাধারণ ভুল কীভাবে ধরা পড়ে তা দেখা।',
      'TypeScript কীভাবে কম্পাইল হয়ে ব্রাউজার বা Node.js-এ চলে তা পরিষ্কারভাবে জানা।',
    ],
    sections: [
      {
        id: 'intro-what-is-typescript',
        title: 'পরিচিত JavaScript-এর সাথেই বাড়তি স্বস্তি',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এই বইয়ে আপনাকে স্বাগতম! আপনি যদি ইতোমধ্যে একটুখানি JavaScript জানেন, তবে সুখবর হলো—TypeScript সম্পূর্ণ নতুন কোনো অচেনা ভাষা নয়। এটি আসলে JavaScript-এর ওপর দাঁড়িয়ে থাকা একটি ভাষা, যেখানে আপনার ডেটা বা ভ্যারিয়েবল কোন ধরনের (`number`, `string`, নাকি অন্য কিছু), সেটি পরিষ্কারভাবে লিখে রাখার সুযোগ থাকে। এর সবচেয়ে বড় সুবিধা হলো, কোড রান করার আগেই আপনার কোড এডিটর (যেমন VS Code) ভুলগুলো চোখে আঙুল দিয়ে দেখিয়ে দেয়। পুরো ভাষা এক দিনে মুখস্থ করার কোনো দরকার নেই; ছোট ছোট বাস্তব উদাহরণ দেখে, কোড একটু বদলে এবং আউটপুট মিলিয়ে আমরা ধাপে ধাপে এগোব।',
          },
          {
            kind: 'paragraph',
            text: 'টাইপকে আপনি ডেটার একটি সহজ চুক্তি (contract) হিসেবে ভাবতে পারেন। যেমন কোনো ভ্যারিয়েবলের টাইপ `number` বলা মানে আমরা সেখানে সংখ্যা আশা করছি, আর `string` বলা মানে টেক্সট বা লেখা আশা করছি। কোড এডিটর এই চুক্তি দেখেই আপনাকে সঠিক মেথডের সাজেশন দেয় এবং প্রপার্টির (property) নামের বানান ভুল হলে সাথে সাথে লাল দাগ দিয়ে সতর্ক করে। তবে মনে রাখবেন, টাইপ শুধু কোড লেখার সময় আমাদের সতর্ক করে; ইউজার ফর্ম থেকে ভুল ডেটা পাঠালে সেটি নিজে থেকে জাদুর মতো ঠিক হয়ে যায় না।',
          },
        ],
      },
      {
        id: 'intro-javascript-bug',
        title: 'বইয়ের দোকানের বিল: একটি ছোট ভুলের গল্প',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, আপনার একটি অনলাইন বইয়ের দোকান আছে। একজন ক্রেতা ৪৫০ টাকার একটি বই কিনলেন, আর ডেলিভারি চার্জ ৫০ টাকা। আপনাকে মোট বিল বের করতে হবে। ওয়েবসাইটের ইনপুট ফর্ম থেকে কোনো সংখ্যা নিলে সেটি প্রায়ই টেক্সট বা `string` হিসেবে আসে (যেমন `"450"`)। সাধারণ JavaScript-এ আপনি যদি `"450"` আর `50` যোগ (`+`) করেন, তবে JavaScript সংখ্যা যোগ না করে লেখা দুটিকে পাশাপাশি জুড়ে দিয়ে `"45050"` বানিয়ে ফেলবে! প্রোগ্রাম ক্র্যাশ করবে না ঠিকই, কিন্তু ক্রেতা ৫০০ টাকার বদলে ৪৫,০৫০ টাকার বিল দেখে আঁতকে উঠবেন।',
          },
          {
            kind: 'code',
            filename: 'delivery.js',
            caption: 'সাধারণ JavaScript: ফর্ম থেকে আসা টেক্সটের কারণে বিলের হিসাব ওলটপালট।',
            code: `// সাধারণ JavaScript ফাংশন
function withDelivery(price, delivery) {
  return price + delivery;
}

// "450" এখানে string, তাই যোগ না হয়ে পাশাপাশি বসে গেছে!
console.log(withDelivery("450", 50)); // আউটপুট: "45050"`,
          },
          {
            kind: 'paragraph',
            text: 'এবার একই ফাংশনটি TypeScript-এ লিখে দেখা যাক। আমরা ফাংশনের প্যারামিটারে (`parameter`) বলে দেব যে `price` এবং `delivery` অবশ্যই `number` হতে হবে। ফলে ভুল করে `"450"` পাঠালেই কম্পাইলার সাথে সাথে এরর দেখাবে। নিচের কোডে ভুল কলটি আমরা `if (false)` ব্লকের ভেতর রেখেছি যেন প্রোগ্রামটি চালানোর সময় ক্র্যাশ না করে, কিন্তু TypeScript যেন ঠিকই পরের লাইনের টাইপ এররটি আমাদের দেখাতে পারে। আর `// @ts-expect-error` কমেন্ট দিয়ে আমরা কম্পাইলারকে বলেছি—"আমরা জানি পরের লাইনে একটা টাইপ এরর আছে, কারণ আমরা শেখার জন্যই ভুলটি এখানে রেখেছি।" আসল প্রজেক্টে কিন্তু এভাবে এরর চাপা দেওয়া যাবে না!',
          },
          {
            kind: 'code',
            filename: 'delivery.ts',
            language: 'typescript',
            caption: 'TypeScript: ফাংশন কল করার জায়গাতেই ভুল ইনপুট ধরা পড়ছে।',
            code: `// প্যারামিটার এবং রিটার্ন টাইপ স্পষ্ট করে দেওয়া হয়েছে
function withDelivery(price: number, delivery: number): number {
  return price + delivery;
}

console.log(withDelivery(450, 50)); // আউটপুট: 500

if (false) {
  // @ts-expect-error: দাম এখানে number হতে হবে, string দেওয়া যাবে না।
  withDelivery("450", 50);
}`,
          },
          {
            kind: 'paragraph',
            text: 'বাস্তবে ফর্ম থেকে `"450"` আসলে সেটিকে আগে `Number("450")` দিয়ে সংখ্যায় রূপান্তর (convert) করে নিতে হবে এবং সংখ্যাটি সঠিক কি না তা যাচাই করতে হবে। শুধু জোর করে টাইপ বলে দিলেই টেক্সট সংখ্যায় বদলে যায় না—টাইপের চুক্তি আর রানটাইম ডেটা ভ্যালিডেশন দুটি আলাদা কাজ।',
          },
        ],
      },
      {
        id: 'intro-compile-pipeline',
        title: 'TypeScript কোড কীভাবে চলে? (Compile Time বনাম Runtime)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ব্রাউজার বা Node.js সাধারণত সরাসরি TypeScript-এর টাইপ বোঝে না; তারা বোঝে JavaScript। তাই আমাদের কাজের ধাপটি খুব সহজ: প্রথমে আমরা `.ts` ফাইলে কোড লিখি। এরপর TypeScript কম্পাইলার (`tsc`) সেই কোড পড়ে সব টাইপ মিলিয়ে দেখে। সব ঠিক থাকলে কম্পাইলার টাইপের অংশগুলো (যেমন `: number`) মুছে ফেলে পরিষ্কার `.js` ফাইল তৈরি করে দেয়। এই ধাপটিকে বলে কম্পাইল টাইম (Compile Time)। এরপর তৈরি হওয়া JavaScript ফাইলটি যখন ব্রাউজার বা Node.js-এ চলে, সেটিকে বলে রানটাইম (Runtime)।',
          },
          {
            kind: 'callout',
            title: 'একটি জরুরি কথা মনে রাখুন',
            text: 'TypeScript আপনাকে কোড লেখার ও কম্পাইল করার সময় সাহায্য করে। কিন্তু কম্পাইল হওয়ার পর টাইপগুলো মুছে যায়। তাই সার্ভার থেকে আসা API ডেটা, ইউজারের ফর্ম ইনপুট কিংবা ব্যবসার বিশেষ নিয়ম (যেমন বইয়ের দাম কখনো ঋণাত্মক হতে পারে না) রানটাইমে আপনাকে সাধারণ `if` কন্ডিশন বা ভ্যালিডেশন দিয়েই চেক করতে হবে।',
          },
        ],
      },
      {
        id: 'intro-reading-guide',
        title: 'এই বইটি কীভাবে পড়লে সবচেয়ে বেশি উপকার পাবেন?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'প্রতিটি অধ্যায়ে আমরা প্রথমে একটি বাস্তব সমস্যার কথা বলব, তারপর ছোট কোড দিয়ে তার সমাধান দেখব। কোড ব্লকের ওপর দেওয়া ফাইলের নামগুলো (`filename`) আলাদা আলাদা ছোট উদাহরণ বোঝায়। কোনো কোড দেখার পর নিজে আগে চিন্তা করুন আউটপুট কী হতে পারে, তারপর চালিয়ে মিলিয়ে দেখুন। অধ্যায়ের শেষে দেওয়া অনুশীলনীটি (Exercise) সমাধান না দেখে আগে নিজে লেখার চেষ্টা করুন। ভুল হলে ভয় পাবেন না—কম্পাইলারের এরর মেসেজ পড়ে বোঝার চেষ্টা করুন সেটি কী চাইছে।',
          },
          {
            kind: 'list',
            items: [
              'প্রথমে পুরো অধ্যায়টি গল্পের মতো পড়ে মূল ধারণাটি বুঝে নিন।',
              'উদাহরণের কোডে নিজের মতো সংখ্যা বা নাম বসিয়ে দেখুন কম্পাইলার কী বলে।',
              'অনুশীলনী ও কুইজের ব্যাখ্যা পড়ে নিজের বোঝাপড়া ঝালিয়ে নিন।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'ফাংশনের প্যারামিটারে টাইপ লিখে দিলে ভুল ধরনের ডেটা পাঠালে কোড এডিটরেই ধরা পড়ে।',
      'কম্পাইল হওয়ার পর টাইপের তথ্য মুছে যায়; রানটাইমে প্রোগ্রাম সাধারণ JavaScript হিসেবেই চলে।',
      'টাইপ চেকিংয়ের পাশাপাশি ইউজারের ইনপুট ও ব্যবসায়িক নিয়ম যাচাই করার জন্য রানটাইম চেকও রাখতে হয়।',
    ],
    exercise: {
      title: 'বই কেনার মোট খরচ হিসাব',
      description:
        '`totalPrice` নামের একটি ফাংশন লিখুন, যা বইয়ের দাম (`unitPrice: number`) এবং কয়টি বই (`quantity: number`) ইনপুট নিয়ে মোট দাম (`number`) রিটার্ন করবে। ২৫০ টাকা দামের ৩টি বইয়ের মোট দাম কনসোলে প্রিন্ট করুন। এছাড়া `if (false)` ব্লকের ভেতর `"3"` (string) পাঠিয়ে একটি প্রত্যাশিত টাইপ এরর (`// @ts-expect-error`) দেখান।',
      starterCode: `function totalPrice(unitPrice: number, quantity: number): number {
  // এখানে মোট দাম হিসাব করে রিটার্ন করুন
  return 0;
}

// ২৫০ টাকার ৩টি বইয়ের মোট দাম প্রিন্ট করুন
`,
      solution: `function totalPrice(unitPrice: number, quantity: number): number {
  return unitPrice * quantity;
}

console.log(totalPrice(250, 3)); // 750

if (false) {
  // @ts-expect-error: quantity অবশ্যই number হতে হবে, string নয়।
  totalPrice(250, "3");
}`,
      explanation:
        'এখানে `unitPrice` এবং `quantity` দুটোই `number`, তাই সাধারণ গুণ (`*`) করলেই সঠিক ফলাফল পাওয়া যাচ্ছে। আর ভুল করে `"3"` (string) পাঠালে কম্পাইলার সাথে সাথে বাধা দেয়। `if (false)` ব্লকটি ব্যবহার করা হয়েছে যেন রানটাইমে ভুল কোডটি না চলে, কিন্তু কম্পাইল টাইমে টাইপ এররটি শেখা যায়।',
    },
    quiz: {
      question: 'TypeScript-এর আসল কাজ কোনটি?',
      options: [
        'সার্ভার থেকে আসা সব JSON ডেটা রানটাইমে একা একা চেক করা',
        'কোড রান করার আগেই টাইপের ভুল ও অসংগতি ধরতে সাহায্য করা',
        'JavaScript-এর যোগ-বিয়োগের নিয়ম পাল্টে দেওয়া',
        'কোনো টেস্ট ছাড়াই প্রোগ্রামের সব বাগ জাদুর মতো দূর করা',
      ],
      answer: 1,
      explanation:
        'TypeScript কোড কম্পাইল করার সময় টাইপ বিশ্লেষণ করে ভুল ধরতে সাহায্য করে। এটি JavaScript-এর নিজস্ব রানটাইম নিয়ম বদলায় না এবং বাইরের ডেটা একা একা ভ্যালিডেট করে না।',
    },
    references: [
      {
        label: 'TypeScript Handbook: The Basics',
        url: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html',
      },
      {
        label: 'MDN: Addition operator (+)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition',
      },
    ],
  },
  {
    id: 'development-setup',
    title: 'কাজের পরিবেশ তৈরি ও প্রথম প্রোগ্রাম',
    subtitle: 'নিজের কম্পিউটারে একটি ছোট Node.js প্রজেক্ট সাজানো, strict কনফিগারেশন এবং প্রথম কোড কম্পাইল করা।',
    part: 1,
    duration: 18,
    level: 'শুরুর পাঠ',
    objectives: [
      'একটি প্রজেক্ট ফোল্ডারে লোকালি TypeScript কম্পাইলার সেটআপ করা।',
      '`strict` মোড চালু রেখে সুন্দর একটি `tsconfig.json` তৈরি ও ব্যবহার করা।',
      'সরাসরি Node.js প্রজেক্ট এবং Bundler (যেমন Vite/Next.js) প্রজেক্টের বিল্ড প্রক্রিয়ার পার্থক্য বোঝা।',
    ],
    sections: [
      {
        id: 'setup-project-tools',
        title: 'অনুশীলনের জন্য আলাদা একটি প্রজেক্ট ফোল্ডার',
        blocks: [
          {
            kind: 'paragraph',
            text: 'হাতে-কলমে TypeScript চর্চা করার জন্য আপনার কম্পিউটারে Node.js (LTS ভার্সন) ইনস্টল থাকা দরকার। Node.js ইনস্টল করলে এর সাথে `npm` আপনাআপনিই চলে আসে। টার্মিনালে গিয়ে `node --version` এবং `npm --version` লিখে চেক করে নিন দুটোই ঠিকমতো আছে কি না। এরপর আপনার কম্পিউটারে সম্পূর্ণ নতুন ও খালি একটি ফোল্ডার খুলে নিচের কমান্ডগুলো চালান। আমরা TypeScript-কে পুরো কম্পিউটারে গ্লোবালি (globally) ইনস্টল না করে প্রতিটি প্রজেক্টে আলাদাভাবে ইনস্টল করব। এতে টিমের সবাই একই ভার্সন ব্যবহার করতে পারে এবং অন্য প্রজেক্টের সাথে কোনো ঝামেলা হয় না। কোড লেখার জন্য কোড এডিটর (যেমন VS Code) ব্যবহার করলে চমৎকার অটো-কমপ্লিট ও এরর হাইলাইট পাবেন।',
          },
          {
            kind: 'code',
            filename: 'terminal-init.sh',
            language: 'bash',
            caption: 'নতুন প্রজেক্ট তৈরি ও প্রয়োজনীয় প্যাকেজ ইনস্টল করার কমান্ড।',
            code: `npm init -y
npm pkg set type=module
npm install -D typescript
npm install -D @types/node
npx tsc --init
mkdir src`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে প্রতিটি কমান্ডের কাজ খুব সহজ: `package.json` ফাইলে আমাদের প্রজেক্টের নাম ও প্যাকেজের তালিকা থাকে। `-D` ফ্ল্যাগ দিয়ে আমরা প্যাকেজগুলোকে `devDependencies` হিসেবে ইনস্টল করেছি, কারণ TypeScript কম্পাইলার শুধু কোড লেখা ও বিল্ড করার সময় লাগে—প্রোডাকশনে তৈরিকৃত JavaScript চালানোর সময় লাগে না। আর `@types/node` প্যাকেজটি Node.js-এর নিজস্ব ফিচারগুলোর (যেমন `console`, `process`, `fs`) টাইপ চিনিয়ে দেয়।',
          },
        ],
      },
      {
        id: 'setup-strict-config',
        title: 'সহজ ও পরিষ্কার tsconfig.json সাজানো',
        blocks: [
          {
            kind: 'paragraph',
            text: '`npx tsc --init` চালালে `tsconfig.json` নামে একটি ফাইল তৈরি হয়, যেখানে প্রচুর কমেন্ট ও অপশন দেখে শুরুতে একটু ঘাবড়ে যাওয়া স্বাভাবিক। আমাদের এই প্র্যাকটিস প্রজেক্টের জন্য অত কিছুর দরকার নেই; আপনি ফাইলটি পরিষ্কার করে নিচের ছোট ও কার্যকর কনফিগারেশনটি বসিয়ে দিন। এখানে `NodeNext` ব্যবহার করা হয়েছে যেন আধুনিক Node.js-এর মডিউল নিয়ম ঠিকমতো কাজ করে।',
          },
          {
            kind: 'code',
            filename: 'tsconfig.json',
            language: 'json',
            caption: 'Node.js প্রজেক্টের জন্য আদর্শ ও পরিষ্কার tsconfig.json।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "types": ["node"],
    "strict": true,
    "rootDir": "src",
    "outDir": "dist",
    "noEmitOnError": true
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            kind: 'paragraph',
            text: 'এই কনফিগারেশনে সবচেয়ে গুরুত্বপূর্ণ লাইনটি হলো `"strict": true`। এটি চালু থাকলে TypeScript আপনাকে সর্বোচ্চ নিরাপত্তা দেবে এবং অনুমানের ওপর ছেড়ে দেওয়া ভুলগুলো কড়াভাবে ধরবে। `"rootDir": "src"` মানে আমাদের সব `.ts` ফাইল থাকবে `src` ফোল্ডারে, আর `"outDir": "dist"` মানে কম্পাইল হওয়া `.js` ফাইলগুলো জমা হবে `dist` ফোল্ডারে। এছাড়া `"noEmitOnError": true` থাকার কারণে কোডে কোনো টাইপ এরর থাকলে নতুন করে ভুল `.js` ফাইল তৈরি হবে না। তবে আগে থেকে তৈরি হওয়া পুরোনো `.js` ফাইল কিন্তু নিজে থেকে মুছে যায় না, তাই কম্পাইলে এরর পেলে আগে সেটি ঠিক করে নিন।',
          },
        ],
      },
      {
        id: 'setup-first-program',
        title: 'আমাদের প্রথম TypeScript প্রোগ্রাম',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এবার `src` ফোল্ডারের ভেতর `main.ts` নামে একটি ফাইল খুলে নিচের কোডটুকু লিখুন। এখানে `greeting` ফাংশনটি ইনপুট হিসেবে একজনের নাম (`name: string`) নেয় এবং বাংলায় একটি শুভেচ্ছা বার্তা (`string`) রিটার্ন করে।',
          },
          {
            kind: 'code',
            filename: 'src/main.ts',
            language: 'typescript',
            caption: 'src/main.ts ফাইলে লেখা আমাদের প্রথম টাইপ-নিরাপদ ফাংশন।',
            code: `// নাম নিয়ে শুভেচ্ছা বার্তা তৈরি করার ফাংশন
export function greeting(name: string): string {
  return "স্বাগতম, " + name + "!";
}

console.log(greeting("রিমা"));`,
          },
          {
            kind: 'paragraph',
            text: 'কম্পাইল হওয়ার পর আপনি যদি `dist/main.js` ফাইলটি খুলে দেখেন, দেখবেন সেখানে `: string` লেখাগুলো আর নেই—একদম সাধারণ JavaScript কোড রয়ে গেছে! অর্থাৎ টাইপগুলো শুধু কম্পাইলার ও কোড এডিটরের জন্যই ছিল।',
          },
        ],
      },
      {
        id: 'setup-build-and-run',
        title: 'কম্পাইল, রান এবং শুধু টাইপ চেক করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'প্রজেক্টের মূল ফোল্ডারে থাকা অবস্থায় টার্মিনালে নিচের তিনটি কমান্ড একে একে চালিয়ে দেখুন। প্রথম কমান্ডটি `tsconfig.json` অনুযায়ী কোড কম্পাইল করে `dist/main.js` বানায়। দ্বিতীয়টি Node.js দিয়ে সেই ফাইলটি চালায়। আর তৃতীয় কমান্ডে `--noEmit` থাকার কারণে কোনো `.js` ফাইল তৈরি হয় না, শুধু কোডে কোনো টাইপ এরর আছে কি না তা দ্রুত চেক করা হয়। খেয়াল রাখবেন, প্রজেক্টে `tsconfig.json` থাকলে `npx tsc src/main.ts` এভাবে ফাইলের নাম দিয়ে চালাবেন না; সবসময় `npx tsc -p tsconfig.json` ব্যবহার করবেন।',
          },
          {
            kind: 'code',
            filename: 'terminal-build.sh',
            language: 'bash',
            caption: 'কম্পাইল করা, প্রোগ্রাম চালানো এবং ফাইল তৈরি না করে শুধু টাইপ চেক করা।',
            code: `npx tsc -p tsconfig.json
node dist/main.js
npx tsc -p tsconfig.json --noEmit`,
          },
          {
            kind: 'list',
            items: [
              'টার্মিনালে আউটপুট আসবে: স্বাগতম, রিমা!',
              'কোডে কোনো টাইপ এরর থাকলে আগে `src/main.ts` ফাইলে সেটি সমাধান করুন।',
              'কম্পাইল সফল হওয়ার পরেই কেবল `node dist/main.js` চালিয়ে নতুন আউটপুট দেখুন।',
            ],
          },
        ],
      },
      {
        id: 'setup-bundler-noemit',
        title: 'React, Expo বা Bundler প্রজেক্টে কী হয়?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনি যখন Vite, Next.js কিংবা এই বইয়ের মতো Expo/React Native প্রজেক্টে কাজ করবেন, তখন কিন্তু কোড বান্ডেল ও `.js` ফাইলে রূপান্তর করার কাজটি করে সেই ফ্রেমওয়ার্কের নিজস্ব বান্ডলার (Bundler)। তখন TypeScript কম্পাইলারকে দিয়ে আর `.js` ফাইল বানানোর দরকার হয় না। তাই সেসব প্রজেক্টের `tsconfig.json`-এ `"noEmit": true` দেওয়া থাকে এবং `npx tsc --noEmit` চালিয়ে শুধু টাইপ চেক করা হয়।',
          },
          {
            kind: 'callout',
            title: 'বান্ডলার কিন্তু সব টাইপ এরর ধরে না!',
            text: 'অনেক আধুনিক বান্ডলার দ্রুত বিল্ড করার জন্য শুধু TypeScript-এর টাইপ লেখাগুলো মুছে ফেলে (type stripping), কিন্তু ভেতরের টাইপের ভুলগুলো গভীরভাবে চেক করে না। তাই বান্ডলার প্রজেক্টেও কোড প্রোডাকশনে পাঠানোর আগে আলাদা করে `tsc --noEmit` চালিয়ে টাইপ চেক করে নেওয়া খুব ভালো অভ্যাস।',
          },
        ],
      },
    ],
    takeaways: [
      'প্রতিটি প্রজেক্টে লোকালি TypeScript ইনস্টল করলে এবং `strict: true` রাখলে কোডের মান ও নিরাপত্তা বজায় থাকে।',
      '`rootDir` ও `outDir` দিয়ে সোর্স কোড এবং কম্পাইল হওয়া JavaScript আলাদা ফোল্ডারে গুছিয়ে রাখা যায়।',
      'বান্ডলার প্রজেক্টে বান্ডলার নিজে JavaScript তৈরি করলেও, টাইপ যাচাইয়ের জন্য `noEmit` টাইপ-চেকিং জরুরি।',
    ],
    exercise: {
      title: 'বই কেনার ডিজিটাল রসিদ তৈরি',
      description:
        '`src/main.ts` ফাইলে `receipt` নামের একটি ফাংশন লিখুন, যা বইয়ের নাম (`title: string`) এবং দাম (`price: number`) ইনপুট নিয়ে `"পরিচিতি: 200.00 টাকা"` ফরম্যাটের একটি লেখা (`string`) রিটার্ন করবে। ফাংশনটি কল করে কনসোলে আউটপুট দেখান।',
      starterCode: `export function receipt(title: string, price: number): string {
  // price.toFixed(2) ব্যবহার করে রসিদের লেখা রিটার্ন করুন
  return "";
}

console.log(receipt("পরিচিতি", 200));`,
      solution: `export function receipt(title: string, price: number): string {
  return title + ": " + price.toFixed(2) + " টাকা";
}

console.log(receipt("পরিচিতি", 200)); // পরিচিতি: 200.00 টাকা`,
      explanation:
        'এখানে `price`-এর টাইপ `number` হওয়ায় আমরা নিশ্চিন্তে `.toFixed(2)` মেথড ব্যবহার করতে পেরেছি, যা সংখ্যার পরে দুই ঘর দশমিকসহ একটি `string` দেয়। এরপর বইয়ের নামের সাথে জুড়ে পুরো রসিদের টেক্সট রিটার্ন করা হয়েছে।',
    },
    quiz: {
      question: '`tsconfig.json` ফাইলে `"noEmit": true` লিখে রাখলে কী ঘটে?',
      options: [
        'TypeScript শুধু কোডের টাইপ চেক করে, কিন্তু কোনো `.js` আউটপুট ফাইল তৈরি করে না',
        'TypeScript-এর সব strict টাইপ চেকিং বন্ধ হয়ে যায়',
        'কম্পিউটারে স্বয়ংক্রিয়ভাবে Node.js ইনস্টল হয়ে যায়',
        '`dist` ফোল্ডারের পুরোনো সব ফাইল নিজে থেকে ডিলিট হয়ে যায়',
      ],
      answer: 0,
      explanation:
        '`noEmit: true` থাকলে কম্পাইলার আপনার কোডের সব টাইপ নিখুঁতভাবে পরীক্ষা করে এরর থাকলে জানায়, কিন্তু ডিস্কে কোনো `.js` ফাইল রাইট (emit) করে না। বান্ডলারভিত্তিক প্রজেক্টে এটি খুবই কাজের।',
    },
    references: [
      {
        label: 'TypeScript: What is a tsconfig.json',
        url: 'https://www.typescriptlang.org/docs/handbook/tsconfig-json.html',
      },
      {
        label: 'TypeScript TSConfig Reference: noEmit',
        url: 'https://www.typescriptlang.org/tsconfig/noEmit.html',
      },
      {
        label: 'TypeScript TSConfig Reference: module',
        url: 'https://www.typescriptlang.org/tsconfig/module.html',
      },
    ],
  },
  {
    id: 'javascript-foundations',
    title: 'JavaScript-এর জরুরি ভিত্তি',
    subtitle: 'ভ্যারিয়েবল, অবজেক্ট রেফারেন্স এবং কন্ডিশনের খুঁটিনাটি বুঝে নিলে TypeScript শেখা অনেক সহজ হয়ে যায়।',
    part: 1,
    duration: 15,
    level: 'শুরুর পাঠ',
    objectives: [
      '`let` ও `const` কীভাবে কাজ করে এবং `const` অবজেক্টের ভেতরের প্রপার্টি কেন বদলানো যায় তা বোঝা।',
      'অবজেক্ট রেফারেন্স (reference), শ্যালো কপি (shallow copy) ও নেস্টেড অবজেক্ট কপির পার্থক্য চেনা।',
      '`===`, `||` এবং `??` অপারেটরের সঠিক ব্যবহার জেনে সূক্ষ্ম বাগ এড়ানো।',
    ],
    sections: [
      {
        id: 'js-bindings-and-scope',
        title: 'let ও const: ভ্যারিয়েবলের নাম বনাম ভেতরের ডেটা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'প্রোগ্রামিংয়ে ভ্যারিয়েবলকে একটি নামের ট্যাগ বা লেবেল হিসেবে ভাবতে পারেন, যা কোনো একটি মানের (value) সাথে যুক্ত থাকে। আমরা যখন `let` দিয়ে ভ্যারিয়েবল বানাই, তখন পরে সেই ভ্যারিয়েবলে নতুন মান বসাতে পারি। যেমন বইয়ের কয় পাতা পড়া হয়েছে (`pagesRead`), তা সময়ের সাথে বাড়বে। কিন্তু `const` দিয়ে ভ্যারিয়েবল বানালে সেই নামের ট্যাগটি আর অন্য কোনো নতুন মানের সাথে যুক্ত করা যায় না। আধুনিক কোডে বিভ্রান্তি এড়াতে পুরোনো `var` বাদ দিয়ে সবসময় ডিফল্টভাবে `const` এবং মান বদলানোর দরকার হলেই কেবল `let` ব্যবহার করা ভালো।',
          },
          {
            kind: 'code',
            filename: 'bindings.ts',
            language: 'typescript',
            caption: 'const ভ্যারিয়েবলে নতুন অবজেক্ট বসানো যায় না, কিন্তু ভেতরের প্রপার্টি বদলানো যায়।',
            code: `let pagesRead = 0;
pagesRead += 5; // let হওয়ায় মান বাড়ানো গেল

const reader = { name: "রিমা", pages: 0 };
// অবজেক্টের ভেতরের প্রপার্টি বদলানো একদম বৈধ
reader.pages = pagesRead;
console.log(reader.pages); // 5

if (false) {
  // @ts-expect-error: const ভ্যারিয়েবলে সম্পূর্ণ নতুন অবজেক্ট assign করা যাবে না।
  reader = { name: "সুমন", pages: 10 };
}`,
          },
          {
            kind: 'paragraph',
            text: 'অনেকেই শুরুতে ভাবেন `const reader` লিখলে বুঝি অবজেক্টটি বরফের মতো জমে (freeze) যায় এবং ভেতরের কিছু আর বদলানো যায় না! আসলে তা নয়। `const` শুধু নিশ্চিত করে যে `reader` ভ্যারিয়েবলটিতে আপনি সম্পূর্ণ নতুন আরেকটি অবজেক্ট (`reader = ...`) বসাতে পারবেন না। কিন্তু ওই অবজেক্টের ভেতরের প্রপার্টি (`reader.pages = 5`) ঠিকই পরিবর্তন করা যায়।',
          },
        ],
      },
      {
        id: 'js-values-and-references',
        title: 'অবজেক্ট কপি করলে আসলে কী কপি হয়?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সাধারণ সংখ্যা (`number`), লেখা (`string`) বা `boolean` যখন আমরা এক ভ্যারিয়েবল থেকে আরেক ভ্যারিয়েবলে রাখি, তখন মানটির একটি আলাদা কপি তৈরি হয়। কিন্তু অবজেক্ট বা অ্যারের ক্ষেত্রে ঘটে অন্য ঘটনা! আপনি যখন `const alias = original` লেখেন, তখন নতুন কোনো অবজেক্ট তৈরি হয় না; দুটো ভ্যারিয়েবলই মেমোরির একই অবজেক্টকে নির্দেশ (reference) করে। যেন গুগল ডকসের একই ফাইলের লিংক দুজনকে দেওয়া হলো—একজন কিছু মুছলে অন্যজনের স্ক্রিনেও তা মুছে যাবে!',
          },
          {
            kind: 'code',
            filename: 'references.ts',
            language: 'typescript',
            caption: 'সরাসরি অ্যাসাইনমেন্ট, শ্যালো কপি এবং নেস্টেড অবজেক্ট আলাদাভাবে কপি করার পার্থক্য।',
            code: `const original = { title: "ভিত্তি", progress: { page: 1 } };

// ১. একই অবজেক্টের রেফারেন্স
const alias = original;
alias.progress.page = 2;

// ২. স্প্রেড (...) দিয়ে শুধু বাইরের স্তরের কপি (Shallow Copy)
const shallowCopy = { ...original };
shallowCopy.progress.page = 3;
console.log(original.progress.page); // 3 (মূল অবজেক্টও বদলে গেছে!)

// ৩. ভেতরের নেস্টেড progress অবজেক্টটিও আলাদা করে কপি করা
const independent = {
  ...original,
  progress: { ...original.progress },
};
independent.progress.page = 4;
console.log(original.progress.page); // 3 (এবার মূল অবজেক্ট নিরাপদ আছে)`,
          },
          {
            kind: 'paragraph',
            text: 'উপরের উদাহরণটি লক্ষ্য করুন: `{ ...original }` লেখাকে বলে শ্যালো কপি (shallow copy)। এটি কেবল বাইরের প্রথম স্তরের প্রপার্টিগুলো কপি করে, কিন্তু ভেতরের `progress` অবজেক্টটি আগেরটির সাথেই শেয়ার করা থাকে। তাই ভেতরের নেস্টেড প্রপার্টি বদলাতে চাইলে সেটিকেও `{ ...original.progress }` দিয়ে আলাদাভাবে কপি করে নিতে হয়।',
          },
        ],
      },
      {
        id: 'js-destructuring-and-transformations',
        title: 'ডিস্ট্রাকচারিং এবং অ্যারের map ও filter',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অবজেক্ট থেকে দরকারি প্রপার্টিগুলো সহজে বের করে আনার চমৎকার উপায় হলো ডিস্ট্রাকচারিং (`destructuring`)। নিচের কোডে `const { title: bookTitle, minutes } = book` লাইনটিতে একটি মজার বিষয় দেখুন: এখানে `title: bookTitle` মানে কিন্তু টাইপ লেখা নয়! এর মানে হলো `book.title` প্রপার্টিটিকে বের করে `bookTitle` নামে একটি নতুন ভ্যারিয়েবলে রাখা। পাশাপাশি অ্যারের ডেটা বেছে নিতে `.filter()` এবং রূপান্তর করতে `.map()` ব্যবহার করা হয়েছে, যা মূল অ্যারে না বদলে নতুন অ্যারে তৈরি করে।',
          },
          {
            kind: 'code',
            filename: 'reading-list.ts',
            language: 'typescript',
            caption: 'ডিস্ট্রাকচারিং এবং map/filter-এ TypeScript-এর স্বয়ংক্রিয় টাইপ বোঝার ক্ষমতা।',
            code: `const book = { title: "TypeScript", minutes: 20 };
// title প্রপার্টিটি bookTitle নামে নেওয়া হলো
const { title: bookTitle, minutes } = book;

const sessions = [10, 20, 35];
// ২০ মিনিট বা তার বেশি সময়ের সেশনগুলো বাছাই
const longer = sessions.filter((duration) => duration >= minutes);
// প্রতিটি সংখ্যাকে সুন্দর টেক্সটে রূপান্তর
const labels = longer.map((duration) => bookTitle + ": " + duration + " মিনিট");

console.log(labels); // ["TypeScript: 20 মিনিট", "TypeScript: 35 মিনিট"]`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, `filter` বা `map`-এর ভেতর আমরা `duration`-এর টাইপ `: number` লিখিনি। কারণ `sessions` যেহেতু সংখ্যার অ্যারে, TypeScript নিজেই বুঝে নিয়েছে যে প্রতিটি `duration` একেকটি `number`!',
          },
        ],
      },
      {
        id: 'js-coercion-and-control-flow',
        title: 'শূন্য (0) মানেই কিন্তু মান অনুপস্থিত নয়! (|| বনাম ??)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'JavaScript-এ তুলনা করার সময় সবসময় `===` (strict equality) ব্যবহার করবেন, কারণ `==` নিজে থেকে টাইপ বদলে ফেলে অদ্ভুত ফলাফল দিতে পারে। আরেকটি খুব সাধারণ ভুল হয় ডিফল্ট মান বসানোর সময়। ধরুন, একজন পাঠক আজ ০ পাতা পড়েছেন (`pages = 0`)। আপনি যদি `pages || 10` লেখেন, তবে JavaScript `0`-কে মিথ্যা (`falsy`) ধরে নিয়ে ফলাফল `10` বানিয়ে দেবে! অথচ `0` একটি সম্পূর্ণ বৈধ সংখ্যা। এই সমস্যার সমাধান হলো নালিশ কোয়ালেসিং অপারেটর (`??`)। এটি কেবল মানটি `null` বা `undefined` হলেই ডিফল্ট মান বসায়, তাই বৈধ `0` বা খালি স্ট্রিং `""` অক্ষত থাকে।',
          },
          {
            kind: 'list',
            items: [
              'তুলনা করার সময় সবসময় `===` এবং `!==` ব্যবহার করুন।',
              'টেক্সট থেকে সংখ্যায় রূপান্তর করতে `Number(input)` ব্যবহার করুন এবং ফলাফল `NaN` কি না তা চেক করুন।',
              '`0` বা `""` বৈধ মান হলে ডিফল্ট মান দিতে `||`-এর বদলে `??` ব্যবহার করুন।',
            ],
          },
          {
            kind: 'callout',
            title: 'টাইপ ঠিক থাকলেও লজিক ভুল হতে পারে',
            text: 'TypeScript দেখে যে আপনার ভ্যারিয়েবলটি `number` কি না। কিন্তু আপনি ভুল করে `??`-এর জায়গায় `||` লিখলে বা নেস্টেড অবজেক্ট কপি না করে মিউটেট (mutate) করলে কোডে কোনো টাইপ এরর আসবে না, অথচ অ্যাপের হিসাব ভুল হবে। তাই JavaScript-এর এই মূল আচরণগুলো মাথায় রাখা খুবই জরুরি।',
          },
        ],
      },
    ],
    takeaways: [
      '`const` ভ্যারিয়েবলের নামটিকে স্থির রাখে, কিন্তু অবজেক্টের ভেতরের প্রপার্টি পরিবর্তন আটকায় না।',
      'স্প্রেড অপারেটর (`...`) শুধু প্রথম স্তরের কপি (shallow copy) করে; ভেতরের নেস্টেড অবজেক্ট আলাদা করে কপি করতে হয়।',
      '`null` বা `undefined` ছাড়া বৈধ `0` ও `""` ধরে রাখতে ডিফল্ট মানের জন্য `??` অপারেটর ব্যবহার করুন।',
    ],
    exercise: {
      title: 'মূল বইয়ের অগ্রগতি না বদলে নতুন অগ্রগতি তৈরি',
      description:
        '`current` নামের একটি বইয়ের অবজেক্ট দেওয়া আছে যার ভেতর `progress: { page: 10 }` রয়েছে। এমনভাবে `next` নামের একটি নতুন অবজেক্ট তৈরি করুন যেন সেটির `progress.page` ৫ বেড়ে `15` হয়, কিন্তু মূল `current.progress.page` আগের মতোই `10` থাকে। দুটো মানই কনসোলে প্রিন্ট করে দেখান।',
      starterCode: `const current = { title: "ভিত্তি", progress: { page: 10 } };

// মূল অবজেক্ট ও ভেতরের progress আলাদা রেখে next তৈরি করুন
const next = {
  ...current,
};

console.log(current.progress.page); // 10 থাকতে হবে
console.log(next.progress.page); // 15 হতে হবে`,
      solution: `const current = { title: "ভিত্তি", progress: { page: 10 } };
const next = {
  ...current,
  progress: { ...current.progress, page: current.progress.page + 5 },
};

console.log(current.progress.page); // 10
console.log(next.progress.page); // 15`,
      explanation:
        'আমরা বাইরের অবজেক্টটি `{ ...current }` দিয়ে কপি করার পাশাপাশি ভেতরের `progress` অবজেক্টটিকেও `{ ...current.progress, page: current.progress.page + 5 }` দিয়ে নতুন করে তৈরি করেছি। ফলে মূল `current` অবজেক্টের ডেটা একদম অক্ষত থেকেছে।',
    },
    quiz: {
      question: 'পাঠকের পড়া পৃষ্ঠার সংখ্যা `const zero = 0` হলে নিচের কোন এক্সপ্রেশনটি `0` মানটিকে অক্ষত রাখবে?',
      options: ['zero || 10', 'zero ?? 10', 'Boolean(zero)', 'zero === undefined ? undefined : 10'],
      answer: 1,
      explanation:
        '`0` যেহেতু falsy মান, তাই `zero || 10` দিলে ফলাফল `10` হয়ে যাবে। কিন্তু `??` (nullish coalescing) অপারেটর কেবল মানটি `null` বা `undefined` হলেই ডান পাশের মান নেয়; তাই `zero ?? 10` সঠিকভাবে `0` রিটার্ন করবে।',
    },
    references: [
      {
        label: 'MDN: const statement',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const',
      },
      {
        label: 'MDN: Spread syntax (...)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax',
      },
      {
        label: 'MDN: Nullish coalescing operator (??)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing',
      },
    ],
  },
  {
    id: 'primitive-types',
    title: 'মৌলিক টাইপ (Primitives) ও ইনফারেন্স',
    subtitle: 'প্রতিদিনের প্রোগ্রামিংয়ে দরকারি মৌলিক টাইপ চেনা এবং কম্পাইলারের নিজস্ব অনুমানশক্তি (inference) কাজে লাগানো।',
    part: 1,
    duration: 14,
    level: 'শুরুর পাঠ',
    objectives: [
      '`string`, `number` ও `boolean` টাইপের সঠিক ব্যবহার এবং ছোট হাতের নামের নিয়ম জানা।',
      'TypeScript কখন নিজে থেকেই টাইপ বুঝে নেয় (Type Inference) এবং কখন আমাদের লিখে দিতে হয় তা বোঝা।',
      'টাইপের চুক্তি এবং বাস্তব সংখ্যার ভ্যালিডেশনের (যেমন পূর্ণসংখ্যা বা ধনাত্মক সংখ্যা) পার্থক্য শেখা।',
    ],
    sections: [
      {
        id: 'primitives-common-values',
        title: 'প্রতিদিনের তিন সঙ্গী: string, number এবং boolean',
        blocks: [
          {
            kind: 'paragraph',
            text: 'যেকোনো অ্যাপ বানাতে গেলে সবচেয়ে বেশি কাজে লাগে তিনটি মৌলিক বা প্রিমিটিভ (primitive) টাইপ: লেখা বা নামের জন্য `string`, যেকোনো সংখ্যার জন্য `number`, আর হ্যাঁ/না বা সত্য/মিথ্যা বোঝাতে `boolean`। যেমন একটি বইয়ের দোকানে বইয়ের নাম হবে `string`, দাম হবে `number`, আর বইটি স্টকে আছে কি না তা হবে `boolean`। একটি বিষয় খেয়াল রাখবেন: টাইপ লেখার সময় সবসময় ছোট হাতের অক্ষরে `string`, `number`, `boolean` লিখবেন—বড় হাতের `String` বা `Number` নয়। আর JavaScript-এ পূর্ণসংখ্যা (যেমন `250`) এবং দশমিক সংখ্যা (যেমন `250.5`) দুটোর জন্যই একটাই টাইপ—`number`।',
          },
          {
            kind: 'code',
            filename: 'primitive-receipt.ts',
            language: 'typescript',
            caption: 'মৌলিক টাইপের ব্যবহার এবং মেথডের রিটার্ন টাইপ খেয়াল রাখা।',
            code: `const title: string = "ভিত্তি";
const price: number = 250.5;
const completed: boolean = false;

// toFixed(2) সংখ্যাকে সুন্দর দশমিক লেখায় (string) পরিণত করে
const priceLabel: string = price.toFixed(2);
console.log(title + ": " + priceLabel + " টাকা", completed);

if (false) {
  // @ts-expect-error: toFixed-এর ফলাফল একটি string, তাই number ভ্যারিয়েবলে রাখা যাবে না।
  const wrongPrice: number = price.toFixed(2);
  console.log(wrongPrice);
}`,
          },
          {
            kind: 'paragraph',
            text: 'উপরের কোডে `price.toFixed(2)` কল করার পর ফলাফলটি কিন্তু আর `number` থাকে না, সেটি `"250.50"` নামের একটি `string` হয়ে যায়। তাই সেটিকে আবার `number` টাইপের ভ্যারিয়েবলে রাখতে গেলে TypeScript সাথে সাথে ভুল ধরে ফেলে।',
          },
        ],
      },
      {
        id: 'primitives-inference-and-widening',
        title: 'টাইপ ইনফারেন্স: কম্পাইলার যখন নিজেই বুদ্ধিমান',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনি যখন `let pages = 10` লেখেন, তখন আলাদা করে `: number` না লিখলেও TypeScript ডান পাশের `10` দেখেই বুঝে নেয় যে `pages` একটি `number`। কম্পাইলারের এই নিজে থেকে টাইপ বুঝে নেওয়ার ক্ষমতাকে বলে টাইপ ইনফারেন্স (Type Inference)। তাই প্রতিটি সাধারণ ভ্যারিয়েবলে অকারণে টাইপ লিখে কোড লম্বা করার দরকার নেই। আবার মজার বিষয় হলো, `const mode = "read"` লিখলে যেহেতু `mode` আর কখনো বদলানো যাবে না, TypeScript এর টাইপ শুধু সাধারণ `string` না ধরে আরও সুনির্দিষ্ট `"read"` হিসেবে ধরে রাখে। তবে `const settings = { size: 16 }` লিখলে যেহেতু অবজেক্টের প্রপার্টি পরে বদলানো সম্ভব, তাই `settings.size`-এর টাইপ হয় সাধারণ `number`।',
          },
          {
            kind: 'code',
            filename: 'inference.ts',
            language: 'typescript',
            caption: 'ভ্যারিয়েবল ও অ্যারের কলব্যাকে স্বয়ংক্রিয় টাইপ ইনফারেন্স।',
            code: `let pages = 10; // স্বয়ংক্রিয়ভাবে number হিসেবে চিনে নিয়েছে
pages = 12;

const mode = "read"; // টাইপ হলো নির্দিষ্ট "read"
const settings = { size: 16 };
settings.size = 18; // অবজেক্টের প্রপার্টি number হওয়ায় নতুন সংখ্যা বসানো যাচ্ছে

const durations = [10, 15, 20];
// map-এর ভেতর minutes যে number, তা কম্পাইলার নিজেই জানে
const labels = durations.map((minutes) => minutes.toFixed(0) + " মিনিট");
console.log(mode, pages, settings.size, labels);

if (false) {
  // @ts-expect-error: pages-এর টাইপ number, তাই তাতে string বসানো যাবে না।
  pages = "বারো";
}`,
          },
          {
            kind: 'paragraph',
            text: '`durations.map(...)`-এর ভেতর `minutes` প্যারামিটারে আমাদের কোনো টাইপ লিখতে হয়নি। অ্যারেটি কোন টাইপের তা দেখেই TypeScript কলব্যাক ফাংশনের প্যারামিটারের টাইপ ঠিক করে নিয়েছে—একে বলে কনটেক্সচুয়াল টাইপিং (Contextual Typing)।',
          },
        ],
      },
      {
        id: 'primitives-other-primitives',
        title: 'বিশাল সংখ্যার জন্য bigint এবং অনন্য পরিচয়ের জন্য symbol',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সাধারণ হিসাব-নিকাশের জন্য `number` যথেষ্ট হলেও, অত্যন্ত বিশাল পূর্ণসংখ্যা নিখুঁতভাবে রাখার জন্য আছে `bigint` (যেমন সংখ্যার শেষে `n` বসিয়ে `100n`)। মনে রাখবেন, `number` আর `bigint` একসাথে সরাসরি যোগ-বিয়োগ করা যায় না। এছাড়া অবজেক্টের ভেতর একদম ইউনিক বা অনন্য কী (`key`) তৈরির জন্য আছে `symbol`। প্রতিদিনের সাধারণ ফর্ম বা বিলের কোডে এগুলো খুব একটা না লাগলেও চিনে রাখা ভালো।',
          },
          {
            kind: 'list',
            items: [
              'দাম, বয়স, পাতা বা সময়ের সাধারণ হিসাবে সবসময় `number` ব্যবহার করুন।',
              'সাধারণ `number`-এর নিরাপদ সীমার চেয়েও বড় পূর্ণসংখ্যা লাগলে তবেই `bigint` নিন।',
              'অবজেক্টে নামের সংঘর্ষ এড়াতে বিশেষ ক্ষেত্রে `symbol` ব্যবহৃত হয়।',
            ],
          },
        ],
      },
      {
        id: 'primitives-explicit-boundaries',
        title: 'তাহলে আমরা টাইপ অ্যানোটেশন (Annotation) কখন লিখব?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সহজ নিয়ম হলো: ভ্যারিয়েবলের শুরুতে মান দেওয়া থাকলে ইনফারেন্সের ওপর ছেড়ে দিন, কিন্তু ফাংশনের প্যারামিটার এবং গুরুত্বপূর্ণ ফাংশনের রিটার্ন টাইপে স্পষ্ট করে টাইপ অ্যানোটেশন (`: number`, `: string`) লিখে দিন। আরেকটি গুরুত্বপূর্ণ বিষয় মনে রাখবেন—TypeScript-এ `number` টাইপ মানে কিন্তু এর ভেতর ঋণাত্মক সংখ্যা (`-5`), ভগ্নাংশ (`2.5`), এমনকি `NaN` বা `Infinity`-ও থাকতে পারে! তাই আপনার অ্যাপে যদি নিয়ম থাকে যে "পড়ার সময় অবশ্যই ধনাত্মক পূর্ণসংখ্যা হতে হবে", তবে সেটি ফাংশনের ভেতর `Number.isInteger()` এবং শর্ত দিয়ে রানটাইমে চেক করতে হবে।',
          },
          {
            kind: 'callout',
            title: 'as number লিখলেই লেখা সংখ্যা হয়ে যায় না!',
            text: '`value as number`-কে বলে টাইপ অ্যাসার্শন (Type Assertion)। এটি কেবল কম্পাইলারকে চুপ করানোর একটি দাবি; এটি রানটাইমে কোনো স্ট্রিংকে সংখ্যায় রূপান্তর করে না। সত্যিকারের রূপান্তরের জন্য `Number(value)` ব্যবহার করুন এবং ফলাফলটি বৈধ কি না তা পরীক্ষা করুন।',
          },
        ],
      },
    ],
    takeaways: [
      'সাধারণ লেখার জন্য `string`, সংখ্যার জন্য `number` এবং সত্য-মিথ্যার জন্য ছোট হাতের `boolean` ব্যবহার করুন।',
      'সাধারণ ভ্যারিয়েবল ও কলব্যাকে TypeScript-এর নিজস্ব টাইপ ইনফারেন্স কাজে লাগান, আর ফাংশনের বাউন্ডারিতে স্পষ্ট টাইপ লিখুন।',
      '`number` টাইপে `NaN` বা ঋণাত্মক সংখ্যাও থাকতে পারে, তাই প্রয়োজনীয় সীমা ও পূর্ণসংখ্যা যাচাই করতে রানটাইম চেক রাখুন।',
    ],
    exercise: {
      title: 'ইউজার ইনপুট থেকে পড়ার মিনিট যাচাই করা',
      description:
        '`parseMinutes` নামের একটি ফাংশন লিখুন, যা `input: string` নেবে এবং সেটিকে যাচাই করে শূন্য বা তার বেশি পূর্ণসংখ্যা (`number`) রিটার্ন করবে। যদি ইনপুট খালি হয়, কিংবা সংখ্যাটি `NaN`, `Infinity`, ঋণাত্মক বা ভগ্নাংশ হয়, তবে `throw new Error(...)` দিয়ে স্পষ্ট এরর ছুড়ে দেবে। `"30"` এবং `"0"` দিয়ে ফাংশনটি কল করে দেখান।',
      starterCode: `function parseMinutes(input: string): number {
  // ১. খালি স্ট্রিং কি না চেক করুন
  // ২. Number(input) দিয়ে রূপান্তর করে পূর্ণসংখ্যা ও >= 0 কি না যাচাই করুন
  return 0;
}

console.log(parseMinutes("30"));
console.log(parseMinutes("0"));`,
      solution: `function parseMinutes(input: string): number {
  if (input.trim() === "") {
    throw new Error("মিনিট লিখুন");
  }
  const minutes = Number(input);
  if (!Number.isFinite(minutes) || !Number.isInteger(minutes) || minutes < 0) {
    throw new Error("মিনিট শূন্য বা ধনাত্মক পূর্ণসংখ্যা হতে হবে");
  }
  return minutes;
}

console.log(parseMinutes("30")); // 30
console.log(parseMinutes("0")); // 0`,
      explanation:
        'JavaScript-এ `Number("")` বা `Number("   ")` দিলে সেটি `0` হয়ে যায়! তাই শুরুতেই `input.trim() === ""` দিয়ে খালি লেখা আটকে দেওয়া হয়েছে। এরপর `Number.isFinite` দিয়ে `NaN`/`Infinity` এবং `Number.isInteger` দিয়ে ভগ্নাংশ বাদ দিয়ে তবেই নিরাপদ সংখ্যা রিটার্ন করা হয়েছে।',
    },
    quiz: {
      question: '`const settings = { size: 16 }` লিখলে TypeScript সাধারণত `settings.size`-এর টাইপ কী হিসেবে ধরে নেয়?',
      options: [
        'শুধু নির্দিষ্ট literal 16',
        'number',
        'স্বয়ংক্রিয়ভাবে readonly number',
        'unknown',
      ],
      answer: 1,
      explanation:
        '`const` দিয়ে অবজেক্ট ডিক্লেয়ার করলেও তার ভেতরের প্রপার্টি (`settings.size = 18`) পরে পরিবর্তন করা যায়। তাই TypeScript প্রপার্টিটিকে শুধু `16` না ধরে সাধারণ `number` হিসেবে ইনফার (infer) করে।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Everyday Types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
      },
      {
        label: 'TypeScript Handbook: Type Inference',
        url: 'https://www.typescriptlang.org/docs/handbook/type-inference.html',
      },
      {
        label: 'MDN: Number.isFinite()',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite',
      },
    ],
  },
  {
    id: 'arrays-tuples',
    title: 'Array ও Tuple',
    subtitle: 'একই ধরনের অনেক ডেটার তালিকা এবং নির্দিষ্ট অবস্থানের ছোট ডেটা গুছিয়ে রাখার নিয়ম।',
    part: 1,
    duration: 16,
    level: 'শুরুর পাঠ',
    objectives: [
      'নির্দিষ্ট টাইপের অ্যারে (`number[]` বা `string[]`) তৈরি ও নিরাপদে ব্যবহার করা।',
      'কখন সাধারণ অ্যারের বদলে টাপল (Tuple) ব্যবহার করতে হয় তা উদাহরণসহ বোঝা।',
      '`readonly` অ্যারে ব্যবহার করে ফাংশনের ভেতর অপ্রয়োজনীয় পরিবর্তন (mutation) বন্ধ করা।',
    ],
    sections: [
      {
        id: 'arrays-element-contracts',
        title: 'একই ধরনের ডেটার তালিকা: Array',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, আপনি প্রতিদিন কত মিনিট করে বই পড়েছেন তার একটি তালিকা রাখতে চান। এই তালিকায় কখনো ৩টি সংখ্যা থাকতে পারে, কখনো ৩০টি, আবার শুরুতে তালিকাটি খালিও থাকতে পারে। একই ধরনের এমন পরিবর্তনশীল তালিকার জন্য আমরা ব্যবহার করি অ্যারে (`Array`)। TypeScript-এ সংখ্যার অ্যারে বোঝাতে `number[]` (অথবা `Array<number>`) লেখা হয়। এর সুবিধা হলো, এই তালিকায় কেউ ভুল করে সংখ্যার বদলে টেক্সট ঢোকাতে (`push`) চাইলে কম্পাইলার সাথে সাথে বাধা দেবে।',
          },
          {
            kind: 'code',
            filename: 'session-array.ts',
            language: 'typescript',
            caption: 'সংখ্যার অ্যারেতে নতুন মান যোগ, বাছাই এবং মোট যোগফল বের করা।',
            code: `const sessions: number[] = [10, 20];
sessions.push(15); // বৈধ, কারণ 15 একটি সংখ্যা

const longSessions = sessions.filter((minutes) => minutes >= 15);
const total = sessions.reduce((sum, minutes) => sum + minutes, 0);
const first = sessions.at(0);

console.log(longSessions, total, first ?? 0);

if (false) {
  // @ts-expect-error: number[] তালিকায় string রাখা যাবে না।
  sessions.push("পনেরো");
}`,
          },
          {
            kind: 'paragraph',
            text: 'একটি সূক্ষ্ম বিষয় খেয়াল করুন: `sessions.at(0)` কল করলে এর রিটার্ন টাইপ আসে `number | undefined`। কেন? কারণ কম্পাইলার জানে যে অ্যারেটি খালিও হতে পারে! তাই আমরা `first ?? 0` লিখে নিরাপদ ফল নিয়েছি।',
          },
        ],
      },
      {
        id: 'tuples-position-contracts',
        title: 'টাপল (Tuple): যখন প্রতিটি ঘরের অবস্থান ও সংখ্যা নির্দিষ্ট',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কখনো কখনো তালিকায় কয়টি উপাদান থাকবে এবং কোন ঘরে কী বসবে তা একদম নির্দিষ্ট থাকে। যেমন ম্যাপে ঢাকার অবস্থান বোঝাতে ঠিক দুটি সংখ্যাই লাগে—প্রথমে অক্ষাংশ (`latitude`) এবং পরে দ্রাঘিমাংশ (`longitude`)। এখানে ৩টি সংখ্যা বা ১টি সংখ্যা দিলে চলবে না। এমন নির্দিষ্ট দৈর্ঘ্য ও নির্দিষ্ট ক্রমের তালিকাকে বলে টাপল (`Tuple`)। টাপলের ভেতর প্রতিটি ঘরের একটি নামও (`[latitude: number, longitude: number]`) দেওয়া যায়, যাতে কোড পড়লে সহজেই বোঝা যায় কোন সংখ্যাটি কী বোঝাচ্ছে।',
          },
          {
            kind: 'code',
            filename: 'coordinate-tuple.ts',
            language: 'typescript',
            caption: 'নির্দিষ্ট দুটি সংখ্যার অবস্থানের জন্য Tuple-এর ব্যবহার।',
            code: `// ঠিক দুটি সংখ্যার অপরিবর্তনীয় Tuple চুক্তি
type Coordinate = readonly [latitude: number, longitude: number];

function coordinateLabel([latitude, longitude]: Coordinate): string {
  return latitude.toFixed(2) + ", " + longitude.toFixed(2);
}

const dhaka: Coordinate = [23.81, 90.41];
console.log(coordinateLabel(dhaka));

if (false) {
  // @ts-expect-error: Coordinate-এ ঠিক ২টি সংখ্যা থাকতে হবে, ৩টি নয়।
  const invalid: Coordinate = [23.81, 90.41, 10];
  console.log(invalid);
}`,
          },
          {
            kind: 'paragraph',
            text: 'সাধারণ অ্যারে এবং টাপলের পার্থক্য খুব স্পষ্ট: `number[]`-এ যেকোনো সংখ্যক সংখ্যা থাকতে পারে, কিন্তু `[number, number]` টাপলে ঠিক দুটি সংখ্যাই থাকতে হবে। আবার `[string, number]` টাপলে প্রথম ঘরে লেখা এবং দ্বিতীয় ঘরে সংখ্যা বসবে—ক্রম উল্টে দিলে এরর আসবে।',
          },
        ],
      },
      {
        id: 'tuples-optional-and-runtime-length',
        title: 'টাপল কি রানটাইমে নতুন ডেটা স্ট্রাকচার তৈরি করে?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, JavaScript-এ কিন্তু টাপল নামে আলাদা কোনো জিনিস নেই! কম্পাইল হওয়ার পর টাপলও একটি সাধারণ JavaScript অ্যারেতেই পরিণত হয়। এমনকি টাপলের শুরুতে `readonly` না লিখলে সাধারণ টাপলে `.push()` করাও অনেক সময় কম্পাইলার আটকাতে পারে না। তাই টাপল ব্যবহার করার সময় `readonly` যোগ করা খুবই ভালো অভ্যাস।',
          },
          {
            kind: 'callout',
            title: 'বাইরের ডেটা যাচাই না করে Tuple ধরে নেবেন না',
            text: 'সার্ভার বা API থেকে কোনো JSON অ্যারে আসলে শুধু `as Coordinate` লিখে সেটিকে টাপল বানিয়ে ফেলবেন না। রানটাইমে আগে চেক করে নিন সেটি আসলেই ২ ঘরের অ্যারে কি না এবং ভেতরের মানগুলো সংখ্যা কি না।',
          },
        ],
      },
      {
        id: 'arrays-readonly-and-copying',
        title: 'readonly অ্যারে: শুধু পড়ব, মূল তালিকা নষ্ট করব না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, একটি ফাংশনের কাজ হলো শুধু তালিকার সংখ্যাগুলো যোগ করা। সেই ফাংশনটি যদি ভুল করে মূল তালিকার ভেতর নতুন সংখ্যা `.push()` করে বা `.sort()` করে তালিকাটি উল্টেপাল্টে দেয়, তবে প্রোগ্রামের অন্য জায়গায় ঝামেলা হতে পারে। তাই যে ফাংশন শুধু তালিকা থেকে ডেটা পড়বে, তার প্যারামিটারে `readonly number[]` লিখুন। এতে ফাংশনের ভেতর কেউ ভুল করেও তালিকাটি বদলাতে পারবে না। আর আপনি চাইলে সাধারণ পরিবর্তনশীল অ্যারেও (`number[]`) অনায়াসে এই ফাংশনে পাঠাতে পারবেন!',
          },
          {
            kind: 'list',
            items: [
              'একই ধরনের অনেক ডেটার তালিকার জন্য সাধারণ অ্যারে (`T[]`) ব্যবহার করুন।',
              '২-৩টি নির্দিষ্ট অবস্থানের মান একসাথে রিটার্ন করতে বা রাখতে `readonly` টাপল নিন।',
              'ফাংশনের ইনপুট অ্যারে পরিবর্তন করার দরকার না থাকলে প্যারামিটারে `readonly` দিন।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'অ্যারে (`number[]`) একই ধরনের যেকোনো সংখ্যক উপাদানের তালিকা বোঝায়।',
      'টাপল (`readonly [number, number]`) নির্দিষ্ট কয়টি ঘর এবং কোন ঘরে কোন টাইপ থাকবে তা নির্ধারণ করে।',
      '`readonly` কীওয়ার্ডটি কম্পাইল টাইমে ভুল করে অ্যারে পরিবর্তন (mutation) করা থেকে আমাদের বাঁচায়।',
    ],
    exercise: {
      title: 'পড়ার সেশনের সংখ্যা ও মোট সময় একসাথে রিটার্ন করা',
      description:
        '`summarize` নামের একটি ফাংশন লিখুন, যা `sessions: readonly number[]` ইনপুট নেবে এবং একটি `readonly [count: number, total: number]` টাপল রিটার্ন করবে। এখানে প্রথম সংখ্যাটি হবে মোট কয়টি সেশন (`count`) এবং দ্বিতীয়টি হবে মোট কত মিনিট (`total`)। খালি অ্যারে `[]` পাঠালে ফলাফল `[0, 0]` আসতে হবে।',
      starterCode: `function summarize(
  sessions: readonly number[]
): readonly [count: number, total: number] {
  // এখানে মোট মিনিট হিসাব করে [count, total] রিটার্ন করুন
  return [0, 0];
}

const [count, total] = summarize([10, 20, 15]);
console.log(count, total);
console.log(summarize([]));`,
      solution: `function summarize(
  sessions: readonly number[]
): readonly [count: number, total: number] {
  const total = sessions.reduce((sum, minutes) => sum + minutes, 0);
  return [sessions.length, total];
}

const [count, total] = summarize([10, 20, 15]);
console.log(count, total); // 3 45
console.log(summarize([])); // [0, 0]`,
      explanation:
        'ফাংশনটি ইনপুট তালিকা পরিবর্তন করে না বলে `readonly number[]` নেওয়া হয়েছে। আর ফলাফলে ঠিক দুটি নির্দিষ্ট মান (সেশন সংখ্যা ও মোট মিনিট) ফেরত দিতে আমরা নামযুক্ত `readonly` টাপল ব্যবহার করেছি। `reduce`-এ প্রাথমিক মান `0` দেওয়ায় খালি অ্যারেতেও নিরাপদে `[0, 0]` পাওয়া যায়।',
    },
    quiz: {
      question: 'TypeScript-এ Tuple সম্পর্কে নিচের কোন কথাটি সঠিক?',
      options: [
        'Tuple রানটাইমে নিজে থেকেই অ্যারের দৈর্ঘ্য চেক করে এরর দেয়',
        'readonly tuple কম্পাইল হয়ে JavaScript-এ সম্পূর্ণ নতুন এক ডেটা স্ট্রাকচার তৈরি করে',
        'Tuple কম্পাইল টাইমে নির্দিষ্ট অবস্থান ও দৈর্ঘ্যের চুক্তি দেয়, কিন্তু রানটাইমে এটি সাধারণ অ্যারেই থাকে',
        'সাধারণ number[] সবসময় কেবল দুটি উপাদানই রাখতে পারে',
      ],
      answer: 2,
      explanation:
        'Tuple-এর নিয়মকানুন সবই কম্পাইল টাইমে TypeScript চেক করে। কম্পাইল হওয়ার পর JavaScript-এ এটি একটি সাধারণ অ্যারে হিসেবেই থাকে।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Tuple Types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types',
      },
      {
        label: 'TypeScript TSConfig: noUncheckedIndexedAccess',
        url: 'https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html',
      },
      {
        label: 'MDN: Array.prototype.at()',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at',
      },
    ],
  },
  {
    id: 'objects-interfaces',
    title: 'Object ও Interface',
    subtitle: 'বাস্তব জীবনের ডেটা অবজেক্ট আকারে সাজানো, ঐচ্ছিক প্রপার্টি সামলানো এবং বানান ভুল ধরা।',
    part: 2,
    duration: 17,
    level: 'শুরুর পাঠ',
    objectives: [
      '`interface` ব্যবহার করে অবজেক্টের গঠন (shape) পরিষ্কারভাবে তৈরি করা।',
      'ঐচ্ছিক (`?`) এবং অপরিবর্তনীয় (`readonly`) প্রপার্টি কীভাবে কাজ করে তা বোঝা।',
      'নতুন অবজেক্ট লেখার সময় অতিরিক্ত প্রপার্টি বা বানান ভুল কীভাবে ধরা পড়ে (Excess Property Check) তা জানা।',
    ],
    sections: [
      {
        id: 'objects-domain-shapes',
        title: 'অবজেক্টের গঠন বা Shape সাজানো: Interface',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একটি বইয়ের অনেকগুলো তথ্য থাকে—যেমন তার আইডি (`id`), নাম (`title`), দাম (`price`) এবং হয়তো পাঠকের ছোট একটি নোট (`note`)। এই সম্পর্কিত তথ্যগুলো আমরা একটি অবজেক্টে গুছিয়ে রাখি। কিন্তু শুধু সাধারণ `object` বা `{}` টাইপ লিখলে TypeScript জানবে না ওই অবজেক্টের ভেতর আসলে কী কী প্রপার্টি থাকা উচিত। তাই অবজেক্টের একটি পরিষ্কার নকশা বা চুক্তি তৈরি করতে আমরা ব্যবহার করি `interface`। একবার `interface Book` লিখে নিলে আপনি প্রোগ্রামের যেকোনো জায়গায় সেই নামটি বারবার ব্যবহার করতে পারবেন।',
          },
          {
            kind: 'code',
            filename: 'book-interface.ts',
            language: 'typescript',
            caption: 'Interface দিয়ে বইয়ের অবজেক্টের গঠন নির্ধারণ এবং নিরাপদ ব্যবহার।',
            code: `interface Book {
  readonly id: string;
  title: string;
  price: number;
  note?: string; // ? দেওয়ার মানে এই প্রপার্টিটি নাও থাকতে পারে
}

function bookLabel(book: Book): string {
  // note না থাকলে বা undefined হলে "নোট নেই" বসবে
  const note = book.note?.trim() ?? "নোট নেই";
  return book.title + ": " + book.price.toFixed(2) + " টাকা (" + note + ")";
}

console.log(bookLabel({ id: "b1", title: "ভিত্তি", price: 200 }));`,
          },
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, `interface` কেবল কম্পাইলারকে অবজেক্টের আকার চেনায়; কম্পাইল হওয়ার পর JavaScript ফাইলে এর কোনো অস্তিত্ব থাকে না।',
          },
        ],
      },
      {
        id: 'objects-optional-and-readonly',
        title: 'ঐচ্ছিক প্রপার্টি (?) এবং অপরিবর্তনীয় প্রপার্টি (readonly)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সব বইয়ে যে পাঠকের নোট থাকবেই এমন কোনো কথা নেই। তাই আমরা `note?: string` লিখেছি। এই প্রশ্নবোধক চিহ্ন (`?`) বলে দেয় যে প্রপার্টিটি ঐচ্ছিক (optional)—অর্থাৎ অবজেক্টে `note` থাকতেও পারে, আবার নাও থাকতে পারে। যেহেতু এটি না থাকার সম্ভাবনা আছে, তাই সরাসরি `book.note.trim()` লিখলে TypeScript আপনাকে থামিয়ে দেবে! কারণ `book.note` তখন `undefined` হতে পারে। এজন্য আমরা নিরাপদে `book.note?.trim() ?? "নোট নেই"` ব্যবহার করেছি।',
          },
          {
            kind: 'paragraph',
            text: 'অন্যদিকে `readonly id: string` লেখার মানে হলো—বইয়ের নাম বা দাম পরে আপডেট করা গেলেও বইয়ের ইউনিক `id` যেন কেউ ভুল করে বদলে (`book.id = "new"`) না ফেলে। তবে অ্যারের মতোই মনে রাখবেন, `readonly` কেবল কম্পাইল টাইমের সুরক্ষা; এটি ভেতরের নেস্টেড অবজেক্টকে আপনাআপনি ফ্রিজ করে না।',
          },
          {
            kind: 'callout',
            title: 'Optional প্রপার্টি পড়ার সময় সবসময় সতর্ক থাকুন',
            text: 'ঐচ্ছিক প্রপার্টি মানেই সেখানে `undefined` আসার সুযোগ আছে। তাই সেটি ব্যবহার করার আগে অপশনাল চেইনিং (`?.`), `??` অথবা `if` কন্ডিশন দিয়ে চেক করে নেওয়ার অভ্যাস করুন।',
          },
        ],
      },
      {
        id: 'objects-interface-extension',
        title: 'একটি Interface থেকে আরেকটি Interface বাড়ানো (extends)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার দোকানে সাধারণ ছাপা বইয়ের পাশাপাশি ই-বুকও (`Ebook`) আছে। সাধারণ বইয়ের সব তথ্য (`id`, `title`) ই-বুকেও থাকবে, শুধু বাড়তি হিসেবে একটি ডাউনলোড লিংক (`downloadUrl`) যোগ হবে। একই প্রপার্টিগুলো আবার কপি-পেস্ট না করে আমরা `interface Ebook extends Book` লিখতে পারি। এতে `Book`-এর সব নিয়ম আপনাআপনি `Ebook`-এ চলে আসবে!',
          },
          {
            kind: 'code',
            filename: 'ebook-interface.ts',
            language: 'typescript',
            caption: 'extends ব্যবহার করে পুরোনো Interface-এর সাথে নতুন প্রপার্টি যুক্ত করা।',
            code: `interface Book {
  id: string;
  title: string;
}

// Book-এর সব প্রপার্টির সাথে downloadUrl যুক্ত হলো
interface Ebook extends Book {
  downloadUrl: string;
}

const ebook: Ebook = {
  id: "e1",
  title: "টাইপের গল্প",
  downloadUrl: "https://example.com/books/e1.pdf",
};
console.log(ebook.title, ebook.downloadUrl);`,
          },
          {
            kind: 'paragraph',
            text: 'এখানেও `extends` শুধু টাইপের চুক্তিটাকেই বড় করেছে; রানটাইমে কোনো ক্লাস বা প্রোটোটাইপ তৈরি করেনি।',
          },
        ],
      },
      {
        id: 'objects-fresh-excess-properties',
        title: 'সরাসরি অবজেক্ট পাঠালে বাড়তি প্রপার্টি কেন ধরা পড়ে?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'TypeScript-এর একটি দারুণ বৈশিষ্ট্য হলো: কোনো ফাংশনে যতটুকু প্রপার্টি দরকার (যেমন শুধু `title`), আপনি যদি আগে থেকে তৈরি করা বড় একটি ভ্যারিয়েবল (যাতে `title` এবং `pages` দুটোই আছে) সেখানে পাঠান, TypeScript খুশি মনে তা গ্রহণ করবে। কিন্তু আপনি যদি ফাংশন কল করার সময় সরাসরি নতুন অবজেক্ট লিটারেল (`{ title: "ভিত্তি", pages: 100 }`) লিখে পাঠান, তখন সে বাড়তি `pages` প্রপার্টি দেখে এরর দেবে! কেন জানেন? কারণ সরাসরি নতুন অবজেক্ট লেখার সময় বাড়তি প্রপার্টি থাকা মানে প্রায়ই ডেভেলপার প্রপার্টির নামের বানান ভুল করেছেন। এই বিশেষ চেকটিকে বলে Excess Property Check।',
          },
          {
            kind: 'code',
            filename: 'fresh-object.ts',
            language: 'typescript',
            caption: 'আগে বানানো অবজেক্ট ভ্যারিয়েবল বনাম সরাসরি লেখা অবজেক্ট লিটারেল।',
            code: `interface BookTitle {
  title: string;
}

function printTitle(book: BookTitle): void {
  console.log(book.title);
}

// ভ্যারিয়েবলে রাখলে বাড়তি pages থাকলেও সমস্যা নেই (Structural Typing)
const richer = { title: "ভিত্তি", pages: 100 };
printTitle(richer);

if (false) {
  // @ts-expect-error: সরাসরি অবজেক্ট লিটারেলে বাড়তি প্রপার্টি (pages) দিলে বানান ভুলের আশঙ্কায় এরর দেয়।
  printTitle({ title: "ভিত্তি", pages: 100 });
}`,
          },
          {
            kind: 'list',
            items: [
              'অবজেক্টের প্রপার্টিগুলোর নাম ও টাইপ স্পষ্ট করতে `interface` ব্যবহার করুন।',
              'যেসব তথ্য সবসময় পাওয়া যায় না, সেগুলোতে `?` (optional) ব্যবহার করুন।',
              'সরাসরি অবজেক্ট লিটারেলে এরর পেলে দেখুন প্রপার্টির বানান ভুল হয়েছে কি না, কিংবা ইন্টারফেসটি আপডেট করা দরকার কি না।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'সাধারণ `object` লেখার বদলে `interface` দিয়ে কোন কোন প্রপার্টি থাকবে তা সুনির্দিষ্টভাবে লিখে দিন।',
      '`?` দিলে প্রপার্টিটি ঐচ্ছিক হয় এবং পড়ার সময় `undefined` সামলাতে হয়; আর `readonly` দিলে প্রপার্টিটি পুনরায় অ্যাসাইন করা যায় না।',
      'সরাসরি নতুন অবজেক্ট লিটারেল পাস করার সময় বানান ভুল ধরতে TypeScript বাড়তি প্রপার্টি চেক (Excess Property Check) করে।',
    ],
    exercise: {
      title: 'পাঠকের প্রোফাইল কার্ড তৈরি',
      description:
        '`Reader` নামের একটি `interface` তৈরি করুন যার ভেতর `readonly id: string`, `name: string` এবং ঐচ্ছিক `city?: string` থাকবে। এরপর `readerLabel` ফাংশন লিখুন, যা পাঠকের শহর দেওয়া থাকলে `"রিমা / ঢাকা"` এবং শহর না দেওয়া থাকলে `"সুমন / অজানা শহর"` রিটার্ন করবে।',
      starterCode: `interface Reader {
  // এখানে id, name এবং ঐচ্ছিক city প্রপার্টি লিখুন
}

function readerLabel(reader: Reader): string {
  // শহর না থাকলে "অজানা শহর" দেখান
  return "";
}

console.log(readerLabel({ id: "r1", name: "রিমা", city: "ঢাকা" }));
console.log(readerLabel({ id: "r2", name: "সুমন" }));`,
      solution: `interface Reader {
  readonly id: string;
  name: string;
  city?: string;
}

function readerLabel(reader: Reader): string {
  return reader.name + " / " + (reader.city ?? "অজানা শহর");
}

console.log(readerLabel({ id: "r1", name: "রিমা", city: "ঢাকা" }));
console.log(readerLabel({ id: "r2", name: "সুমন" }));`,
      explanation:
        '`city?: string` দেওয়ার কারণে দ্বিতীয় পাঠকের অবজেক্টে `city` না দিলেও কোনো এরর আসেনি। আর ফাংশনের ভেতর `reader.city ?? "অজানা শহর"` ব্যবহার করায় শহর `undefined` হলে সুন্দরভাবে বিকল্প লেখাটি দেখানো হচ্ছে।',
    },
    quiz: {
      question: 'আগে থেকে ভ্যারিয়েবলে রাখা অবজেক্টে বাড়তি প্রপার্টি থাকলে ফাংশন তা গ্রহণ করে, কিন্তু সরাসরি অবজেক্ট লিটারেল (`{ ... }`) পাঠালে এরর দেয় কেন?',
      options: [
        'Interface রানটাইমে পুরোনো অবজেক্টের বাড়তি প্রপার্টি মুছে দেয়',
        'সরাসরি লেখা নতুন অবজেক্ট লিটারেলে বানান ভুল বা অপ্রয়োজনীয় ফিল্ড ধরার জন্য Excess Property Check চলে',
        'পুরোনো ভ্যারিয়েবলের সব প্রপার্টি আপনাআপনি any হয়ে যায়',
        'strict মোড চালু থাকলে কোনো অবজেক্টেই বাড়তি প্রপার্টি রাখা যায় না',
      ],
      answer: 1,
      explanation:
        'সরাসরি অবজেক্ট লিটারেল লেখার সময় ডেভেলপাররা প্রায়ই প্রপার্টির নামের বানান ভুল করেন। তাই TypeScript সেখানে বাড়তি প্রপার্টি পেলে সতর্ক করে দেয়।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Object Types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html',
      },
      {
        label: 'TypeScript Handbook: Excess Property Checks',
        url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#excess-property-checks',
      },
      {
        label: 'TypeScript TSConfig: exactOptionalPropertyTypes',
        url: 'https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html',
      },
    ],
  },
  {
    id: 'aliases-unions',
    title: 'Type Alias, Union ও Intersection',
    subtitle: 'টাইপের সুন্দর নাম দেওয়া, "এটি অথবা ওটি" (Union) এবং "দুটোই একসাথে" (Intersection) প্রকাশ করা।',
    part: 2,
    duration: 17,
    level: 'শুরুর পাঠ',
    objectives: [
      '`type` অ্যালিয়াস দিয়ে যেকোনো জটিল বা পুনরাবৃত্তিমূলক টাইপের সহজ নাম দেওয়া।',
      'ইউনিয়ন (`|`) টাইপ ব্যবহার করে একাধিক গ্রহণযোগ্য ধরন সামলানো।',
      'ইন্টারসেকশন (`&`) টাইপ দিয়ে একাধিক অবজেক্টের শর্ত একসাথে যুক্ত করা।',
    ],
    sections: [
      {
        id: 'aliases-naming-contracts',
        title: 'টাইপের একটি সুন্দর নাম দিন: Type Alias',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একই টাইপ যদি কোডের দশ জায়গায় বারবার লিখতে হয়, তবে কোড দেখতেও অগোছালো লাগে আবার পরে পরিবর্তন করাও কঠিন হয়ে পড়ে। এজন্য আমরা `type` কীওয়ার্ড দিয়ে যেকোনো টাইপের একটি সুন্দর নাম দিতে পারি—একে বলে টাইপ অ্যালিয়াস (Type Alias)। যেমন `type BookId = string | number`। `interface` দিয়ে যেখানে মূলত অবজেক্টের গঠন লেখা হয়, `type` অ্যালিয়াস দিয়ে অবজেক্ট ছাড়াও প্রিমিটিভ, ইউনিয়ন, টাপল বা ফাংশনের টাইপেরও নাম দেওয়া যায়।',
          },
          {
            kind: 'paragraph',
            text: 'তবে একটি মজার বিষয় মনে রাখবেন: আপনি যদি `type ReaderId = string` এবং `type OrderId = string` লেখেন, দুটোর নাম আলাদা হলেও ভেতরে দুটোই কিন্তু সাধারণ `string`। তাই একটার মান আরেকটায় রাখলে TypeScript বাধা দেবে না। নামগুলো মূলত আমাদের কোড পড়ে সহজে বোঝার জন্যই কাজ করে।',
          },
        ],
      },
      {
        id: 'unions-alternative-values',
        title: 'ইউনিয়ন টাইপ (|): যখন মানটি এটি অথবা ওটি হতে পারে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, আপনার লাইব্রেরির পুরোনো বইগুলোর আইডি সংখ্যায় (`12`) লেখা ছিল, আর নতুন বইগুলোর আইডি লেখায় (`"B-0012"`)। এখন একটি ফাংশনকে যদি দুই ধরনের আইডিই গ্রহণ করতে হয়, তখন আমরা পাইপ চিহ্ন (`|`) দিয়ে ইউনিয়ন টাইপ লিখব: `string | number`। এর মানে হলো মানটি হয় `string` হবে, নয়তো `number` হবে। যেহেতু কম্পাইলার নিশ্চিত জানে না কোনটি আসবে, তাই সরাসরি `.toUpperCase()` কল করা যাবে না (কারণ সংখ্যায় তো আর বড় হাতের অক্ষর হয় না!)। আগে `typeof` দিয়ে চেক করে নিলে TypeScript বুঝে নেয় কোন রাস্তায় কোন মেথড নিরাপদ।',
          },
          {
            kind: 'code',
            filename: 'union-book-id.ts',
            language: 'typescript',
            caption: 'Union টাইপ দিয়ে সংখ্যা অথবা টেক্সট আইডি গ্রহণ ও সুন্দরভাবে ফরম্যাট করা।',
            code: `type BookId = string | number;

function formatBookId(id: BookId): string {
  // যদি সংখ্যা হয়, তবে সামনে B- এবং শূন্য বসিয়ে ফরম্যাট করব
  if (typeof id === "number") {
    return "B-" + id.toString().padStart(4, "0");
  }
  // উপরের if থেকে রিটার্ন হয়ে যাওয়ায় এখানে id নিশ্চিতভাবেই string!
  return id.trim().toUpperCase();
}

console.log(formatBookId(12)); // B-0012
console.log(formatBookId(" b-0012 ")); // B-0012

if (false) {
  // @ts-expect-error: boolean মান BookId (string | number)-এর অন্তর্ভুক্ত নয়।
  formatBookId(true);
}`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, `if (typeof id === "number")` ব্লকের ভেতর থেকে রিটার্ন করার পর নিচের লাইনে TypeScript নিজে থেকেই বুঝতে পেরেছে যে `id` এখন অবশ্যই `string`। এই বুদ্ধিদীপ্ত প্রক্রিয়াকে বলে ন্যারোয়িং (Narrowing)।',
          },
        ],
      },
      {
        id: 'intersections-combined-requirements',
        title: 'ইন্টারসেকশন টাইপ (&): যখন দুটো শর্তই একসাথে পূরণ করতে হবে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ইউনিয়ন (`|`) মানে যেমন "যেকোনো একটি", ইন্টারসেকশন (`&`) মানে হলো "সবগুলো একসাথে"। ধরুন, একটি বইয়ের তথ্যের জন্য আছে `Product` টাইপ (দাম ও কোড), আর গুদামে কয়টি আছে তার জন্য আছে `Stock` টাইপ (`quantity`)। এখন দোকানের ইনভেন্টরি হিসাব করতে গেলে এমন একটি অবজেক্ট লাগবে যার ভেতর `Product` এবং `Stock`—দুটোরই সব প্রপার্টি উপস্থিত আছে। তখন আমরা লিখব `Product & Stock`।',
          },
          {
            kind: 'code',
            filename: 'intersection-stock.ts',
            language: 'typescript',
            caption: 'Intersection (&) ব্যবহার করে একাধিক অবজেক্ট টাইপ জোড়া দেওয়া।',
            code: `type Product = { sku: string; price: number };
type Stock = { quantity: number };

// দুটো টাইপের সব প্রপার্টি একসাথে থাকতে হবে
type StockedProduct = Product & Stock;

function stockValue(product: StockedProduct): number {
  return product.price * product.quantity;
}

const book: StockedProduct = { sku: "TS-01", price: 300, quantity: 4 };
console.log(stockValue(book)); // 1200

// পরস্পরবিরোধী শর্ত দিলে কী হয়?
type ConflictingId = { id: string } & { id: number };
if (false) {
  // @ts-expect-error: কোনো id একই সাথে string এবং number হতে পারে না (never)।
  const impossible: ConflictingId = { id: 1 };
  console.log(impossible);
}`,
          },
          {
            kind: 'paragraph',
            text: 'সতর্ক থাকবেন: দুটি অবজেক্ট টাইপে যদি একই নামের প্রপার্টি ভিন্ন টাইপের হয় (যেমন এক জায়গায় `id: string` আর অন্য জায়গায় `id: number`), তবে তাদের ইন্টারসেকশন করলে `id`-এর টাইপ হয়ে যাবে `never`—কারণ দুনিয়ার কোনো মানই একই সাথে লেখা ও সংখ্যা হতে পারে না!',
          },
        ],
      },
      {
        id: 'aliases-choosing-union-or-intersection',
        title: 'কখন Union (|) আর কখন Intersection (&) নেবেন?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'খুব সহজ একটি উদাহরণ দিয়ে মনে রাখুন: ক্রেতা পেমেন্ট করবেন বিকাশে **অথবা** নগদে—এটি হলো ইউনিয়ন (`BkashPayment | NagadPayment`)। আর একটি অর্ডারে ক্রেতার ঠিকানা **এবং** পেমেন্টের তথ্য দুটোই থাকতে হবে—এটি হলো ইন্টারসেকশন (`AddressInfo & PaymentInfo`)।',
          },
          {
            kind: 'list',
            items: [
              'বারবার ব্যবহৃত টাইপকে ছোট ও অর্থবহ নাম দিতে `type` অ্যালিয়াস ব্যবহার করুন।',
              'একাধিক বিকল্পের যেকোনো একটি গ্রহণ করতে ইউনিয়ন (`|`) নিন।',
              'একাধিক অবজেক্টের প্রপার্টিগুলো একসাথে একটি অবজেক্টে পেতে ইন্টারসেকশন (`&`) ব্যবহার করুন।',
            ],
          },
          {
            kind: 'callout',
            title: 'টাইপ জোড়া দিলেই ডেটা আপনাআপনি জোড়া লাগে না',
            text: '`Product & Stock` কেবল কম্পাইল টাইমের একটি চুক্তি। রানটাইমে দুটি আলাদা অবজেক্টকে একত্র করতে চাইলে স্প্রেড অপারেটর (`{ ...product, ...stock }`) দিয়ে নতুন অবজেক্ট তৈরি করে নিতে হবে।',
          },
        ],
      },
    ],
    takeaways: [
      '`type` অ্যালিয়াস দিয়ে অবজেক্ট, ইউনিয়ন বা যেকোনো টাইপের একটি পরিষ্কার নাম দেওয়া যায়।',
      'ইউনিয়ন (`|`) একাধিক বিকল্পের অনুমতি দেয় এবং `typeof` বা শর্ত দিয়ে চেক করে নিরাপদে ব্যবহার করতে হয়।',
      'ইন্টারসেকশন (`&`) একাধিক টাইপের সব শর্ত একসাথে পূরণ করতে বাধ্য করে।',
    ],
    exercise: {
      title: 'লাইব্রেরির পেইড মেম্বারশিপ কার্ড',
      description:
        '`Member` টাইপে `{ name: string }` এবং `Membership` টাইপে `{ expiresYear: number }` রাখুন। এবার ইন্টারসেকশন (`&`) ব্যবহার করে `PaidMember` টাইপ তৈরি করুন। এরপর `memberLabel` ফাংশন লিখুন যা একটি `PaidMember` নিয়ে `"রিমা: সদস্যতা 2027 পর্যন্ত"` ফরম্যাটের লেখা রিটার্ন করবে।',
      starterCode: `type Member = { name: string };
type Membership = { expiresYear: number };
// এখানে Intersection দিয়ে PaidMember তৈরি করুন
type PaidMember = Member;

function memberLabel(member: PaidMember): string {
  return "";
}

const reader: PaidMember = { name: "রিমা", expiresYear: 2027 };
console.log(memberLabel(reader));`,
      solution: `type Member = { name: string };
type Membership = { expiresYear: number };
type PaidMember = Member & Membership;

function memberLabel(member: PaidMember): string {
  return member.name + ": সদস্যতা " + member.expiresYear + " পর্যন্ত";
}

const reader: PaidMember = { name: "রিমা", expiresYear: 2027 };
console.log(memberLabel(reader));`,
      explanation:
        '`PaidMember = Member & Membership` লেখার ফলে অবজেক্টটিতে `name` এবং `expiresYear` দুটি প্রপার্টিই থাকা বাধ্যতামূলক হয়েছে। ফলে `memberLabel` ফাংশনের ভেতর দুটি প্রপার্টিই নিরাপদে ব্যবহার করা গেছে।',
    },
    quiz: {
      question: '`type A = { id: string }` এবং `type B = { id: number }` হলে `A & B`-এর ভেতর `id` প্রপার্টির টাইপ কী হবে?',
      options: [
        'string অথবা number',
        'শুধু number, কারণ B পরে লেখা হয়েছে',
        'একই সাথে string ও number হওয়া অসম্ভব বলে id-এর টাইপ হবে never',
        'স্বয়ংক্রিয়ভাবে unknown হয়ে যাবে',
      ],
      answer: 2,
      explanation:
        'ইন্টারসেকশন (`&`) মানে দুটো শর্তই একসাথে সত্য হতে হবে। যেহেতু কোনো মান একই সময়ে `string` এবং `number` হতে পারে না, তাই `id`-এর টাইপ হয়ে যায় `never`।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Type Aliases',
        url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases',
      },
      {
        label: 'TypeScript Handbook: Union Types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types',
      },
      {
        label: 'TypeScript Handbook: Intersection Types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types',
      },
    ],
  },
  {
    id: 'literals-enums',
    title: 'Literal Types, as const ও Enum',
    subtitle: 'যেকোনো লেখার বদলে শুধু নির্দিষ্ট কয়েকটি অপশন অনুমোদন করা এবং বানান ভুল চিরতরে বন্ধ করা।',
    part: 2,
    duration: 16,
    level: 'শুরুর পাঠ',
    objectives: [
      'লিটারেল ইউনিয়ন (Literal Union) ব্যবহার করে সেটিংস বা স্ট্যাটাসের নির্দিষ্ট অপশন বেঁধে দেওয়া।',
      'সাধারণ `const` এবং `as const`-এর মধ্যে টাইপ ইনফারেন্সের পার্থক্য পরিষ্কারভাবে বোঝা।',
      '`enum` কীভাবে কাজ করে এবং কখন সাধারণ লিটারেল ইউনিয়নই বেশি সুবিধাজনক তা জানা।',
    ],
    sections: [
      {
        id: 'literals-limited-choices',
        title: 'যেকোনো string নয়, কেবল আমাদের নির্দিষ্ট অপশনগুলোই চলবে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, আপনার বই পড়ার অ্যাপে মাত্র দুটি থিম আছে—`"light"` আর `"dark"`। আপনি যদি থিম ভ্যারিয়েবলের টাইপ সাধারণ `string` দেন, তবে কেউ ভুল করে `"lite"` বা `"blue"` লিখলেও কম্পাইলার কিছু বলবে না! অথচ অ্যাপে নীল রঙের কোনো থিমই নেই। এই সমস্যার দারুণ সমাধান হলো লিটারেল ইউনিয়ন (`Literal Union`)। আমরা যদি `type Theme = "light" | "dark"` লিখি, তবে এই দুটি শব্দ ছাড়া অন্য যেকোনো কিছু লিখলেই কোড এডিটর সাথে সাথে লাল দাগ দিয়ে ভুল ধরিয়ে দেবে এবং অটো-কমপ্লিটে সঠিক অপশন দুটি দেখাবে।',
          },
          {
            kind: 'code',
            filename: 'literal-theme.ts',
            language: 'typescript',
            caption: 'Literal Union দিয়ে অ্যাপের থিম অপশন নির্দিষ্ট করে দেওয়া।',
            code: `type Theme = "light" | "dark";

function themeLabel(theme: Theme): string {
  return theme === "light" ? "হালকা থিম" : "গাঢ় থিম";
}

let selected: Theme = "light";
selected = "dark"; // বৈধ অপশন
console.log(themeLabel(selected));

if (false) {
  // @ts-expect-error: "blue" আমাদের Theme তালিকায় অনুমোদিত নয়।
  selected = "blue";
}`,
          },
          {
            kind: 'paragraph',
            text: 'শুধু টেক্সট নয়, আপনি চাইলে নির্দিষ্ট সংখ্যা বা বুলিয়ান দিয়েও লিটারেল টাইপ বানাতে পারেন (যেমন ফন্টের অনুমোদিত সাইজ `14 | 18 | 22`)।',
          },
        ],
      },
      {
        id: 'literals-const-inference',
        title: 'const বনাম as const: অবজেক্টের প্রপার্টি যখন নির্দিষ্ট রাখতে চান',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আগের অধ্যায়ে আমরা দেখেছি, `const preferences = { theme: "dark", fontSize: 18 }` লিখলে TypeScript ধরে নেয় `preferences.theme`-এর মান ভবিষ্যতে বদলে অন্য যেকোনো `string` হতে পারে। ফলে সেটিকে `Theme` (`"light" | "dark"`) প্যারামিটারে পাঠাতে গেলে এরর দেয়! এখন আমরা যদি কম্পাইলারকে বলতে চাই যে—"এই অবজেক্টের ভেতরের কোনো প্রপার্টিই আমরা বদলাব না, যে মানগুলো লেখা আছে সেগুলোকেই নির্দিষ্ট লিটারেল ও `readonly` হিসেবে ধরো"—তখন অবজেক্টের শেষে শুধু `as const` জুড়ে দিলেই কাজ শেষ!',
          },
          {
            kind: 'code',
            filename: 'const-preferences.ts',
            language: 'typescript',
            caption: 'as const ব্যবহার করে অবজেক্টের প্রপার্টিগুলোকে নির্দিষ্ট লিটারেল ও readonly রাখা।',
            code: `type Theme = "light" | "dark";

function describeTheme(theme: Theme): string {
  return theme === "dark" ? "রাতের পড়ার মোড" : "দিনের পড়ার মোড";
}

// as const দেওয়ায় theme-এর টাইপ সাধারণ string না হয়ে নির্দিষ্ট "dark" হয়েছে
const preferences = { theme: "dark", fontSize: 18 } as const;
const fontSteps = [14, 18, 22] as const;

console.log(describeTheme(preferences.theme), fontSteps[1]);

if (false) {
  // @ts-expect-error: as const দেওয়ার কারণে সব প্রপার্টি এখন readonly।
  preferences.fontSize = 20;
}`,
          },
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, `as const` কিন্তু শুধুই কম্পাইল টাইমের নির্দেশ; এটি রানটাইমে `Object.freeze()` কল করে না।',
          },
        ],
      },
      {
        id: 'enums-named-runtime-values',
        title: 'Enum: যখন কম্পাইলের পরেও নামযুক্ত অবজেক্টটি দরকার',
        blocks: [
          {
            kind: 'paragraph',
            text: 'TypeScript-এ নির্দিষ্ট কিছু অপশনকে একসাথে নাম দিয়ে রাখার আরেকটি উপায় হলো `enum`। তবে `type` বা `interface`-এর সাথে `enum`-এর একটি বড় পার্থক্য আছে: সাধারণ টাইপ কম্পাইল হওয়ার পর মুছে যায়, কিন্তু `enum` কম্পাইল হওয়ার পর JavaScript ফাইলে একটি আসল অবজেক্ট তৈরি করে! আপনি যদি `enum`-এ প্রতিটি অপশনের মান স্পষ্ট করে স্ট্রিং হিসেবে লিখে দেন (যেমন `Reading = "reading"`), তবে লগ বা ডেটাবেসে পড়ার সময় খুব সুবিধা হয়।',
          },
          {
            kind: 'code',
            filename: 'reading-enum.ts',
            language: 'typescript',
            caption: 'String Enum ব্যবহার করে বই পড়ার অবস্থা (status) প্রকাশ করা।',
            code: `enum ReadingStatus {
  NotStarted = "not-started",
  Reading = "reading",
  Completed = "completed",
}

function statusLabel(status: ReadingStatus): string {
  if (status === ReadingStatus.NotStarted) return "এখনো শুরু হয়নি";
  if (status === ReadingStatus.Reading) return "পড়া চলছে";
  return "পড়া শেষ!";
}

console.log(statusLabel(ReadingStatus.Reading));
console.log(ReadingStatus.Completed); // "completed"`,
          },
          {
            kind: 'paragraph',
            text: 'আজকাল অনেক ডেভেলপার সাধারণ কাজের জন্য `enum`-এর বদলে লিটারেল ইউনিয়ন (`"not-started" | "reading" | "completed"`) বেশি পছন্দ করেন, কারণ সেটি অনেক হালকা এবং বাড়তি কোনো JavaScript কোড তৈরি করে না।',
          },
        ],
      },
      {
        id: 'literals-choosing-representation',
        title: 'কোন ক্ষেত্রে কোনটি ব্যবহার করবেন?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'খুব সহজ নিয়ম: আপনার যদি শুধু টাইপের নিরাপত্তা ও অটো-কমপ্লিট দরকার হয়, তবে নিঃসন্দেহে লিটারেল ইউনিয়ন (`"small" | "medium" | "large"`) ব্যবহার করুন। আর যদি রানটাইমেও অবজেক্ট আকারে মানগুলো দরকার হয়, তবে একটি অবজেক্টের শেষে `as const` দিতে পারেন অথবা স্ট্রিং `enum` ব্যবহার করতে পারেন।',
          },
          {
            kind: 'list',
            items: [
              'থিম, বাটনের সাইজ বা অর্ডারের স্ট্যাটাসের মতো নির্দিষ্ট অপশনে লিটারেল ইউনিয়ন নিন।',
              'অবজেক্ট বা অ্যারের মানগুলোকে হুবহু লিটারেল ও `readonly` রাখতে `as const` ব্যবহার করুন।',
              '`enum` ব্যবহার করলে সংখ্যা না দিয়ে স্পষ্ট স্ট্রিং মান (`String Enum`) দেওয়া বেশি নিরাপদ।',
            ],
          },
          {
            kind: 'callout',
            title: 'ইউজার বা সার্ভারের ডেটা যাচাই করতে ভুলবেন না',
            text: 'আপনি `Theme` বা `ReadingStatus` যা-ই লিখুন না কেন, লোকাল স্টোরেজ বা সার্ভার থেকে আসা ডেটা আসলেই ওই অনুমোদিত অপশনগুলোর একটি কি না, তা রানটাইমে চেক করে তবেই অ্যাপে ব্যবহার করবেন।',
          },
        ],
      },
    ],
    takeaways: [
      'লিটারেল ইউনিয়ন (`"light" | "dark"`) বানান ভুল রোধ করে এবং অনুমোদিত অপশনগুলো সুনির্দিষ্ট রাখে।',
      '`as const` অবজেক্টের প্রপার্টিগুলোকে সাধারণ `string`/`number`-এ প্রশস্ত (widen) হতে না দিয়ে নির্দিষ্ট লিটারেল ও `readonly` রাখে।',
      'সাধারণ টাইপ মুছে গেলেও `enum` রানটাইমে একটি JavaScript অবজেক্ট তৈরি করে; তাই প্রয়োজন বুঝে ইউনিয়ন বা `enum` বেছে নিন।',
    ],
    exercise: {
      title: 'রিডিং অ্যাপের ফন্ট সাইজ নির্ধারণ',
      description:
        '`FontScale` নামে `"small" | "medium" | "large"`-এর একটি লিটারেল ইউনিয়ন টাইপ তৈরি করুন। এরপর `fontSize` ফাংশন লিখুন যা `"small"` হলে `14`, `"medium"` হলে `18` এবং `"large"` হলে `22` রিটার্ন করবে। তিনটি বৈধ অপশন কল করে দেখান এবং `if (false)`-এর ভেতর `"compact"` পাঠিয়ে একটি প্রত্যাশিত টাইপ এরর (`// @ts-expect-error`) দেখান।',
      starterCode: `type FontScale = "small" | "medium" | "large";

function fontSize(scale: FontScale): number {
  // এখানে scale অনুযায়ী 14, 18 বা 22 রিটার্ন করুন
  return 14;
}

console.log(fontSize("small"), fontSize("medium"), fontSize("large"));`,
      solution: `type FontScale = "small" | "medium" | "large";

function fontSize(scale: FontScale): number {
  if (scale === "small") return 14;
  if (scale === "medium") return 18;
  return 22;
}

console.log(fontSize("small"), fontSize("medium"), fontSize("large"));

if (false) {
  // @ts-expect-error: "compact" আমাদের FontScale তালিকায় নেই।
  fontSize("compact");
}`,
      explanation:
        '`FontScale` কেবল তিনটি নির্দিষ্ট টেক্সট গ্রহণ করে। প্রথম দুটি `if` কন্ডিশনে `"small"` ও `"medium"` চেক করার পর TypeScript নিশ্চিত জানে যে বাকি অপশনটি অবশ্যই `"large"`, তাই সরাসরি `22` রিটার্ন করা গেছে। আর তালিকার বাইরের `"compact"` পাঠালে কম্পাইলার সাথে সাথে ভুল ধরেছে।',
    },
    quiz: {
      question: 'অবজেক্টের শেষে `as const` যোগ করার মূল কাজ কী?',
      options: [
        'রানটাইমে `Object.freeze` কল করে অবজেক্টকে চিরতরে লক করে দেওয়া',
        'কম্পাইল টাইমে অবজেক্টের মানগুলোকে নির্দিষ্ট লিটারেল টাইপ এবং প্রপার্টিগুলোকে `readonly` হিসেবে ধরে রাখা',
        'প্রোগ্রামের সব `enum` মুছে ফেলা',
        'ইউজারের দেওয়া যেকোনো ভুল ইনপুট স্বয়ংক্রিয়ভাবে ঠিক করে ফেলা',
      ],
      answer: 1,
      explanation:
        '`as const` কম্পাইলারকে নির্দেশ দেয় যেন অবজেক্টের প্রপার্টিগুলোকে সাধারণ `string` বা `number` না বানিয়ে একদম সুনির্দিষ্ট লিটারেল টাইপ এবং `readonly` হিসেবে ইনফার করা হয়। এটি রানটাইমে কোনো পরিবর্তন করে না।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Literal Types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types',
      },
      {
        label: 'TypeScript Handbook: Enums',
        url: 'https://www.typescriptlang.org/docs/handbook/enums.html',
      },
      {
        label: 'TypeScript Release Notes: const assertions',
        url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions',
      },
    ],
  },
  {
    id: 'null-unknown-never',
    title: 'null, unknown, any ও never',
    subtitle: 'ডেটা না থাকা, বাইরে থেকে আসা অজানা ডেটা এবং কখনোই ঘটে না এমন ফলাফল নিরাপদে সামলানো।',
    part: 2,
    duration: 18,
    level: 'শুরুর পাঠ',
    objectives: [
      '`null` এবং `undefined` থাকার সম্ভাবনা ইউনিয়ন টাইপে লিখে নিরাপদে হ্যান্ডেল করা।',
      '`any` এড়িয়ে কেন এবং কীভাবে `unknown` ব্যবহার করে অজানা ডেটা যাচাই করতে হয় তা শেখা।',
      '`void` এবং `never` রিটার্ন টাইপের পার্থক্য বাস্তব উদাহরণ দিয়ে বোঝা।',
    ],
    sections: [
      {
        id: 'absence-null-and-undefined',
        title: 'ডেটা যখন খালি বা অনুপস্থিত: null ও undefined',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অ্যাপ ব্যবহারের সময় অনেক তথ্যই শুরুতে না থাকতে পারে। যেমন একজন পাঠক লগইন করার আগে তাঁর নাম নাও পাওয়া যেতে পারে (`null` বা `undefined`)। সাধারণ JavaScript-এ এই খালি মানের ওপর `.trim()` চালালেই অ্যাপ সাথে সাথে ক্র্যাশ করে (`Cannot read properties of null`)! কিন্তু TypeScript-এ `strict` মোড চালু থাকলে আপনি সাধারণ `string` প্যারামিটারে ভুল করেও `null` পাঠাতে পারবেন না। যদি সত্যিই নাম খালি থাকার সুযোগ থাকে, তবে টাইপে স্পষ্ট করে `string | null | undefined` লিখতে হবে। এতে কোড লেখার সময়ই মনে থাকবে যে এখানে একটি ফলব্যাক (যেমন `"অতিথি"`) দেওয়া দরকার।',
          },
          {
            kind: 'code',
            filename: 'optional-reader-name.ts',
            language: 'typescript',
            caption: 'Optional chaining (?.) এবং Nullish coalescing (??) দিয়ে অনুপস্থিত নাম সামলানো।',
            code: `function displayName(name: string | null | undefined): string {
  // name থাকলে trim() করবে, আর null বা undefined হলে "অতিথি" ফেরত দেবে
  return name?.trim() ?? "অতিথি";
}

console.log(displayName(" রিমা ")); // রিমা
console.log(displayName(null)); // অতিথি
console.log(displayName(undefined)); // অতিথি
console.log(displayName("")); // "" (খালি স্ট্রিং কিন্তু null নয়!)`,
          },
          {
            kind: 'paragraph',
            text: 'কখনো কখনো ভ্যারিয়েবলের শেষে আশ্চর্যবোধক চিহ্ন (`name!`) দেখা যায়—একে বলে নন-নাল অ্যাসার্শন (Non-null Assertion)। এটি কম্পাইলারকে জোর করে বলে "এখানে কখনোই `null` আসবে না"। কিন্তু রানটাইমে সত্যিই `null` চলে আসলে অ্যাপ ঠিকই ক্র্যাশ করবে! তাই `!` ব্যবহার না করে `?.` বা `??` ব্যবহার করাই বুদ্ধিমানের কাজ।',
          },
        ],
      },
      {
        id: 'unknown-untrusted-boundaries',
        title: 'বাইরে থেকে আসা অজানা ডেটার নিরাপদ দরজা: unknown',
        blocks: [
          {
            kind: 'paragraph',
            text: 'যখন সার্ভারের API, ইউজারের ফাইল কিংবা `JSON.parse()` থেকে কোনো ডেটা আসে, তখন কম্পাইলার কিন্তু আগে থেকে জানে না তার ভেতর আসলেই কী আছে। এমন অপরিচিত ডেটার জন্য সবচেয়ে নিরাপদ টাইপ হলো `unknown`। যেকোনো মানই `unknown` ভ্যারিয়েবলে রাখা যায়, কিন্তু মজার ব্যাপার হলো—আপনি আগে `typeof` বা শর্ত দিয়ে পরীক্ষা করে প্রমাণ না দেওয়া পর্যন্ত TypeScript আপনাকে সেই ডেটার কোনো প্রপার্টি ছুঁতেও দেবে না!',
          },
          {
            kind: 'code',
            filename: 'unknown-json-title.ts',
            language: 'typescript',
            caption: 'JSON.parse-এর ফলাফল unknown হিসেবে নিয়ে রানটাইমে যাচাই করা।',
            code: `function readTitle(json: string): string {
  const value: unknown = JSON.parse(json);

  // ধাপে ধাপে প্রমাণ করছি যে এটি আসলেই title স্ট্রিং থাকা একটি অবজেক্ট
  if (
    typeof value !== "object" ||
    value === null ||
    !("title" in value) ||
    typeof value.title !== "string"
  ) {
    throw new Error("সঠিক বইয়ের title পাওয়া যায়নি");
  }

  // এখন TypeScript নিশ্চিত যে value.title একটি string!
  return value.title;
}

console.log(readTitle('{"title":"ভিত্তি"}'));`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, `unknown` আমাদের বাধ্য করল রানটাইমে ডেটাটি আসলেই অবজেক্ট কি না এবং তার ভেতর `title` স্ট্রিং আছে কি না তা চেক করতে। ফলে ভুল JSON ডেটা এলেও অ্যাপ অদ্ভুত আচরণ না করে পরিষ্কার এরর মেসেজ দেবে।',
          },
        ],
      },
      {
        id: 'any-disabled-checking',
        title: 'কেন আমরা any এড়িয়ে চলব?',
        blocks: [
          {
            kind: 'paragraph',
            text: '`unknown` আর `any` দেখতে কাছাকাছি মনে হলেও কাজের বেলায় আকাশ-পাতাল তফাত! কোনো ভ্যারিয়েবলের টাইপ `any` দেওয়া মানে TypeScript-কে বলা—"তুমি চোখ বন্ধ করে থাকো, এখানে কোনো টাইপ চেক করার দরকার নেই।" এর ফলে আপনি ভুল করে একটি স্ট্রিংকে `number` ভ্যারিয়েবলের ভেতর রেখে দিলেও কম্পাইলার চুপ করে থাকবে, আর পরে প্রোগ্রাম চলার সময় ঘটবে বিপত্তি।',
          },
          {
            kind: 'code',
            filename: 'any-versus-unknown.ts',
            language: 'typescript',
            caption: 'any টাইপ চেকিং বন্ধ করে দেয়, কিন্তু unknown প্রমাণ ছাড়া সামনে এগোতে দেয় না।',
            code: `// বিপজ্জনক: any ব্যবহার করায় স্ট্রিংকে সংখ্যার ভ্যারিয়েবলে রাখলেও কোনো এরর দিচ্ছে না!
const unchecked: any = "বারো";
const supposedlyNumber: number = unchecked;
console.log(typeof supposedlyNumber); // রানটাইমে এটি আসলে "string"!

// নিরাপদ: unknown ব্যবহার করায় আগে চেক করে নিতে হচ্ছে
const checked: unknown = "বারো";
if (typeof checked === "string") {
  console.log(checked.toUpperCase());
}

if (false) {
  // @ts-expect-error: প্রমাণ ছাড়া unknown মানকে সরাসরি number ভ্যারিয়েবলে রাখা যাবে না।
  const numberFromUnknown: number = checked;
  console.log(numberFromUnknown);
}`,
          },
          {
            kind: 'callout',
            title: 'any মানে নিরাপত্তার দেয়াল ভেঙে ফেলা',
            text: 'উপরের কোডে `const supposedlyNumber: number = unchecked` লাইনটিতে কোনো টাইপ এররই আসেনি! কারণ `any` পুরো টাইপ সিস্টেমের নিরাপত্তা অকেজো করে দেয়। তাই অজানা ডেটায় সবসময় `any`-এর বদলে `unknown` ব্যবহার করুন।',
          },
        ],
      },
      {
        id: 'never-no-normal-return',
        title: 'void বনাম never: যখন ফাংশন আর ফিরে আসে না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কোনো ফাংশন যখন শুধু কনসোলে কিছু প্রিন্ট করে এবং কোনো মান রিটার্ন করে না, তখন তার রিটার্ন টাইপ হয় `void`—অর্থাৎ ফাংশনটি সুন্দরভাবে কাজ শেষ করে ফিরে আসে, শুধু কোনো ফলাফল দেয় না। কিন্তু এমন একটি ফাংশন ভাবুন যার কাজই হলো সবসময় `throw new Error(...)` দিয়ে এরর ছুড়ে দেওয়া! সেই ফাংশনটি কখনোই স্বাভাবিকভাবে শেষ হয়ে পরের লাইনে ফিরে আসে না। এমন অসম্ভব বা কখনোই ঘটে না এমন ফলাফলের টাইপ হলো `never`।',
          },
          {
            kind: 'code',
            filename: 'never-failure.ts',
            language: 'typescript',
            caption: 'সবসময় এরর ছুড়ে দেওয়া হেল্পার ফাংশনের রিটার্ন টাইপ হিসেবে never।',
            code: `// এই ফাংশনটি সবসময় এরর ছোড়ে, কখনোই স্বাভাবিকভাবে রিটার্ন করে না
function fail(message: string): never {
  throw new Error(message);
}

function requireNumber(value: unknown): number {
  if (typeof value !== "number") {
    return fail("এখানে অবশ্যই একটি সংখ্যা প্রয়োজন");
  }
  return value;
}

console.log(requireNumber(12));`,
          },
          {
            kind: 'list',
            items: [
              'মান খালি থাকার সম্ভাবনা থাকলে টাইপে স্পষ্ট করে `null` বা `undefined` যুক্ত করুন।',
              'অপরিচিত বা বাইরের ডেটা গ্রহণের সময় `any` না লিখে `unknown` লিখুন।',
              'যে ফাংশন সবসময় এরর ছোড়ে বা অসম্ভব শাখা বোঝায়, সেখানে `never` ব্যবহৃত হয়।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      '`strictNullChecks` চালু থাকলে `null` ও `undefined` আলাদাভাবে চেক করতে হয়, যা অ্যাপ ক্র্যাশ হওয়া কমায়।',
      '`unknown` আমাদের ডেটা যাচাই করে ব্যবহার করতে বাধ্য করে, আর `any` সব ধরনের টাইপ চেকিং বন্ধ করে দেয়।',
      '`void` মানে ফাংশন কোনো দরকারি মান ফেরত দেয় না, আর `never` মানে ফাংশনটি কখনোই স্বাভাবিকভাবে শেষ হয় না।',
    ],
    exercise: {
      title: 'অজানা ইনপুট থেকে পাঠকের নাম যাচাই করা',
      description:
        '`fail(message: string): never` নামের একটি হেল্পার ফাংশন লিখুন যা সবসময় `Error` ছুড়ে দেবে। এরপর `requireName(value: unknown): string` ফাংশন লিখুন, যা ইনপুটটি `string` না হলে কিংবা `.trim()` করার পর খালি (`""`) হলে `fail` কল করবে, অন্যথায় পরিষ্কার নামটি রিটার্ন করবে।',
      starterCode: `function fail(message: string): never {
  throw new Error(message);
}

function requireName(value: unknown): string {
  // ১. value কি string? না হলে fail কল করুন
  // ২. trim করার পর খালি কি না চেক করুন
  return "";
}

console.log(requireName(" রিমা "));`,
      solution: `function fail(message: string): never {
  throw new Error(message);
}

function requireName(value: unknown): string {
  if (typeof value !== "string") {
    return fail("নাম অবশ্যই লেখা (string) হতে হবে");
  }
  const name = value.trim();
  if (name === "") {
    return fail("নাম খালি রাখা যাবে না");
  }
  return name;
}

console.log(requireName(" রিমা ")); // রিমা`,
      explanation:
        'ইনপুটটি `unknown` হওয়ায় আমরা সরাসরি `.trim()` কল করতে পারিনি। আগে `typeof value !== "string"` দিয়ে চেক করার পর TypeScript নিশ্চিত হয়েছে এটি `string`। আর ভুল ইনপুটে `fail` ফাংশনটি `never` রিটার্ন করায় কম্পাইলার জানে যে ভুল পথে কোড আর সামনে এগোবে না।',
    },
    quiz: {
      question: '`any` এবং `unknown`-এর মধ্যে সবচেয়ে বড় পার্থক্য কোনটি?',
      options: [
        '`unknown` ভ্যারিয়েবলে কেবল অবজেক্ট রাখা যায়, সংখ্যা রাখা যায় না',
        '`any` রানটাইমে নিজে থেকেই JSON ডেটা পরীক্ষা করে নেয়',
        '`unknown` ব্যবহার করার আগে টাইপ চেক করে প্রমাণ দিতে হয়, কিন্তু `any` সব পরীক্ষা এড়িয়ে যায়',
        '`strict: true` থাকলে কোডে কখনো `any` লেখাই যায় না',
      ],
      answer: 2,
      explanation:
        '`unknown` এবং `any` দুটোতেই যেকোনো মান রাখা যায়। কিন্তু `unknown` থেকে কোনো মেথড কল করতে বা নির্দিষ্ট টাইপে রাখতে আগে কন্ডিশন দিয়ে চেক করতে হয়, যা `any`-তে করতে হয় না।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Other Types to Know About',
        url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#other-types-to-know-about',
      },
      {
        label: 'TypeScript TSConfig: strictNullChecks',
        url: 'https://www.typescriptlang.org/tsconfig/strictNullChecks.html',
      },
      {
        label: 'MDN: JSON.parse()',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse',
      },
    ],
  },
  {
    id: 'narrowing-guards',
    title: 'Narrowing ও Type Guard',
    subtitle: 'সাধারণ if কন্ডিশন এবং নিজস্ব চেকিং ফাংশন দিয়ে বড় টাইপ থেকে সুনির্দিষ্ট টাইপ বের করে আনা।',
    part: 2,
    duration: 18,
    level: 'শুরুর পাঠ',
    objectives: [
      '`if`, `return`, `typeof` ও `Array.isArray` দিয়ে ইউনিয়ন টাইপকে সংকুচিত (narrow) করা।',
      'সাধারণ `if (value)` চেকের ফাঁদ এড়িয়ে সুনির্দিষ্টভাবে `null` বা `undefined` আলাদা করা।',
      '`value is Type` (Type Predicate) দিয়ে পুনর্ব্যবহারযোগ্য কাস্টম Type Guard ফাংশন লেখা।',
    ],
    sections: [
      {
        id: 'narrowing-control-flow',
        title: 'ন্যারোয়িং (Narrowing): কন্ডিশনের সাথে সাথে যখন টাইপও স্পষ্ট হয়',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, একটি বইয়ের ট্যাগ ইনপুট হিসেবে কখনো একটি স্ট্রিং (`"টাইপস্ক্রিপ্ট"`), কখনো স্ট্রিংয়ের অ্যারে (`["টাইপ", "ফাংশন"]`), আবার কখনো `null` আসতে পারে। এখন এই তিন রকমের ইনপুটকে এক ফাংশনে কীভাবে সামলাবেন? আমরা যখন সাধারণ `if` কন্ডিশন দিয়ে একে একে সম্ভাবনাগুলো পরীক্ষা করি, TypeScript আমাদের কোডের প্রবাহ (Control Flow) খেয়াল রাখে এবং প্রতিটি ধাপে টাইপটিকে ছোট বা সুনির্দিষ্ট করে আনে। এই প্রক্রিয়াকেই বলে ন্যারোয়িং (`Narrowing`)।',
          },
          {
            kind: 'code',
            filename: 'normalize-tags.ts',
            language: 'typescript',
            caption: 'ধাপে ধাপে শর্ত পরীক্ষা করে string | string[] | null থেকে পরিষ্কার অ্যারে তৈরি।',
            code: `function normalizeTags(input: string | string[] | null): string[] {
  // ১. প্রথমেই null বাদ দেওয়া হলো
  if (input === null) return [];

  // ২. যদি অ্যারে হয়, তবে প্রতিটি ট্যাগ trim করে খালিগুলো বাদ দেব
  if (Array.isArray(input)) {
    return input.map((tag) => tag.trim()).filter((tag) => tag !== "");
  }

  // ৩. উপরের দুটিই না হলে এখানে input নিশ্চিতভাবেই শুধু string!
  const tag = input.trim();
  return tag === "" ? [] : [tag];
}

console.log(normalizeTags([" টাইপ ", "", "ফাংশন"])); // ["টাইপ", "ফাংশন"]
console.log(normalizeTags(null)); // []`,
          },
          {
            kind: 'paragraph',
            text: 'লক্ষ্য করুন, প্রথম দুটি `if` থেকে `return` হয়ে যাওয়ার কারণে ফাংশনের শেষ ভাগে এসে কম্পাইলার শতভাগ নিশ্চিত যে `input` আর `null` বা `string[]` হতে পারে না—সেটি কেবলই `string`! এভাবে শুরুতে ছোট `if (...) return` লিখে ফেললে কোড পড়া অনেক সহজ হয়ে যায়।',
          },
        ],
      },
      {
        id: 'narrowing-truthiness-and-equality',
        title: 'শুধু if (value) লিখলে কী বিপদ হতে পারে?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেকেই `null` বা `undefined` চেক করার জন্য সংক্ষেপে `if (value)` লিখে ফেলেন। কিন্তু মনে করে দেখুন—JavaScript-এ সংখ্যা `0` এবং খালি স্ট্রিং `""`-ও কিন্তু `if`-এর ভেতর মিথ্যা (`falsy`) হয়ে যায়! ফলে পাঠকের পড়া পৃষ্ঠার সংখ্যা যদি `0` হয় এবং আপনি `if (pages)` দিয়ে চেক করেন, তবে বৈধ `0` মানটিও বাদ পড়ে যাবে। তাই আলসেমি না করে সুনির্দিষ্টভাবে `value !== null` কিংবা `value !== undefined` লেখাই সবচেয়ে নিরাপদ।',
          },
          {
            kind: 'list',
            items: [
              '`0` বা `""` বৈধ মান হলে শুধু `if (value)` না লিখে স্পষ্টভাবে `!== null` বা `!== undefined` লিখুন।',
              'JavaScript-এর পুরোনো নিয়মের কারণে `typeof null` কিন্তু `"object"` দেয়! তাই অবজেক্ট চেক করার সময় `value !== null` লিখতে ভুলবেন না।',
              'অ্যারে চেনার জন্য `typeof` না দিয়ে সবসময় `Array.isArray(value)` ব্যবহার করুন।',
            ],
          },
        ],
      },
      {
        id: 'guards-properties-and-instances',
        title: 'কাস্টম Type Guard: যখন চেকিংয়ের দায়িত্ব আলাদা ফাংশনে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক সময় একই অবজেক্ট চেক আমাদের প্রোগ্রামের বিভিন্ন জায়গায় বা `.filter()`-এর ভেতর করতে হয়। তখন আমরা চেকিং লজিকটুকু নিয়ে একটি আলাদা ফাংশন বানাতে পারি, যার রিটার্ন টাইপ হবে `value is TitledBook`। এই বিশেষ রিটার্ন টাইপটিকে বলে টাইপ প্রেডিকেট (`Type Predicate`)। এটি কম্পাইলারকে বলে দেয়—"এই ফাংশনটি যদি `true` রিটার্ন করে, তবে ধরে নেবে ইনপুট মানটি আসলেই একটি `TitledBook`!"',
          },
          {
            kind: 'code',
            filename: 'book-type-guard.ts',
            language: 'typescript',
            caption: 'Type Predicate (value is TitledBook) দিয়ে অজানা তালিকা থেকে সঠিক বইয়ের অবজেক্ট বাছাই।',
            code: `type TitledBook = { title: string };

// কাস্টম Type Guard ফাংশন
function isTitledBook(value: unknown): value is TitledBook {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof value.title === "string"
  );
}

const candidates: unknown[] = [{ title: "ভিত্তি" }, null, { title: 42 }];
// filter-এ Type Guard ব্যবহার করায় books-এর টাইপ স্বয়ংক্রিয়ভাবে TitledBook[] হয়ে গেছে!
const books = candidates.filter(isTitledBook);
console.log(books.map((book) => book.title)); // ["ভিত্তি"]`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন, `candidates.filter(isTitledBook)` চালানোর পর `books` অ্যারেতে প্রতিটি আইটেম যে `TitledBook`, তা TypeScript আপনাআপনি বুঝে নিয়েছে!',
          },
        ],
      },
      {
        id: 'guards-trustworthy-predicates',
        title: 'Type Guard লেখার সময় সতর্কতা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, আপনি যখন `value is TitledBook` লেখেন, তখন কম্পাইলার কিন্তু আপনার কথা চোখ বন্ধ করে বিশ্বাস করে। আপনি যদি ফাংশনের ভেতর আসল প্রপার্টিগুলো ঠিকমতো চেক না করে ভুলবশত `return true` লিখে দেন, তবে কম্পাইলার ভুল ধরবে না ঠিকই, কিন্তু রানটাইমে প্রোগ্রাম ক্র্যাশ করবে। তাই টাইপ গার্ডের ভেতর প্রতিটি প্রয়োজনীয় প্রপার্টি ও তার টাইপ মনোযোগ দিয়ে যাচাই করবেন।',
          },
          {
            kind: 'callout',
            title: 'Type Guard মানে সত্যিকারের প্রমাণ',
            text: 'টাইপ গার্ড যে টাইপের দাবি করছে, তার সব আবশ্যক প্রপার্টি সত্যিই উপস্থিত আছে কি না এবং সেগুলোর `typeof` সঠিক কি না তা অবশ্যই চেক করুন।',
          },
        ],
      },
    ],
    takeaways: [
      '`if`, `return`, `typeof` এবং `Array.isArray` ব্যবহার করলে TypeScript স্বয়ংক্রিয়ভাবে টাইপ সংকুচিত (narrow) করে নেয়।',
      'বৈধ `0` বা খালি স্ট্রিং `""` যেন হারিয়ে না যায়, সেজন্য সাধারণ `if (value)`-এর চেয়ে `value !== null` বেশি নিরাপদ।',
      '`value is Type` রিটার্ন টাইপ দিয়ে লেখা কাস্টম Type Guard ফাংশন `.filter()` ও অবজেক্ট ভ্যালিডেশনে দারুণ কাজে লাগে।',
    ],
    exercise: {
      title: 'অজানা ডেটার তালিকা থেকে পাঠকদের নাম আলাদা করা',
      description:
        '`Reader` টাইপে `{ id: number; name: string }` থাকবে। প্রথমে `isReader(value: unknown): value is Reader` নামের একটি Type Guard লিখুন। এরপর `readerNames(values: unknown[]): string[]` ফাংশনে `.filter(isReader)` ব্যবহার করে শুধু বৈধ পাঠকদের নামের তালিকা রিটার্ন করুন।',
      starterCode: `type Reader = { id: number; name: string };

function isReader(value: unknown): value is Reader {
  // এখানে চেক করুন value অবজেক্ট কি না, null নয় কি না, এবং id (number) ও name (string) আছে কি না
  return false;
}

function readerNames(values: unknown[]): string[] {
  return values.filter(isReader).map((reader) => reader.name);
}

console.log(
  readerNames([
    { id: 1, name: "রিমা" },
    null,
    { id: "2", name: "সুমন" },
    { id: 3, name: 42 },
  ])
);`,
      solution: `type Reader = { id: number; name: string };

function isReader(value: unknown): value is Reader {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

function readerNames(values: unknown[]): string[] {
  return values.filter(isReader).map((reader) => reader.name);
}

console.log(
  readerNames([
    { id: 1, name: "রিমা" },
    null,
    { id: "2", name: "সুমন" },
    { id: 3, name: 42 },
  ])
); // ["রিমা"]`,
      explanation:
        '`isReader` গার্ডটি প্রথমে নিশ্চিত করেছে যে মানটি `null` নয় এমন একটি অবজেক্ট, এবং তার ভেতর সংখ্যা হিসেবে `id` ও টেক্সট হিসেবে `name` আছে। ফলে `.filter(isReader)` চালানোর পর সব ভুল অবজেক্ট বাদ পড়ে শুধু `"রিমা"` পাওয়া গেছে।',
    },
    quiz: {
      question: '`value: string | null` ভ্যারিয়েবলে যদি শুধু `if (value)` দিয়ে চেক করেন, তবে কোন বৈধ স্ট্রিংটি বাদ পড়ে যাবে?',
      options: [
        'বড় হাতের অক্ষরে লেখা সব স্ট্রিং',
        'খালি স্ট্রিং ("")',
        'বাংলায় লেখা যেকোনো স্ট্রিং',
        'কোনো স্ট্রিংই বাদ পড়বে না',
      ],
      answer: 1,
      explanation:
        'JavaScript-এ খালি স্ট্রিং `""` একটি falsy মান। তাই `if (value)` দিলে `null`-এর সাথে সাথে খালি স্ট্রিংও বাদ পড়ে যায়। শুধু `null` বাদ দিতে `if (value !== null)` লেখা উচিত।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Narrowing',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
      },
      {
        label: 'TypeScript Handbook: Using Type Predicates',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates',
      },
      {
        label: 'MDN: in operator',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in',
      },
    ],
  },
  {
    id: 'typed-functions',
    title: 'টাইপ-নিরাপদ ফাংশন (Typed Functions)',
    subtitle: 'প্যারামিটার, ডিফল্ট মান, অপশনস অবজেক্ট এবং কলব্যাক ফাংশনের টাইপ পরিষ্কারভাবে লেখার কৌশল।',
    part: 3,
    duration: 19,
    level: 'মধ্যবর্তী',
    objectives: [
      'ফাংশনের প্যারামিটার ও রিটার্ন টাইপের চুক্তির পাশাপাশি ভেতরের ব্যবসায়িক শর্ত যাচাই করা।',
      'ঐচ্ছিক প্যারামিটার (`?`), ডিফল্ট প্যারামিটার (`=`) এবং অপশনস অবজেক্টের সঠিক ব্যবহার শেখা।',
      'কলব্যাক ফাংশন (`callback`) এবং রেস্ট প্যারামিটারের (`...rest`) টাইপ সঠিকভাবে লেখা।',
    ],
    sections: [
      {
        id: 'functions-input-output-contracts',
        title: 'ফাংশনের ইনপুট ও আউটপুটের পরিষ্কার চুক্তি',
        blocks: [
          {
            kind: 'paragraph',
            text: 'যেকোনো প্রোগ্রামের মূল চালিকাশক্তি হলো ফাংশন। একটি ফাংশনের প্যারামিটারে টাইপ লেখা মানে কলকারীকে বলে দেওয়া কী ধরনের ডেটা পাঠাতে হবে, আর রিটার্ন টাইপ লেখা মানে ফাংশনটি কী ফেরত দেবে তার প্রতিশ্রুতি দেওয়া। তবে আগের অধ্যায়গুলোর মতোই মনে রাখবেন—প্যারামিটারে `: number` লিখলেই কিন্তু ঋণাত্মক দাম বা শূন্য পরিমাণ (`quantity`) আটকানো যায় না। তাই ফাংশনের শুরুতে টাইপের চুক্তির পাশাপাশি ব্যবসার নিয়মগুলোও ছোট `if` দিয়ে চেক করে নেওয়া ভালো ডেভেলপারের লক্ষণ।',
          },
          {
            kind: 'code',
            filename: 'line-total.ts',
            language: 'typescript',
            caption: 'টাইপ চুক্তির পাশাপাশি ফাংশনের ভেতর দাম ও পরিমাণের বৈধতা যাচাই।',
            code: `function lineTotal(unitPrice: number, quantity: number): number {
  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    throw new Error("বইয়ের দাম অবশ্যই শূন্য বা তার বেশি হতে হবে");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("বইয়ের সংখ্যা কমপক্ষে ১টি পূর্ণসংখ্যা হতে হবে");
  }
  return unitPrice * quantity;
}

console.log(lineTotal(250, 3)); // 750`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে টাইপ সিস্টেম এবং রানটাইম ভ্যালিডেশন একে অপরের পরিপূরক হিসেবে কাজ করছে।',
          },
        ],
      },
      {
        id: 'functions-optional-and-defaults',
        title: 'ঐচ্ছিক প্যারামিটার (?) বনাম ডিফল্ট মান (=)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ফাংশন কল করার সময় কোনো আর্গুমেন্ট সবসময় না পাঠালেও যদি চলে, তবে আমাদের হাতে দুটি পথ আছে: প্রথমত, ঐচ্ছিক প্যারামিটার (`suffix?: string`), যার মানে আর্গুমেন্ট না পাঠালে ভেতরে তার মান হবে `undefined`। দ্বিতীয়ত, ডিফল্ট প্যারামিটার (`prefix = "স্বাগতম"`), যার মানে আর্গুমেন্ট না পাঠালে বা `undefined` পাঠালে আপনাআপনি `"স্বাগতম"` বসে যাবে! আর ফাংশনে যদি ৩-৪টির বেশি প্যারামিটার হয়ে যায়, তখন আলাদা আলাদা আর্গুমেন্ট না নিয়ে একটি অপশনস অবজেক্ট (`options object`) নেওয়া অনেক বেশি সুবিধাজনক।',
          },
          {
            kind: 'code',
            filename: 'greet-reader.ts',
            language: 'typescript',
            caption: 'ডিফল্ট প্যারামিটার এবং ঐচ্ছিক প্যারামিটারের একসাথে ব্যবহার।',
            code: `function greetReader(
  name: string,
  prefix = "স্বাগতম",
  suffix?: string
): string {
  return prefix + ", " + name + (suffix ?? "!");
}

console.log(greetReader("রিমা")); // স্বাগতম, রিমা!
console.log(greetReader("সুমন", undefined, "।")); // স্বাগতম, সুমন।
console.log(greetReader("রিমা", "শুভ সকাল", "")); // শুভ সকাল, রিমা`,
          },
          {
            kind: 'paragraph',
            text: 'ডিস্ট্রাকচারিং করা অপশনস অবজেক্টের বেলায় একটি সিনট্যাক্স খেয়াল রাখবেন: `{ reader, minutes = 20 }: PlanOptions`—এখানে কোলন (`:`) দিয়ে পুরো অবজেক্টটির টাইপ ডিস্ট্রাকচারিং ব্র্যাকেটের (`}`) পরে লিখতে হয়, ভেতরে নয়!',
          },
        ],
      },
      {
        id: 'functions-callback-and-void',
        title: 'কলব্যাক ফাংশনের টাইপ কীভাবে লিখবেন?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'JavaScript-এ একটি ফাংশনের ভেতর আরেকটি ফাংশন ইনপুট হিসেবে পাঠানো খুব সাধারণ ঘটনা—একে বলে কলব্যাক (`callback`)। যেমন `(title: string, index: number) => void`। এখানে একটি খুব মজার কিন্তু দরকারি নিয়ম আছে: আপনি যদি কলব্যাকটিকে প্রতিবার দুটি আর্গুমেন্ট (`title` এবং `index`) দিয়েই কল করেন, তবুও কলব্যাক লেখার সময় কেউ চাইলে শুধু প্রথম প্যারামিটারটি (`(title) => ...`) নিয়ে বাকিটা বাদ দিতে পারেন! এজন্য কলব্যাকের প্যারামিটারে অকারণে `index?: number` লেখার দরকার নেই।',
          },
          {
            kind: 'code',
            filename: 'title-callback.ts',
            language: 'typescript',
            caption: 'কলব্যাক ফাংশনের টাইপ এবং void রিটার্নের নমনীয় আচরণ।',
            code: `function eachTitle(
  titles: readonly string[],
  visit: (title: string, index: number) => void
): void {
  titles.forEach((title, index) => visit(title, index));
}

// কলব্যাক চাইলে index প্যারামিটারটি না লিখে শুধু title নিতে পারে
eachTitle(["ভিত্তি", "ফাংশন"], (title) => console.log(title));

const lengths: number[] = [];
// push সংখ্যা রিটার্ন করলেও visit-এর রিটার্ন টাইপ void হওয়ায় সেই সংখ্যাটি নিরাপদে উপেক্ষা করা হয়
eachTitle(["TypeScript", "JavaScript"], (title) => lengths.push(title.length));
console.log(lengths); // [10, 10]`,
          },
          {
            kind: 'paragraph',
            text: 'কলব্যাকের রিটার্ন টাইপ `=> void` দেওয়ার অর্থ হলো `eachTitle` ফাংশনটি কলব্যাকের রিটার্ন করা মান কোনো কাজে লাগাবে না। তাই `lengths.push(...)` সংখ্যা রিটার্ন করলেও কোনো এরর দেয় না।',
          },
        ],
      },
      {
        id: 'functions-rest-and-usable-signatures',
        title: 'রেস্ট প্যারামিটার (...rest): যখন আর্গুমেন্টের সংখ্যা নির্দিষ্ট নয়',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কখনো কখনো একটি ফাংশনে ১টি, ৩টি কিংবা ১০টি সংখ্যা—যেকোনো সংখ্যক আর্গুমেন্ট পাঠানোর সুযোগ রাখতে হয়। তখন প্যারামিটারের শুরুতে তিনটি ডট (`...values: number[]`) দিয়ে রেস্ট প্যারামিটার লেখা হয়। এটি সব আর্গুমেন্টকে একটি সাধারণ সংখ্যার অ্যারে হিসেবে আমাদের হাতে তুলে দেয়।',
          },
          {
            kind: 'code',
            filename: 'sum-minutes.ts',
            language: 'typescript',
            caption: 'Rest parameter ব্যবহার করে যেকোনো সংখ্যক সেশনের সময় যোগ করা।',
            code: `function sumMinutes(...values: number[]): number {
  return values.reduce((total, minutes) => total + minutes, 0);
}

console.log(sumMinutes(10, 15, 20)); // 45
console.log(sumMinutes()); // 0`,
          },
          {
            kind: 'callout',
            title: 'বড় হাতের Function টাইপ এড়িয়ে চলুন',
            text: '`any`-এর মতোই শুধু বড় হাতের `Function` টাইপ লিখলে ইনপুট বা আউটপুটের কোনো হিসাব থাকে না। সবসময় স্পষ্ট অ্যারো সিনট্যাক্স যেমন `(item: string) => void` ব্যবহার করুন।',
          },
          {
            kind: 'list',
            items: [
              'প্যারামিটারের সংখ্যা বেশি হলে অপশনস অবজেক্ট ব্যবহার করুন।',
              'ডিফল্ট প্যারামিটার কেবল মান `undefined` হলেই কাজ করে, `null` হলে নয়।',
              'কলব্যাকের টাইপ লেখার সময় `(arg: Type) => ReturnType` ফরম্যাট ব্যবহার করুন।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'ফাংশনের প্যারামিটার ও রিটার্ন টাইপ স্পষ্ট রাখার পাশাপাশি ভেতরে প্রয়োজনীয় সংখ্যার সীমা চেক করুন।',
      'ঐচ্ছিক প্যারামিটার (`?`), ডিফল্ট মান (`=`) এবং রেস্ট প্যারামিটার (`...`) ভিন্ন ভিন্ন প্রয়োজন মেটায়।',
      'ডিস্ট্রাকচারিং প্যারামিটারে টাইপ অ্যানোটেশন পুরো `{ ... }` প্যাটার্নের পরে লিখতে হয়।',
    ],
    exercise: {
      title: 'অপশনস অবজেক্ট থেকে প্রতিদিনের পড়ার পরিকল্পনা তৈরি',
      description:
        '`PlanOptions` টাইপে `{ reader: string; minutes?: number }` রাখুন। এবার `readingPlan` ফাংশন লিখুন যা ডিস্ট্রাকচারিং করে `minutes`-এর ডিফল্ট মান `20` ধরবে। যদি `minutes` ধনাত্মক পূর্ণসংখ্যা না হয় তবে এরর ছুড়ে দেবে, অন্যথায় `"রিমা আজ 20 মিনিট পড়বেন"` ফরম্যাটের লেখা রিটার্ন করবে।',
      starterCode: `type PlanOptions = { reader: string; minutes?: number };

function readingPlan({ reader, minutes = 20 }: PlanOptions): string {
  // minutes ধনাত্মক পূর্ণসংখ্যা কি না চেক করুন এবং পরিকল্পনার স্ট্রিং রিটার্ন করুন
  return "";
}

console.log(readingPlan({ reader: "রিমা" }));
console.log(readingPlan({ reader: "সুমন", minutes: 30 }));`,
      solution: `type PlanOptions = { reader: string; minutes?: number };

function readingPlan({ reader, minutes = 20 }: PlanOptions): string {
  if (!Number.isInteger(minutes) || minutes <= 0) {
    throw new Error("পড়ার সময় অবশ্যই ধনাত্মক পূর্ণসংখ্যা হতে হবে");
  }
  return reader + " আজ " + minutes + " মিনিট পড়বেন";
}

console.log(readingPlan({ reader: "রিমা" }));
console.log(readingPlan({ reader: "সুমন", minutes: 30 }));`,
      explanation:
        'ডিস্ট্রাকচারিংয়ের ভেতর `minutes = 20` দেওয়ায় প্রথম কলে `minutes` না পাঠালেও আপনাআপনি `20` বসে গেছে। আর কেউ যদি ভুল করে `minutes: 0` বা `-10` পাঠায়, তবে ভেতরের `if` চেক সেটি ধরে ফেলবে।',
    },
    quiz: {
      question: 'আপনার ফাংশন যদি কলব্যাককে প্রতিবার `visit(title, index)` এভাবে দুটি আর্গুমেন্ট দিয়েই কল করে, তবে কলব্যাকের টাইপে `index?: number` লেখা কেন উচিত নয়?',
      options: [
        'এতে কলব্যাক ফাংশনটি দুইবার করে রান হয়ে যায়',
        'এতে `index`-এর টাইপ বদলে `string` হয়ে যায়',
        'এটি ভুল বার্তা দেয় যে `index` না পাঠিয়েও কলব্যাকটি কল হতে পারে (ফলে ভেতরে অকারণে `number | undefined` সামলাতে হয়)',
        'এতে এক প্যারামিটারের কলব্যাক পাস করা যায় না',
      ],
      answer: 2,
      explanation:
        'আপনি যেহেতু প্রতিবার `index` পাঠাচ্ছেনই, তাই কলব্যাকের টাইপে `index: number` লেখাই সঠিক। কেউ যদি `index` ব্যবহার করতে না চান, তিনি এমনিতেই `(title) => ...` লিখতে পারবেন! উল্টো `index?: number` লিখলে যাঁর `index` দরকার তাঁকে অকারণে `undefined` চেক করতে হবে।',
    },
    references: [
      {
        label: 'TypeScript Handbook: More on Functions',
        url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html',
      },
      {
        label: 'TypeScript Handbook: Optional Parameters in Callbacks',
        url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters-in-callbacks',
      },
      {
        label: 'MDN: Rest parameters',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters',
      },
    ],
  },
  {
    id: 'function-overloads',
    title: 'Function Overloads ও Call Signatures',
    subtitle: 'ইনপুটের ধরন অনুযায়ী ফাংশনের ভিন্ন ভিন্ন রিটার্ন টাইপ নিখুঁতভাবে প্রকাশ করার কৌশল।',
    part: 3,
    duration: 20,
    level: 'মধ্যবর্তী',
    objectives: [
      'Overload সিগনেচার এবং মূল ইমপ্লিমেন্টেশন (Implementation) সিগনেচারের পার্থক্য বোঝা।',
      'কখন Overload ব্যবহার করতে হবে আর কখন সাধারণ Union টাইপই বেশি ভালো তা চেনা।',
      'প্রপার্টি থাকা ফাংশনের (Callable Object) জন্য Call Signature লেখা।',
    ],
    sections: [
      {
        id: 'overloads-related-results',
        title: 'ইনপুট যেমন, আউটপুটও তেমন: Function Overloads',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, আপনি `formatPrice` নামে একটি ফাংশন বানাচ্ছেন। এতে একটি সংখ্যা (`250`) দিলে সেটি একটি স্ট্রিং (`"250.00 টাকা"`) দেবে, আর সংখ্যার অ্যারে (`[250, 300]`) দিলে স্ট্রিংয়ের অ্যারে (`string[]`) ফেরত দেবে। আপনি যদি সাধারণভাবে রিটার্ন টাইপে `string | string[]` লেখেন, তবে একটিমাত্র সংখ্যা পাঠানোর পরেও TypeScript বলবে ফলাফল হয়তো `string | string[]`! এই অস্বস্তি দূর করার উপায় হলো ফাংশন ওভারলোড (`Function Overloads`)। মূল ফাংশন লেখার ঠিক উপরে আমরা আলাদা লাইনে বলে দিতে পারি—কোন ইনপুটের জন্য ঠিক কোন আউটপুট পাওয়া যাবে।',
          },
          {
            kind: 'code',
            filename: 'price-overloads.ts',
            language: 'typescript',
            caption: 'Overload সিগনেচার দিয়ে একক সংখ্যা ও অ্যারের জন্য সুনির্দিষ্ট রিটার্ন টাইপ পাওয়া।',
            code: `// ১. প্রকাশ্য Overload সিগনেচারসমূহ
function formatPrice(value: number): string;
function formatPrice(value: readonly number[]): string[];

// ২. মূল Implementation (এটি উভয় ধরন সামলাবে)
function formatPrice(value: number | readonly number[]): string | string[] {
  if (typeof value === "number") {
    return value.toFixed(2) + " টাকা";
  }
  return value.map((price) => price.toFixed(2) + " টাকা");
}

// দেখুন, এখন আলাদা করে ন্যারোয়িং ছাড়াই নিখুঁত টাইপ পাওয়া যাচ্ছে!
const single: string = formatPrice(250);
const many: string[] = formatPrice([250, 300]);
console.log(single, many);`,
          },
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, কম্পাইল হওয়ার পর উপরের ওভারলোড লাইনগুলো মুছে যায় এবং নিচে থাকা মূল ফাংশনটিই কেবল JavaScript হিসেবে টিকে থাকে।',
          },
        ],
      },
      {
        id: 'overloads-hidden-implementation',
        title: 'মূল ইমপ্লিমেন্টেশন সিগনেচার কিন্তু বাইরে থেকে সরাসরি কল করা যায় না!',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ওভারলোডের একটি দারুণ সুবিধা হলো এটি অবৈধ আর্গুমেন্টের সংমিশ্রণ আটকে দিতে পারে। যেমন ধরুন একটি বইয়ের লেবেল বানাতে হয় শুধু বইয়ের নাম (`1`টি আর্গুমেন্ট) দিতে হবে, নয়তো নাম, বর্তমান পৃষ্ঠা এবং মোট পৃষ্ঠা (`3`টি আর্গুমেন্ট একসাথে) দিতে হবে। মাঝামাঝি শুধু নাম আর বর্তমান পৃষ্ঠা (`2`টি আর্গুমেন্ট) দেওয়া অর্থহীন। আমরা যদি ১ আর্গুমেন্ট এবং ৩ আর্গুমেন্টের দুটি ওভারলোড লিখি, তবে কেউ ২ আর্গুমেন্ট দিয়ে কল করতে গেলেই কম্পাইলার সাথে সাথে থামিয়ে দেবে!',
          },
          {
            kind: 'code',
            filename: 'label-overloads.ts',
            language: 'typescript',
            caption: '১ অথবা ৩ আর্গুমেন্ট অনুমোদন করে মাঝামাঝি অসম্পূর্ণ ২ আর্গুমেন্টের কল আটকানো।',
            code: `function makeLabel(title: string): string;
function makeLabel(title: string, page: number, total: number): string;
function makeLabel(title: string, page?: number, total?: number): string {
  if (page !== undefined && total !== undefined) {
    return title + ": " + page + "/" + total;
  }
  return title;
}

console.log(makeLabel("ভিত্তি")); // বৈধ (১ আর্গুমেন্ট)
console.log(makeLabel("ভিত্তি", 10, 100)); // বৈধ (৩ আর্গুমেন্ট)

if (false) {
  // @ts-expect-error: ২ আর্গুমেন্টের কোনো প্রকাশ্য Overload নেই!
  makeLabel("ভিত্তি", 10);
}`,
          },
          {
            kind: 'paragraph',
            text: 'খেয়াল করুন: তিন নম্বর লাইনে ইমপ্লিমেন্টেশন সিগনেচারে `page?: number` থাকা সত্ত্বেও `makeLabel("ভিত্তি", 10)` কল করা যায়নি! কারণ কলকারীর জন্য কেবল উপরের ওভারলোড সিগনেচারগুলোই দৃশ্যমান।',
          },
        ],
      },
      {
        id: 'overloads-prefer-simple-unions',
        title: 'যখন রিটার্ন টাইপ একই, তখন অকারণে Overload লিখবেন না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ওভারলোড তখনই কাজের যখন ইনপুট বদলালে রিটার্ন টাইপও বদলে যায় কিংবা আর্গুমেন্টের মধ্যে বিশেষ সম্পর্ক থাকে। কিন্তু দুটি ভিন্ন ইনপুটের জন্য যদি ফাংশনটি সবসময় একই টাইপ (যেমন `number`) রিটার্ন করে, তবে ওভারলোড না লিখে সাধারণ ইউনিয়ন প্যারামিটার (`string | readonly string[]`) লেখাই অনেক বেশি সহজ ও পরিষ্কার।',
          },
          {
            kind: 'code',
            filename: 'union-length.ts',
            language: 'typescript',
            caption: 'রিটার্ন টাইপ সবসময় number হলে সাধারণ Union প্যারামিটারই সবচেয়ে ভালো সমাধান।',
            code: `function countEntries(value: string | readonly string[]): number {
  return value.length;
}

const input: string | readonly string[] =
  Math.random() > 0.5 ? "TypeScript" : ["ভিত্তি", "ফাংশন"];
console.log(countEntries(input));`,
          },
          {
            kind: 'list',
            items: [
              'ইনপুটের ধরন অনুযায়ী আউটপুটের টাইপ বদলালে Overload ব্যবহার করুন।',
              'আউটপুট একই থাকলে সাধারণ Union প্যারামিটার দিয়ে কোড ছোট রাখুন।',
              'ইমপ্লিমেন্টেশনের ভেতর প্রতিটি ওভারলোড কেস সঠিকভাবে হ্যান্ডেল করা হয়েছে কি না তা চেক করুন।',
            ],
          },
        ],
      },
      {
        id: 'signatures-callable-objects',
        title: 'Call Signature: যখন ফাংশনের সাথে প্রপার্টিও থাকে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'JavaScript-এ ফাংশনও আসলে এক ধরনের অবজেক্ট। তাই কখনো কখনো একটি ফাংশনকে সরাসরি কল করার পাশাপাশি তার গায়ে `.description` বা `.version`-এর মতো প্রপার্টিও যুক্ত থাকতে দেখা যায়। এমন ফাংশনের টাইপ লেখার জন্য অবজেক্ট টাইপের ভেতর `(value: number): boolean` ফরম্যাটে কল সিগনেচার (`Call Signature`) লেখা হয়। এখানে প্যারামিটারের পরে অ্যারো (`=>`) না দিয়ে কোলন (`:`) ব্যবহার করা হয়।',
          },
          {
            kind: 'code',
            filename: 'callable-checker.ts',
            language: 'typescript',
            caption: 'প্রপার্টি ও কল করার ক্ষমতা একসাথে প্রকাশ করতে Call Signature।',
            code: `type NumberCheck = {
  description: string;
  (value: number): boolean; // Call signature
};

function positive(value: number): boolean {
  return value > 0;
}
positive.description = "সংখ্যাটি ধনাত্মক কি না তা পরীক্ষা করে";

const check: NumberCheck = positive;
console.log(check.description, check(12));`,
          },
          {
            kind: 'callout',
            title: 'Overload কেবল কম্পাইলারের জন্য',
            text: 'অন্যান্য ভাষার মতো TypeScript রানটাইমে ভিন্ন ভিন্ন ওভারলোডের জন্য আলাদা ফাংশন তৈরি করে না। তাই মূল ফাংশনের ভেতর `typeof` বা `Array.isArray` দিয়ে সঠিক শাখা বেছে নেওয়ার দায়িত্ব আপনার কোডেরই।',
          },
        ],
      },
    ],
    takeaways: [
      'ইনপুটের ধরন অনুযায়ী সুনির্দিষ্ট রিটার্ন টাইপ পেতে Function Overload খুবই কার্যকর।',
      'কলকারীর কাছে কেবল উপরের Overload সিগনেচারগুলোই দৃশ্যমান থাকে, নিচের ইমপ্লিমেন্টেশন সিগনেচারটি নয়।',
      'রিটার্ন টাইপ একই থাকলে অকারণে Overload না বাড়িয়ে সাধারণ Union প্যারামিটার ব্যবহার করুন।',
    ],
    exercise: {
      title: 'একটি বা অনেকগুলো সার্চ কীওয়ার্ড পরিষ্কার করা',
      description:
        '`normalizeTerm` ফাংশনের জন্য দুটি Overload লিখুন: একটি `string` দিলে `.trim().toLowerCase()` করা `string` রিটার্ন করবে, আর `readonly string[]` দিলে প্রতিটি শব্দ পরিষ্কার করে `string[]` রিটার্ন করবে। এরপর মূল ইমপ্লিমেন্টেশন লিখে দুটি কলই পরীক্ষা করে দেখান।',
      starterCode: `// এখানে দুটি Overload সিগনেচার লিখুন
function normalizeTerm(value: string): string;
function normalizeTerm(value: readonly string[]): string[];

function normalizeTerm(value: string | readonly string[]): string | string[] {
  // এখানে string এবং অ্যারে উভয় ক্ষেত্র হ্যান্ডেল করুন
  return "";
}

const one: string = normalizeTerm(" TypeScript ");
const many: string[] = normalizeTerm([" Array ", " TUPLE "]);
console.log(one, many);`,
      solution: `function normalizeTerm(value: string): string;
function normalizeTerm(value: readonly string[]): string[];
function normalizeTerm(value: string | readonly string[]): string | string[] {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }
  return value.map((term) => term.trim().toLowerCase());
}

const one: string = normalizeTerm(" TypeScript ");
const many: string[] = normalizeTerm([" Array ", " TUPLE "]);
console.log(one, many);`,
      explanation:
        'দুটি ওভারলোড সিগনেচার থাকার কারণে একক স্ট্রিং পাঠালে `one`-এর টাইপ সরাসরি `string` এবং অ্যারে পাঠালে `many`-এর টাইপ সরাসরি `string[]` হিসেবে পাওয়া গেছে। আর ভেতরে `typeof value === "string"` দিয়ে দুটি পথ আলাদাভাবে পরিচালনা করা হয়েছে।',
    },
    quiz: {
      question: 'একটি ফাংশনে যদি ১ আর্গুমেন্ট এবং ৩ আর্গুমেন্টের দুটি Overload সিগনেচার থাকে, তবে নিচের ইমপ্লিমেন্টেশনে ঐচ্ছিক প্যারামিটার থাকলেও বাইরে থেকে ২ আর্গুমেন্ট দিয়ে কল করা যাবে কি?',
      options: [
        'হ্যাঁ, ইমপ্লিমেন্টেশন সিগনেচার সবসময় বাইরে থেকে কল করা যায়',
        'না, বাইরে থেকে কেবল ঘোষিত Overload সিগনেচারগুলোই কল করা অনুমোদিত',
        'শুধু strict মোড বন্ধ থাকলেই কল করা যাবে',
        'শুধু রিটার্ন টাইপ string হলেই কল করা যাবে',
      ],
      answer: 1,
      explanation:
        'TypeScript-এ ইমপ্লিমেন্টেশন সিগনেচারটি কেবল ভেতরের কোড লেখার জন্য; বাইরে থেকে ফাংশন কল করার সময় শুধুমাত্র উপরের প্রকাশ্য Overload সিগনেচারগুলোই মিলিয়ে দেখা হয়।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Function Overloads',
        url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads',
      },
      {
        label: 'TypeScript Handbook: Call Signatures',
        url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#call-signatures',
      },
      {
        label: 'MDN: Functions Guide',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions',
      },
    ],
  },
  {
    id: 'classes-oop',
    title: 'Class ও Object-Oriented Design',
    subtitle: 'ডেটা ও মেথড একসাথে গুছিয়ে রাখা, প্রাইভেট ফিল্ডের গোপনীয়তা এবং ডেকোরেটরের ব্যবহার।',
    part: 3,
    duration: 22,
    level: 'মধ্যবর্তী',
    objectives: [
      'ক্লাসের `constructor`, মেথড এবং গেটার (`getter`) দিয়ে অবজেক্টের ডেটা নিরাপদে পরিচালনা করা।',
      'TypeScript-এর `private` এবং JavaScript-এর আসল প্রাইভেট ফিল্ড (`#field`)-এর পার্থক্য বোঝা।',
      'কখন ইনহেরিট্যান্স (`extends`) এবং কখন কম্পোজিশন (Composition) ব্যবহার করা উচিত তা জানা।',
    ],
    sections: [
      {
        id: 'classes-state-and-construction',
        title: 'ডেটা এবং কাজ যখন একই ছাদের নিচে: Class',
        blocks: [
          {
            kind: 'paragraph',
            text: '`interface` দিয়ে আমরা কেবল অবজেক্টের নকশা আঁকতে পারি, কিন্তু রানটাইমে নতুন অবজেক্ট তৈরি করা এবং তার ভেতরের ডেটা ও মেথডগুলোকে নিয়মের মধ্যে বেঁধে রাখার জন্য আমাদের আছে `class`। যেমন একজন পাঠক একটি বইয়ের কত পাতা পড়লেন (`#page`), তা যদি বাইরে থেকে যে কেউ ইচ্ছেমতো ঋণাত্মক সংখ্যা বসিয়ে নষ্ট করে দিতে পারে, তবে হিসাব গড়বড় হয়ে যাবে। তাই আমরা একটি `ReadingProgress` ক্লাস বানিয়ে পাতা বাড়ানোর কাজটি `advance()` মেথডের ভেতর নিরাপদে আবদ্ধ করে রাখতে পারি।',
          },
          {
            kind: 'code',
            filename: 'reading-progress.ts',
            language: 'typescript',
            caption: 'Class, #private ফিল্ড এবং getter দিয়ে বই পড়ার অগ্রগতি নিরাপদে ট্র্যাক করা।',
            code: `class ReadingProgress {
  readonly bookId: string;
  #page: number; // রানটাইমেও সম্পূর্ণ গোপন (private) ফিল্ড

  constructor(bookId: string, page = 0) {
    if (!Number.isInteger(page) || page < 0) {
      throw new Error("শুরুর পৃষ্ঠা শূন্য বা ধনাত্মক পূর্ণসংখ্যা হতে হবে");
    }
    this.bookId = bookId;
    this.#page = page;
  }

  // বাইরে থেকে শুধু পড়া যাবে, সরাসরি বদলানো যাবে না
  get page(): number {
    return this.#page;
  }

  advance(count: number): void {
    if (!Number.isInteger(count) || count <= 0) {
      throw new Error("পড়ার পৃষ্ঠা সংখ্যা ধনাত্মক পূর্ণসংখ্যা হতে হবে");
    }
    this.#page += count;
  }
}

const progress = new ReadingProgress("b1");
progress.advance(5);
console.log(progress.bookId, progress.page); // b1 5`,
          },
          {
            kind: 'paragraph',
            text: 'এখানে `get page()` থাকার কারণে বাইরে থেকে `progress.page` পড়া যাচ্ছে, কিন্তু কোনো `set page()` না থাকায় বাইরে থেকে কেউ `progress.page = -10` লিখতে পারবে না!',
          },
        ],
      },
      {
        id: 'classes-visibility-and-privacy',
        title: 'private বনাম #private: কোনটি আসল গোপনীয়তা দেয়?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ক্লাসের ভেতর প্রপার্টি গোপন রাখার দুটি উপায় আছে এবং এদের পার্থক্য জানা খুবই জরুরি: প্রথমত, TypeScript-এর নিজস্ব `private` কীওয়ার্ড (যেমন `private page: number`)। এটি শুধু কোড কম্পাইল করার সময় বাইরে থেকে প্রপার্টিটি ব্যবহার করতে বাধা দেয়; কিন্তু কম্পাইল হয়ে JavaScript হওয়ার পর এটি সাধারণ পাবলিক প্রপার্টিই থেকে যায়! দ্বিতীয়ত, JavaScript-এর নিজস্ব হ্যাশ প্রাইভেট ফিল্ড (`#page`)। এটি কম্পাইল টাইম এবং রানটাইম—উভয় জায়গাতেই শতভাগ গোপন থাকে; ক্লাসের বাইরে থেকে কোনোভাবেই `#page` ছোঁয়া যায় না।',
          },
          {
            kind: 'callout',
            title: 'সব ডেটার জন্যই কিন্তু Class বানানোর দরকার নেই',
            text: 'যদি আপনার শুধু কিছু ডেটা এক জায়গা থেকে আরেক জায়গায় পাঠাতে হয়, তবে সাধারণ অবজেক্ট (`{ id, title }`) এবং `interface`/`type` ব্যবহার করাই সবচেয়ে সহজ। কেবল যখন ডেটার নিজস্ব স্টেট ও মেথড একসাথে নিয়ন্ত্রণ করা দরকার, তখনই `class` ব্যবহার করুন।',
          },
        ],
      },
      {
        id: 'classes-inheritance-and-override',
        title: 'ইনহেরিট্যান্স (extends) এবং override কীওয়ার্ড',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একটি ক্লাস যখন আরেকটি ক্লাসের বিশেষ রূপ হয়—যেমন অডিও বুক (`AudioBook`) হলো সাধারণ বইয়েরই (`Book`) একটি রূপ, যাতে বাড়তি হিসেবে অডিওর সময়কাল (`durationMinutes`) থাকে—তখন আমরা `extends` ব্যবহার করতে পারি। আর মূল ক্লাসের কোনো মেথড নতুন ক্লাসে বদলে লিখলে তার আগে `override` কীওয়ার্ডটি লেখা খুব ভালো অভ্যাস। এতে মূল মেথডের নাম বানান ভুল হলে কম্পাইলার সাথে সাথে সতর্ক করে দেয়।',
          },
          {
            kind: 'code',
            filename: 'book-inheritance.ts',
            language: 'typescript',
            caption: 'extends এবং override ব্যবহার করে সাধারণ Book থেকে AudioBook তৈরি।',
            code: `class Book {
  constructor(public title: string) {}

  label(): string {
    return this.title;
  }
}

class AudioBook extends Book {
  constructor(title: string, public durationMinutes: number) {
    super(title); // মূল ক্লাসের constructor কল করা বাধ্যতামূলক
  }

  override label(): string {
    return super.label() + " (" + this.durationMinutes + " মিনিট)";
  }
}

const book: Book = new AudioBook("টাইপের গল্প", 45);
console.log(book.label()); // টাইপের গল্প (45 মিনিট)`,
          },
          {
            kind: 'paragraph',
            text: 'কনস্ট্রাক্টরের ভেতর `public title: string` লেখার ফলে TypeScript আপনাআপনিই `this.title = title` প্রপার্টিটি তৈরি ও অ্যাসাইন করে দেয়—একে বলে প্যারামিটার প্রপার্টি (Parameter Property)।',
          },
        ],
      },
      {
        id: 'classes-composition-and-contracts',
        title: 'কম্পোজিশন (Composition): যখন extends-এর চেয়ে সহযোগিতা বেশি কাজের',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সব সম্পর্কই কিন্তু `extends` দিয়ে প্রকাশ করা ঠিক নয়। যেমন একটি পড়ার সেশন (`ReadingSession`) শেষ হলে পাঠককে মেসেজ পাঠাতে হবে। এখন সেশন নিজে তো আর মেসেজ প্রেরক (`Notifier`) নয়! সেশনের কেবল একজন `Notifier` সহযোগী দরকার। এভাবে একটি ক্লাসের ভেতর অন্য একটি ইন্টারফেস বা অবজেক্টকে সহযোগী হিসেবে নেওয়াকে বলে কম্পোজিশন (`Composition`)। এতে পরে কনসোলের বদলে ইমেইল বা এসএমএস নোটিফায়ার বসানো পানির মতো সহজ হয়ে যায়।',
          },
          {
            kind: 'code',
            filename: 'session-composition.ts',
            language: 'typescript',
            caption: 'implements এবং Composition ব্যবহার করে নমনীয় নোটিফিকেশন ব্যবস্থা।',
            code: `interface Notifier {
  send(message: string): void;
}

class ConsoleNotifier implements Notifier {
  send(message: string): void {
    console.log(message);
  }
}

class ReadingSession {
  // সুনির্দিষ্ট ক্লাসের বদলে Notifier ইন্টারফেসের ওপর নির্ভর করা হচ্ছে
  constructor(private readonly notifier: Notifier) {}

  complete(title: string): void {
    this.notifier.send(title + " পড়া সম্পন্ন হয়েছে!");
  }
}

new ReadingSession(new ConsoleNotifier()).complete("ভিত্তি");`,
          },
          {
            kind: 'list',
            items: [
              'রানটাইমে সত্যিকারের প্রাইভেট ফিল্ড দরকার হলে `#field` ব্যবহার করুন।',
              '"একটি আরেকটির বিশেষ রূপ" (is-a) হলে `extends`, আর "একটির আরেকটিকে প্রয়োজন" (has-a) হলে কম্পোজিশন বেছে নিন।',
              'সাবক্লাসে মেথড ওভাররাইড করার সময় সবসময় `override` লিখুন।',
            ],
          },
        ],
      },
      {
        id: 'classes-standard-method-decorators',
        title: 'বোনাস অ্যাডভান্সড ধারণা: Standard Method Decorator',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কখনো কি মনে হয়েছে ক্লাসের কোনো মেথড কল হওয়ার সময় মূল কোড না ছুঁয়েই যদি স্বয়ংক্রিয়ভাবে কনসোলে লগ করা যেত? TypeScript 5 থেকে আধুনিক স্ট্যান্ডার্ড ডেকোরেটর (`Decorator`) দিয়ে ঠিক এই কাজটিই করা যায়! মেথডের ঠিক উপরে `@traceMethod` লিখে দিলে ডেকোরেটর ফাংশনটি মূল মেথড এবং `ClassMethodDecoratorContext` পায়, এবং মেথডের চারপাশে বাড়তি লগিং যুক্ত করে দেয়।',
          },
          {
            kind: 'code',
            filename: 'standard-method-decorator.ts',
            language: 'typescript',
            caption: 'Standard Method Decorator দিয়ে মেথড কলের লগ রাখা।',
            code: `function traceMethod<This, Args extends unknown[], Result>(
  method: (this: This, ...args: Args) => Result,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>
): (this: This, ...args: Args) => Result {
  return function (this: This, ...args: Args): Result {
    console.log("কল হয়েছে মেথড: " + String(context.name));
    return method.call(this, ...args);
  };
}

class ReadingReport {
  constructor(readonly reader: string) {}

  @traceMethod
  summarize(title: string, pages: number): string {
    return this.reader + ": " + title + ", " + pages + " পৃষ্ঠা";
  }
}

const report = new ReadingReport("রিমা");
console.log(report.summarize("ভিত্তি", 5));`,
          },
          {
            kind: 'callout',
            title: 'স্ট্যান্ডার্ড ডেকোরেটর বনাম পুরোনো experimentalDecorators',
            text: 'আধুনিক স্ট্যান্ডার্ড ডেকোরেটর ব্যবহারের জন্য `experimentalDecorators` ফ্ল্যাগ চালু করার দরকার নেই। এটি সরাসরি JavaScript-এর নতুন স্ট্যান্ডার্ড নিয়ম মেনে কাজ করে এবং রানটাইমে মেথডের আচরণে নতুন র‍্যাপার যুক্ত করে।',
          },
        ],
      },
    ],
    takeaways: [
      'ক্লাস আমাদের ডেটা (state) এবং সেই ডেটা পরিবর্তনের নিয়ম (methods) এক জায়গায় সুরক্ষিত রাখতে সাহায্য করে।',
      'TypeScript-এর `private` কেবল কম্পাইল টাইমের বাধা, আর `#field` হলো JavaScript-এর রানটাইম প্রাইভেট ফিল্ড।',
      'ক্লাসের ভেতর বাহ্যিক সেবা (যেমন লগার বা নোটিফায়ার) যুক্ত করতে ইনহেরিট্যান্সের চেয়ে কম্পোজিশন অনেক বেশি নমনীয়।',
    ],
    exercise: {
      title: 'লক্ষ্যমাত্রার ভেতর বই পড়ার কাউন্টার তৈরি',
      description:
        '`ReadingCounter` নামের একটি ক্লাস তৈরি করুন যাতে `readonly target: number` এবং প্রাইভেট `#read = 0` থাকবে। কনস্ট্রাক্টরে ধনাত্মক পূর্ণসংখ্যার `target` নিন। `add(count: number)` মেথডে ধনাত্মক পূর্ণসংখ্যা যোগ হবে, তবে মোট পড়া যেন `target` ছাড়িয়ে না যায় (ছাড়ালে Error ছুড়বে)। সবশেষে `get remaining(): number` গেটার দিয়ে বাকি পৃষ্ঠার সংখ্যা রিটার্ন করুন।',
      starterCode: `class ReadingCounter {
  readonly target: number;
  #read = 0;

  constructor(target: number) {
    // target বৈধ কি না চেক করে initialize করুন
    this.target = target;
  }

  add(count: number): void {
    // count বৈধ কি না এবং target ছাড়িয়ে যাচ্ছে কি না চেক করে #read বাড়ান
  }

  get remaining(): number {
    return 0;
  }
}

const counter = new ReadingCounter(20);
counter.add(5);
console.log(counter.remaining); // 15`,
      solution: `class ReadingCounter {
  readonly target: number;
  #read = 0;

  constructor(target: number) {
    if (!Number.isInteger(target) || target <= 0) {
      throw new Error("লক্ষ্যমাত্রা অবশ্যই ধনাত্মক পূর্ণসংখ্যা হতে হবে");
    }
    this.target = target;
  }

  add(count: number): void {
    if (!Number.isInteger(count) || count <= 0) {
      throw new Error("যোগ করার পরিমাণ ধনাত্মক পূর্ণসংখ্যা হতে হবে");
    }
    if (this.#read + count > this.target) {
      throw new Error("লক্ষ্যমাত্রার চেয়ে বেশি পৃষ্ঠা যোগ করা যাবে না");
    }
    this.#read += count;
  }

  get remaining(): number {
    return this.target - this.#read;
  }
}

const counter = new ReadingCounter(20);
counter.add(5);
console.log(counter.remaining); // 15`,
      explanation:
        '`#read` প্রাইভেট হওয়ায় বাইরে থেকে কেউ ভুল মান বসাতে পারবে না। আর `add` মেথডে আগে সব শর্ত পরীক্ষা করে তবেই যোগ করা হয়েছে, যাতে কোনো শর্ত ভাঙলে আগের স্টেট নষ্ট না হয়।',
    },
    quiz: {
      question: 'নিচের কোন সিনট্যাক্সটি কম্পাইল হওয়ার পরেও JavaScript রানটাইমে প্রপার্টিকে সত্যিকারের গোপন (private) রাখে?',
      options: ['readonly page', 'private page', '#page', 'interface-এর ভেতর page'],
      answer: 2,
      explanation:
        '`#page` হলো JavaScript-এর নিজস্ব প্রাইভেট ফিল্ড, যা রানটাইমেও ক্লাসের বাইরে থেকে অ্যাক্সেস করা অসম্ভব। অন্যদিকে `private page` ও `readonly page` কেবল কম্পাইল টাইমে TypeScript চেক করে।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Classes',
        url: 'https://www.typescriptlang.org/docs/handbook/2/classes.html',
      },
      {
        label: 'MDN: Private elements (#)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements',
      },
      {
        label: 'TypeScript 5.0: Standard Decorators',
        url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#decorators',
      },
    ],
  },
  {
    id: 'structural-typing',
    title: 'Structural Typing ও Variance',
    subtitle: 'TypeScript কীভাবে টাইপের নামের বদলে অবজেক্টের ভেতরের গঠন মিলিয়ে দেখে এবং ফাংশনের সামঞ্জস্যতা যাচাই করে।',
    part: 3,
    duration: 23,
    level: 'মধ্যবর্তী',
    objectives: [
      'টাইপের নামের বদলে প্রপার্টির গঠন দেখে কীভাবে Structural Typing কাজ করে তা বোঝা।',
      'ফাংশনের রিটার্ন টাইপ এবং প্যারামিটারের সামঞ্জস্যতা (Covariance ও Contravariance) সহজ উদাহরণে শেখা।',
      'পরিবর্তনশীল অ্যারে (Mutable Array) অ্যাসাইন করার সময় কী ঝুঁকি থাকতে পারে এবং কীভাবে `readonly` তা দূর করে তা জানা।',
    ],
    sections: [
      {
        id: 'structural-shape-assignment',
        title: 'নামে কী আসে যায়? গঠন মিললেই হলো! (Structural Typing)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেক প্রোগ্রামিং ভাষায় দুটি টাইপের নাম আলাদা হলে একটির ভ্যারিয়েবল অন্যটিতে রাখা যায় না। কিন্তু TypeScript চলে স্ট্রাকচারাল টাইপিং (`Structural Typing`) নিয়মে! এর মানে হলো—কম্পাইলার দেখে আপনার অবজেক্টের ভেতর কাঙ্ক্ষিত প্রপার্টিগুলো সঠিক টাইপে উপস্থিত আছে কি না। ধরুন, `Named` টাইপ চায় শুধু `{ name: string }`, আর `Reader` টাইপে `name`-এর পাশাপাশি `read()` মেথডও আছে। যেহেতু একজন `Reader`-এর ভেতর অবশ্যই `name` আছে, তাই যেকোনো `Named` ভ্যারিয়েবলে একটি `Reader` অবজেক্ট অনায়াসে রাখা যাবে!',
          },
          {
            kind: 'code',
            filename: 'structural-reader.ts',
            language: 'typescript',
            caption: 'বেশি তথ্য থাকা Reader অবজেক্টকে কম তথ্য চাওয়া Named টাইপে ব্যবহার করা।',
            code: `type Named = { name: string };
type Reader = Named & { read: () => void };

const reader: Reader = {
  name: "রিমা",
  read: () => console.log("বই পড়ছি..."),
};

// Reader-এর ভেতর name প্রপার্টি থাকায় এটি Named হিসেবেও সম্পূর্ণ বৈধ!
const named: Named = reader;
console.log(named.name);

if (false) {
  // @ts-expect-error: Named টাইপের চুক্তিতে শুধু name আছে, তাই এখান থেকে read() ডাকা যাবে না।
  named.read();
}`,
          },
          {
            kind: 'paragraph',
            text: 'মনে রাখবেন, `const named: Named = reader` লিখলে মূল অবজেক্ট থেকে `read()` মেথডটি কিন্তু মুছে যায়নি! কেবল `named` ভ্যারিয়েবলের ভেতর দিয়ে দেখার সময় TypeScript আমাদের শুধু `name` প্রপার্টিটুকুই দেখতে দিচ্ছে।',
          },
        ],
      },
      {
        id: 'variance-covariant-returns',
        title: 'ফাংশনের রিটার্ন টাইপ: প্রতিশ্রুতির চেয়ে বেশি দেওয়া নিরাপদ (Covariance)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এবার ভাবুন, কেউ আপনার কাছে এমন একটি ফাংশন চেয়েছে যা কল করলে `{ name: string }` (`Named`) ফেরত দেবে। আপনি তাকে এমন একটি ফাংশন দিলেন যা `{ name: string, read: ... }` (`Reader`) ফেরত দেয়। এতে কি কোনো সমস্যা হবে? একদমই না! কারণ কলারের দরকার ছিল অন্তত `name` থাকা একটি অবজেক্ট, আর আপনার ফাংশন তা তো দিচ্ছেই, সাথে বাড়তি মেথডও দিচ্ছে। ফাংশনের রিটার্ন টাইপের এই সোজা দিকের সম্পর্ককে বলে কোভ্যারিয়েন্স (`Covariance`)।',
          },
          {
            kind: 'code',
            filename: 'covariant-factory.ts',
            language: 'typescript',
            caption: 'Named রিটার্ন করার জায়গায় আরও সমৃদ্ধ Reader রিটার্ন করা ফাংশন ব্যবহার।',
            code: `type Named = { name: string };
type Reader = Named & { read: () => void };

function makeReader(): Reader {
  return { name: "রিমা", read: () => console.log("বই পড়ছি...") };
}

// () => Named চায় এমন জায়গায় () => Reader ফাংশনটি অনায়াসে বসানো যায়
const makeNamed: () => Named = makeReader;
console.log(makeNamed().name);`,
          },
        ],
      },
      {
        id: 'variance-contravariant-parameters',
        title: 'ফাংশনের প্যারামিটার: দিকটা কেন উল্টে যায়? (Contravariance)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'রিটার্ন টাইপের বেলায় ব্যাপারটা সোজা হলেও, ফাংশনের ইনপুট প্যারামিটারের বেলায় কিন্তু ছবিটা ঠিক উল্টো! ঠান্ডা মাথায় একটি উদাহরণ ভাবুন: আপনার কাছে একটি কলব্যাক ফাংশন চাওয়া হয়েছে, যেটিকে কল করার সময় একটি পূর্ণাঙ্গ `Reader` অবজেক্ট (`name` ও `read` সহ) পাঠানো হবে। আপনি সেখানে এমন একটি সহজ ফাংশন দিলেন যা শুধু `value.name` প্রিন্ট করে (`(value: Named) => void`)। এটি শতভাগ নিরাপদ, কারণ পাঠানো `Reader`-এর ভেতর অবশ্যই `name` আছে! কিন্তু উল্টোটা ভাবুন—যেখানে কেবল সাধারণ `Named` (`{ name: "অতিথি" }`) পাঠানো হবে, সেখানে যদি আপনি এমন ফাংশন দেন যা ভেতরে গিয়ে `value.read()` কল করতে চায়, তবেই ঘটবে ক্র্যাশ! প্যারামিটারের এই উল্টো দিকের নিরাপত্তাকে বলে কন্ট্রাভ্যারিয়েন্স (`Contravariance`)।',
          },
          {
            kind: 'code',
            filename: 'contravariant-callback.ts',
            language: 'typescript',
            caption: 'Reader হ্যান্ডলারে Named ফাংশন নিরাপদ, কিন্তু উল্টোটি বিপজ্জনক।',
            code: `type Named = { name: string };
type Reader = Named & { read: () => void };

const greetNamed = (value: Named): void => console.log(value.name);
const needsReader = (value: Reader): void => value.read();

// নিরাপদ: যে কলার Reader পাঠাবে, সে শুধু name ব্যবহার করা ফাংশনকে নিরাপদে কল করতে পারে
const readerHandler: (value: Reader) => void = greetNamed;
readerHandler({ name: "রিমা", read: () => console.log("পড়ছি") });

if (false) {
  // @ts-expect-error: যে কলার শুধু Named পাঠাবে, তার অবজেক্টে read() নাও থাকতে পারে!
  const namedHandler: (value: Named) => void = needsReader;
  console.log(namedHandler);
}`,
          },
        ],
      },
      {
        id: 'variance-mutable-container-limits',
        title: 'পরিবর্তনশীল অ্যারের (Mutable Array) একটি লুকানো ঝুঁকি',
        blocks: [
          {
            kind: 'paragraph',
            text: 'TypeScript আমাদের কাজের সুবিধার জন্য `Reader[]` অ্যারেকে `Named[]` ভ্যারিয়েবলে রাখার অনুমতি দেয়। শুধু পড়ার জন্য এটি দারুণ হলেও, কেউ যদি ওই `Named[]` ভ্যারিয়েবল দিয়ে `.push({ name: "অতিথি" })` করে দেয়, তবে মূল `readers` অ্যারের ভেতর এমন এক অবজেক্ট ঢুকে পড়বে যার কোনো `read()` মেথডই নেই! এই ঝুঁকি এড়ানোর সবচেয়ে সহজ উপায় হলো—যখন কোনো ফাংশনকে শুধু অ্যারে পড়তে দেবেন, তখন টাইপে `readonly Named[]` ব্যবহার করা।',
          },
          {
            kind: 'code',
            filename: 'mutable-variance.ts',
            language: 'typescript',
            caption: 'readonly অ্যারে ব্যবহার করে অপ্রত্যাশিত push ও ডেটা দূষণ বন্ধ করা।',
            code: `type Named = { name: string };
type Reader = Named & { read: () => void };

const readers: Reader[] = [
  { name: "রিমা", read: () => console.log("পড়ছি") },
];

// readonly ব্যবহার করায় এই রেফারেন্স দিয়ে কেউ ভুল অবজেক্ট push করতে পারবে না
const view: readonly Named[] = readers;
console.log(view[0]?.name);

if (false) {
  // @ts-expect-error: readonly অ্যারেতে নতুন উপাদান push করা নিষিদ্ধ।
  view.push({ name: "অতিথি" });
}`,
          },
          {
            kind: 'list',
            items: [
              'কম প্রপার্টি চাওয়া জায়গায় বেশি প্রপার্টি থাকা অবজেক্ট দেওয়া নিরাপদ।',
              'ফাংশনের রিটার্নে বেশি নির্দিষ্ট টাইপ এবং প্যারামিটারে কম নির্দিষ্ট টাইপ নিরাপদ।',
              'অ্যারে অ্যাসাইনমেন্টে মিউটেশনের ঝুঁকি এড়াতে `readonly` অ্যারে ব্যবহার করুন।',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'TypeScript টাইপের নামের বদলে অবজেক্টের ভেতরের প্রপার্টির গঠন (shape) মিলিয়ে সামঞ্জস্যতা যাচাই করে।',
      'ফাংশন রিটার্নের ক্ষেত্রে বেশি তথ্য দেওয়া নিরাপদ (Covariant), আর প্যারামিটারের ক্ষেত্রে কম তথ্য দাবি করা নিরাপদ (Contravariant)।',
      'পরিবর্তনশীল অ্যারের মাধ্যমে ভুল ডেটা ঢুকে পড়া ঠেকাতে `readonly` অ্যারে ব্যবহার করা উচিত।',
    ],
    exercise: {
      title: 'ডকুমেন্ট প্রডিউসার ও কনজিউমার ফাংশনের সামঞ্জস্যতা',
      description:
        '`Resource` টাইপে `{ title: string }` এবং `DocumentResource` টাইপে `Resource & { content: string }` দেওয়া আছে। `createDocument(): DocumentResource` ফাংশনটিকে `() => Resource` টাইপের ভ্যারিয়েবলে রাখুন (Covariance) এবং `printResource(resource: Resource): void` ফাংশনটিকে `(doc: DocumentResource) => void` টাইপের ভ্যারিয়েবলে রেখে (Contravariance) কল করে দেখান।',
      starterCode: `type Resource = { title: string };
type DocumentResource = Resource & { content: string };

function createDocument(): DocumentResource {
  return { title: "ভিত্তি", content: "টাইপের প্রথম পাঠ" };
}

function printResource(resource: Resource): void {
  console.log(resource.title);
}

// নিচের দুটি ভ্যারিয়েবলে উপযুক্ত ফাংশন অ্যাসাইন করুন এবং কল করুন
`,
      solution: `type Resource = { title: string };
type DocumentResource = Resource & { content: string };

function createDocument(): DocumentResource {
  return { title: "ভিত্তি", content: "টাইপের প্রথম পাঠ" };
}

function printResource(resource: Resource): void {
  console.log(resource.title);
}

const resourceFactory: () => Resource = createDocument;
const documentConsumer: (document: DocumentResource) => void = printResource;

console.log(resourceFactory().title);
documentConsumer(createDocument());`,
      explanation:
        '`createDocument` যেহেতু `title` ও `content` দুটোই ফেরত দেয়, তাই যাঁর শুধু `title` (`Resource`) দরকার তাঁর জন্য এটি সম্পূর্ণ নিরাপদ। আবার `printResource`-এর কাজ করতে শুধু `title` লাগে, তাই তাকে পূর্ণাঙ্গ `DocumentResource` দিলে সে অনায়াসে কাজ করতে পারে।',
    },
    quiz: {
      question: '`Reader`-এ `name` ও `read()` আছে, আর `Named`-এ শুধু `name` আছে। `(reader: Reader) => void` কলব্যাকের জায়গায় নিচের কোন ফাংশনটি দেওয়া নিরাপদ?',
      options: [
        'শুধু আরও বেশি মেথড দাবি করা ফাংশন',
        'যেকোনো Named (`(value: Named) => void`) গ্রহণ করতে পারে এমন ফাংশন',
        'শুধু number গ্রহণ করা ফাংশন',
        'যে ফাংশন কখনোই কোনো আর্গুমেন্ট গ্রহণ করতে পারে না',
      ],
      answer: 1,
      explanation:
        'কলব্যাকটিকে যখন কল করা হবে, তখন তাকে একটি `Reader` দেওয়া হবে। আর প্রতিটি `Reader`-এর ভেতরেই `name` প্রপার্টি আছে। তাই যে ফাংশনের কাজ করতে শুধু `Named` (`name`) লাগে, সে যেকোনো `Reader`-কে নিরাপদে সামলাতে পারবে।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Type Compatibility',
        url: 'https://www.typescriptlang.org/docs/handbook/type-compatibility.html',
      },
      {
        label: 'TypeScript TSConfig: strictFunctionTypes',
        url: 'https://www.typescriptlang.org/tsconfig/strictFunctionTypes.html',
      },
      {
        label: 'TypeScript Handbook: The ReadonlyArray Type',
        url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type',
      },
    ],
  },
  {
    id: 'discriminated-unions',
    title: 'Discriminated Union ও State Modeling',
    subtitle: 'অ্যাপের লোডিং, সাকসেস ও এরর অবস্থাকে নিখুঁতভাবে প্রকাশ করা এবং কোনো কেস বাদ পড়া ঠেকানো।',
    part: 3,
    duration: 22,
    level: 'মধ্যবর্তী',
    objectives: [
      'অনেকগুলো এলোমেলো ঐচ্ছিক প্রপার্টির বদলে একটি সাধারণ ট্যাগ (`status` বা `type`) দিয়ে Discriminated Union তৈরি করা।',
      '`switch` স্টেটমেন্ট এবং `assertNever` ব্যবহার করে সবগুলো অবস্থা (Exhaustiveness Check) কভার করা হয়েছে কি না তা নিশ্চিত করা।',
      'এক স্টেট থেকে অন্য স্টেটে যাওয়ার নিয়ম (State Transition) পরিষ্কারভাবে লেখা।',
    ],
    sections: [
      {
        id: 'states-correlated-data',
        title: 'অগোছালো Optional প্রপার্টি বাদ দিয়ে পরিষ্কার State তৈরি',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন, আপনার অ্যাপে একটি অধ্যায় লোড হচ্ছে। এর চারটি অবস্থা হতে পারে: এখনো শুরু হয়নি (`idle`), লোড হচ্ছে (`loading`), পড়া প্রস্তুত (`ready`), অথবা কোনো সমস্যা হয়েছে (`error`)। অনেকে একটি অবজেক্টেই `isLoading?: boolean`, `title?: string`, `errorMessage?: string` এভাবে সব ঐচ্ছিক করে লিখে ফেলেন। কিন্তু এতে ভুল করে একই সাথে `isLoading: true` আবার `errorMessage: "সমস্যা"` থাকা অদ্ভুত অবজেক্ট তৈরি হয়ে যেতে পারে! এর চেয়ে অনেক পরিষ্কার উপায় হলো প্রতিটি অবস্থার জন্য আলাদা অবজেক্ট রেখে তাদের সবাইকে একটি সাধারণ `status` প্রপার্টি দিয়ে ইউনিয়নে যুক্ত করা—একেই বলে ডিসক্রিমিনেটেড ইউনিয়ন (`Discriminated Union`)।',
          },
          {
            kind: 'code',
            filename: 'reader-states.ts',
            language: 'typescript',
            caption: 'status ট্যাগ দিয়ে প্রতিটি অবস্থার নিজস্ব ডেটা বাধ্যতামূলক করা।',
            code: `type ReaderState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; title: string }
  | { status: "error"; message: string };

const ready: ReaderState = { status: "ready", title: "ভিত্তি" };
console.log(ready.status, ready.title);

if (false) {
  // @ts-expect-error: status যখন "ready", তখন title থাকা বাধ্যতামূলক!
  const invalid: ReaderState = { status: "ready" };
  console.log(invalid);
}`,
          },
          {
            kind: 'paragraph',
            text: 'দেখুন কী চমৎকার! এখন `status: "ready"` হলে `title` থাকতেই হবে, আবার `status: "loading"` হলে ভুল করেও সেখানে `title` বা `message` থাকবে না। অসম্ভব স্টেট তৈরি হওয়ার পথই বন্ধ হয়ে গেল!',
          },
        ],
      },
      {
        id: 'states-exhaustive-switch',
        title: 'Exhaustive Switch: ভবিষ্যতে নতুন অপশন যোগ করলেও যেন ভুল না হয়',
        blocks: [
          {
            kind: 'paragraph',
            text: '`ReaderState`-এর ওপর আমরা যখন `switch (state.status)` চালাই, তখন প্রতিটি `case`-এর ভেতর TypeScript স্বয়ংক্রিয়ভাবে জানে কোন প্রপার্টিটি পাওয়া যাবে (যেমন `"ready"` কেসে `state.title`, আর `"error"` কেসে `state.message`)। আর সবগুলো কেস শেষে `default:` ব্লকে আমরা যদি `assertNever(state)` নামের ছোট্ট একটি হেল্পার কল করে রাখি, তবে ভবিষ্যতে কেউ নতুন আরেকটি স্টেট (যেমন `"cancelled"`) যোগ করে এই `switch`-এ তার কেস লিখতে ভুলে গেলেই কম্পাইলার সাথে সাথে লাল দাগ দিয়ে মনে করিয়ে দেবে!',
          },
          {
            kind: 'code',
            filename: 'exhaustive-reader-message.ts',
            language: 'typescript',
            caption: 'switch এবং assertNever দিয়ে সবগুলো স্টেট কভার করার নিশ্চয়তা।',
            code: `type ReaderState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; title: string }
  | { status: "error"; message: string };

// সব কেস হ্যান্ডেল করা হলে এখানে কেবল never পৌঁছাতে পারে
function assertNever(value: never): never {
  throw new Error("অপ্রত্যাশিত state: " + JSON.stringify(value));
}

function readerMessage(state: ReaderState): string {
  switch (state.status) {
    case "idle":
      return "পড়ার জন্য একটি অধ্যায় নির্বাচন করুন";
    case "loading":
      return "অধ্যায়টি লোড হচ্ছে...";
    case "ready":
      return "এখন পড়ুন: " + state.title;
    case "error":
      return "সমস্যা হয়েছে: " + state.message;
    default:
      return assertNever(state);
  }
}

console.log(readerMessage({ status: "ready", title: "ভিত্তি" }));`,
          },
        ],
      },
      {
        id: 'states-explicit-transitions',
        title: 'এক স্টেট থেকে অন্য স্টেটে যাওয়ার নিয়ম (State Transitions)',
        blocks: [
          {
            kind: 'paragraph',
            text: 'স্টেটের পাশাপাশি অ্যাপে কী কী ঘটনা (`ReaderEvent`) ঘটতে পারে, সেটিও আমরা আরেকটি ডিসক্রিমিনেটেড ইউনিয়ন দিয়ে সাজাতে পারি। যেমন `"start"` ইভেন্ট ঘটলে স্টেট হবে `"loading"`, আর `"loaded"` ইভেন্ট কেবল তখনই গ্রহণ করা হবে যখন বর্তমান স্টেট `"loading"` অবস্থায় আছে। এভাবে স্টেট পরিবর্তনের ফাংশন লিখলে অ্যাপের লজিক কখনোই এলোমেলো হয় না।',
          },
          {
            kind: 'code',
            filename: 'reader-transition.ts',
            language: 'typescript',
            caption: 'বর্তমান State এবং Event পরীক্ষা করে নিরাপদে নতুন State তৈরি করা।',
            code: `type ReaderState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; title: string }
  | { status: "error"; message: string };

type ReaderEvent =
  | { type: "start" }
  | { type: "loaded"; title: string }
  | { type: "failed"; message: string };

function assertNever(value: never): never {
  throw new Error("অপ্রত্যাশিত event: " + JSON.stringify(value));
}

function transition(state: ReaderState, event: ReaderEvent): ReaderState {
  switch (event.type) {
    case "start":
      return { status: "loading" };
    case "loaded":
      if (state.status !== "loading") throw new Error("আগে লোড শুরু হতে হবে");
      return { status: "ready", title: event.title };
    case "failed":
      if (state.status !== "loading") throw new Error("চলমান কোনো লোড পাওয়া যায়নি");
      return { status: "error", message: event.message };
    default:
      return assertNever(event);
  }
}

const loading = transition({ status: "idle" }, { type: "start" });
console.log(transition(loading, { type: "loaded", title: "ভিত্তি" }));`,
          },
        ],
      },
      {
        id: 'states-validation-boundaries',
        title: 'সার্ভার থেকে আসা ডেটা সরাসরি State ধরে নেবেন না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ডিসক্রিমিনেটেড ইউনিয়ন আমাদের নিজেদের কোডের ভেতর অসাধারণ নিরাপত্তা দেয়। কিন্তু সার্ভার থেকে JSON ডেটা আসলে শুধু `as ReaderState` লিখে দেবেন না; রানটাইমে চেক করে নিন `status` এবং তার সাথে দরকারি প্রপার্টিটি সত্যিই আছে কি না, তারপর আপনার অ্যাপের স্টেট তৈরি করুন।',
          },
          {
            kind: 'list',
            items: [
              'প্রতিটি স্টেটে একটি সাধারণ লিটারেল প্রপার্টি (যেমন `status` বা `kind`) রাখুন।',
              '`switch`-এর `default` কেসে `assertNever` ব্যবহার করে সব কেস কভার করার গ্যারান্টি নিন।',
              'পুরোনো স্টেট মিউটেট না করে ট্রানজিশন ফাংশন থেকে সবসময় নতুন স্টেট অবজেক্ট রিটার্ন করুন।',
            ],
          },
          {
            kind: 'callout',
            title: 'অসম্ভব স্টেটকে কোডেই অসম্ভব করে তুলুন',
            text: 'ভালো TypeScript কোডের অন্যতম সেরা কৌশল হলো ডেটার টাইপ এমনভাবে সাজানো, যেন ভুল বা অসংগত ডেটা কোডে লেখাই না যায়! ডিসক্রিমিনেটেড ইউনিয়ন ঠিক এই কাজটিই সবচেয়ে সুন্দরভাবে করে।',
          },
        ],
      },
    ],
    takeaways: [
      'একটি সাধারণ লিটারেল ট্যাগ (`status` বা `type`) ব্যবহার করে প্রতিটি অবস্থার সাথে তার নিজস্ব প্রয়োজনীয় ডেটা বেঁধে দিন।',
      '`switch` স্টেটমেন্টে `never` হেল্পার (`assertNever`) ব্যবহার করলে ভবিষ্যতে নতুন অপশন যোগ করার পর কোনো কেস বাদ পড়লে কম্পাইলার সাথে সাথে ধরিয়ে দেয়।',
      'স্টেটের গঠনের পাশাপাশি কোন স্টেট থেকে কোন স্টেটে যাওয়া বৈধ, তা ট্রানজিশন ফাংশনে স্পষ্টভাবে নিয়ন্ত্রণ করুন।',
    ],
    exercise: {
      title: 'বইয়ের অর্ডারের তিনটি অবস্থা ও বার্তা তৈরি',
      description:
        '`OrderState` নামের একটি Discriminated Union তৈরি করুন যার তিনটি অবস্থা থাকবে: `{ status: "pending" }`, `{ status: "paid"; paymentId: string }`, এবং `{ status: "failed"; reason: string }`। এরপর `assertNever` এবং `switch` ব্যবহার করে `orderMessage(order: OrderState): string` ফাংশনটি সম্পন্ন করুন।',
      starterCode: `type OrderState =
  | { status: "pending" }
  | { status: "paid"; paymentId: string }
  | { status: "failed"; reason: string };

function assertNever(value: never): never {
  throw new Error("অপ্রত্যাশিত অর্ডার: " + JSON.stringify(value));
}

function orderMessage(order: OrderState): string {
  // এখানে switch (order.status) লিখে তিনটি কেস এবং default: assertNever হ্যান্ডেল করুন
  return "";
}

console.log(orderMessage({ status: "paid", paymentId: "pay-101" }));
console.log(orderMessage({ status: "failed", reason: "সংযোগ সমস্যা" }));`,
      solution: `type OrderState =
  | { status: "pending" }
  | { status: "paid"; paymentId: string }
  | { status: "failed"; reason: string };

function assertNever(value: never): never {
  throw new Error("অপ্রত্যাশিত অর্ডার: " + JSON.stringify(value));
}

function orderMessage(order: OrderState): string {
  switch (order.status) {
    case "pending":
      return "অর্ডারটি অপেক্ষায় আছে";
    case "paid":
      return "পেমেন্ট সম্পন্ন: " + order.paymentId;
    case "failed":
      return "পেমেন্ট ব্যর্থ: " + order.reason;
    default:
      return assertNever(order);
  }
}

console.log(orderMessage({ status: "paid", paymentId: "pay-101" }));
console.log(orderMessage({ status: "failed", reason: "সংযোগ সমস্যা" }));`,
      explanation:
        '`order.status` চেক করার সাথে সাথে `"paid"` কেসে `order.paymentId` এবং `"failed"` কেসে `order.reason` নিরাপদে পাওয়া গেছে। আর তিনটি কেসই কভার হওয়ায় `default` শাখায় `order`-এর টাইপ `never` হয়ে `assertNever` সন্তুষ্ট হয়েছে।',
    },
    quiz: {
      question: '`OrderState`-এ ভবিষ্যতে নতুন `{ status: "cancelled" }` যোগ করার পর `switch`-এ তার `case` না লিখলে `assertNever(order)` কেন কম্পাইল এরর দেয়?',
      options: [
        'নতুন স্টেট রানটাইমে নিজে থেকে মুছে যায় বলে',
        'আগের কেসগুলোর পর `"cancelled"` বাকি থেকে যায়, তাই `default`-এ `order`-এর টাইপ আর `never` থাকে না',
        'নতুন অপশন যোগ করলে পুরো ইউনিয়ন `any` হয়ে যায় বলে',
        '`switch` সবসময় কেবল প্রথম কেসটিই চালায় বলে',
      ],
      answer: 1,
      explanation:
        'সবগুলো সম্ভাব্য কেস হ্যান্ডেল করা শেষ হলেই কেবল `default` ব্লকে ভ্যারিয়েবলটির টাইপ `never` হয়। `"cancelled"` কেস না লিখলে সেটি `default`-এ চলে আসে এবং `never` প্যারামিটারে `{ status: "cancelled" }` পাস হতে গিয়ে টাইপ এরর দেয়।',
    },
    references: [
      {
        label: 'TypeScript Handbook: Discriminated Unions',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions',
      },
      {
        label: 'TypeScript Handbook: Exhaustiveness Checking',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking',
      },
      {
        label: 'MDN: switch statement',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch',
      },
    ],
  },
];
