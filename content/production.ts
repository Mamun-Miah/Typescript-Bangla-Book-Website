import type { Lesson } from './types';

export const productionLessons: Lesson[] = [
  {
    id: 'react-typescript',
    title: 'React ও TypeScript',
    subtitle: 'স্পষ্ট Props চুক্তি, DOM Event হ্যান্ডলিং ও নির্ভুল State দিয়ে নির্ভরযোগ্য UI তৈরি',
    part: 7,
    duration: 28,
    level: 'অ্যাডভান্সড',
    objectives: [
      'React component-এর props এবং children-এর জন্য পরিষ্কার ও নিরাপদ চুক্তি (contract) লিখতে পারবেন।',
      'DOM input-এর event থেকে সঠিকভাবে তথ্য নিয়ে controlled input তৈরি করতে পারবেন।',
      'Discriminated union ব্যবহার করে API বা ডেটা লোডিংয়ের অসম্ভব state পুরোপুরি বাদ দিতে পারবেন।',
    ],
    sections: [
      {
        id: 'react-component-contracts',
        title: 'Component-এর চুক্তি (Props Contract) আগে ঠিক করুন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সহজ কথায় ভাবলে, একটি React component হলো এমন একটি ফাংশন যা বাইরে থেকে কিছু তথ্য (`props`) নেয় এবং তার ওপর ভিত্তি করে স্ক্রিনের দৃশ্য (UI) তৈরি করে। তাই কোনো component লেখার শুরুতেই তার `props`-এর type পরিষ্কারভাবে লিখে ফেলা হলো সবচেয়ে ভালো অভ্যাস। এই type-টি আসলে একটি চুক্তির মতো কাজ করে—যে কোড আপনার component-টি ব্যবহার করবে, সে আগে থেকেই জেনে যাবে কোন কোন তথ্য দেওয়া বাধ্যতামূলক আর কোনগুলো না দিলেও চলবে।',
          },
          {
            kind: 'paragraph',
            text: 'যেসব property ছাড়া component সঠিকভাবে কাজই করতে পারবে না, সেগুলোকে অবশ্যই বাধ্যতামূলক রাখুন। শুধু যেসব তথ্য সত্যিই না থাকলেও চলে (যেমন `disabled`), সেগুলোতেই কেবল `?` দিয়ে optional করুন। আবার component-এর ভেতরে লেখা, অন্য কোনো element বা শর্তসাপেক্ষ খালি মান গ্রহণ করতে চাইলে `children`-এর জন্য React-এর `ReactNode` type ব্যবহার করা সবচেয়ে সুবিধাজনক। সাধারণ React component-এর ক্ষেত্রে আলাদা করে ফাংশনের return type লেখার প্রয়োজন নেই, কারণ TypeScript নিজেই JSX দেখে return type বুঝে নেয়। মনে রাখবেন, ফাইলের ভেতরে JSX থাকলে সেটির নাম অবশ্যই `.tsx` দিয়ে শেষ হতে হবে।',
          },
          {
            kind: 'code',
            filename: 'src/TextField.tsx',
            language: 'tsx',
            caption: 'একটি সহজ ও পুনর্ব্যবহারযোগ্য controlled React input component।',
            code: `import type { ChangeEvent, ReactNode } from 'react';

// Component-টি বাইরে থেকে কী কী তথ্য নেবে তার স্পষ্ট চুক্তি
type TextFieldProps = {
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
  disabled?: boolean;
};

export function TextField({
  value,
  onValueChange,
  children,
  disabled = false,
}: TextFieldProps) {
  // ইনপুটে কিছু টাইপ করলে নতুন লেখাটুকু সরাসরি উপরের component-কে জানানো হচ্ছে
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onValueChange(event.currentTarget.value);
  }

  return (
    <label>
      {children}
      <input
        value={value}
        disabled={disabled}
        onChange={handleChange}
      />
    </label>
  );
}`,
          },
        ],
      },
      {
        id: 'react-events-and-hooks',
        title: 'DOM Event এবং Hook-এর দায়িত্ব আলাদা রাখুন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ব্রাউজারের সাধারণ `<input>` সবসময় `string` আকারে মান দেয়। আপনি যদি বয়সের মতো সংখ্যার ইনপুটও নেন, তবুও DOM থেকে প্রথমে সেটি লেখা হিসেবেই আসবে; পরে আপনার অ্যাপের নিয়ম মেনে সেটিকে সংখ্যায় রূপান্তর করে নিতে হবে। উপরের কোডে খেয়াল করুন, আমরা `event.target`-এর বদলে `event.currentTarget.value` ব্যবহার করেছি। কারণ `currentTarget` সবসময় সেই নির্দিষ্ট `<input>` এলিমেন্টটিকেই নির্দেশ করে যার ওপর `onChange` বসানো হয়েছে, ফলে TypeScript নিখুঁতভাবে বুঝতে পারে যে এর ভেতরে `.value` নামের একটি `string` আছে।',
          },
          {
            kind: 'paragraph',
            text: 'অনেক সময় আমরা JSX-এর ভেতরে সরাসরি ছোট inline ফাংশন লিখি, যেমন `onChange={(e) => setId(e.currentTarget.value)}`। তখন TypeScript নিজেই `e`-এর type চিনে নেয়। কিন্তু হ্যান্ডলার ফাংশনটি আলাদা করে বাইরে লিখলে `ChangeEvent<HTMLInputElement>` লিখে দেওয়া খুব কাজের। আর Hook ব্যবহারের সময় React-এর মৌলিক নিয়মগুলোও মনে রাখা জরুরি: কখনো `if` বা লুপের ভেতরে Hook ডাকবেন না, আর ব্যবহারকারী ফর্ম সাবমিট করলে সেই কাজ সরাসরি `onSubmit` হ্যান্ডলারেই রাখুন—অযথা `useEffect` দিয়ে সহজ কাজ জটিল করবেন না।',
          },
          {
            kind: 'list',
            items: [
              'নিজে অনুশীলন করার সময় আলাদা একটি React DOM প্রজেক্টে `react`, `react-dom`, `typescript` এবং `@types/react` ও `@types/react-dom` ইনস্টল করে নিন।',
              'আপনার প্রজেক্টের `tsconfig.json`-এ `strict: true`, DOM library এবং আধুনিক JSX transform চালু রাখুন।',
              'শুরুতেই সব জায়গায় `useMemo` বা `useCallback` বসানোর দরকার নেই; আগে সহজ কোড লিখুন এবং সত্যিকারের পারফরম্যান্স সমস্যা দেখা দিলে মাপজোখ করে অপ্টিমাইজ করুন।',
            ],
          },
        ],
      },
      {
        id: 'react-discriminated-request-state',
        title: 'Discriminated Union দিয়ে লোডিং ও ফলাফলের বৈধ অবস্থা সাজান',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনি সার্ভার থেকে একজন ব্যবহারকারীর তথ্য আনছেন। আপনি যদি আলাদা আলাদাভাবে `isLoading`, `user` এবং `error` নামের তিনটি state রাখেন, তাহলে কখনো ভুলবশত একই সময়ে `isLoading: false`, পুরোনো `user` এবং নতুন `error` একসঙ্গে স্ক্রিনে থেকে যেতে পারে! এই সমস্যার সবচেয়ে সুন্দর সমাধান হলো একটি Discriminated Union ব্যবহার করা।',
          },
          {
            kind: 'paragraph',
            text: 'নিচের `SearchState` টাইপটি দেখুন। এখানে আমাদের UI ঠিক চারটি সুনির্দিষ্ট অবস্থার যেকোনো একটিতে থাকতে পারে: `idle` (শুরুর অবস্থা), `loading` (খোঁজা হচ্ছে), `success` (তথ্য পাওয়া গেছে, তাই সাথে `user` আছে), অথবা `error` (সমস্যা হয়েছে, তাই সাথে `message` আছে)। এর ফলে `status === "success"` না হওয়া পর্যন্ত ভুল করেও `state.user` পড়ার কোনো সুযোগ TypeScript দেবে না। নিচে বোঝার সুবিধার জন্য একটি ছোট লোকাল ডেমো লোডার দেওয়া হয়েছে, যা পরে যেকোনো আসল API কলের সাথে সহজেই যুক্ত করা যাবে।',
          },
          {
            kind: 'code',
            filename: 'src/UserSearch.tsx',
            language: 'tsx',
            caption: 'Discriminated union ব্যবহার করে তৈরি একটি সম্পূর্ণ ও নিরাপদ ইউজার সার্চ কম্পোনেন্ট।',
            code: `import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { TextField } from './TextField';

type User = { id: string; name: string };

// প্রতিটি অবস্থার জন্য প্রয়োজনীয় তথ্য একসাথে বাঁধা আছে
type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; user: User }
  | { status: 'error'; message: string };

function SearchResult({ state }: { state: SearchState }) {
  switch (state.status) {
    case 'idle':
      return <p>অনুগ্রহ করে একটি ইউজার ID দিন।</p>;
    case 'loading':
      return <p role="status">তথ্য খোঁজা হচ্ছে...</p>;
    case 'success':
      // এই শাখায় TypeScript নিশ্চিতভাবে জানে যে state.user আছে
      return <p>ব্যবহারকারীর নাম: {state.user.name}</p>;
    case 'error':
      return <p role="alert">{state.message}</p>;
  }
}

export function UserSearch({
  loadUser,
}: {
  loadUser: (id: string) => Promise<User>;
}) {
  const [id, setId] = useState('1');
  const [state, setState] = useState<SearchState>({ status: 'idle' });

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const requestedId = id.trim();
    // খালি ইনপুট বা ইতিমধ্যে লোডিং চলতে থাকলে নতুন অনুরোধ পাঠানো হবে না
    if (!requestedId || state.status === 'loading') return;

    setState({ status: 'loading' });
    try {
      const user = await loadUser(requestedId);
      setState({ status: 'success', user });
    } catch (error: unknown) {
      setState({
        status: 'error',
        message: error instanceof Error ? error.message : 'অনুরোধটি সফল হয়নি',
      });
    }
  }

  return (
    <section>
      <form onSubmit={submit}>
        <TextField
          value={id}
          onValueChange={setId}
          disabled={state.status === 'loading'}
        >
          ব্যবহারকারীর ID
        </TextField>
        <button type="submit" disabled={state.status === 'loading'}>
          খুঁজুন
        </button>
      </form>
      <SearchResult state={state} />
    </section>
  );
}

// শেখার সুবিধার জন্য একটি ছোট স্থানীয় ডেমো ফাংশন
async function demoLoader(id: string): Promise<User> {
  if (id !== '1') throw new Error('এই ডেমোতে শুধু ID 1-এর তথ্য আছে');
  return { id, name: 'রিমা' };
}

export default function Demo() {
  return <UserSearch loadUser={demoLoader} />;
}`,
          },
        ],
      },
      {
        id: 'react-runtime-boundaries',
        title: 'মনে রাখবেন: Type এবং রানটাইমের আসল ডেটা এক জিনিস নয়',
        blocks: [
          {
            kind: 'paragraph',
            text: 'কোডে `Promise<User>` লিখে দিলেই কিন্তু সার্ভার থেকে আসা JSON আপনা-আপনি সঠিক হয়ে যায় না! এটি শুধু কোডের ভেতরে আমাদের প্রত্যাশাটুকু জানায়। বাস্তবে যখন `fetch` দিয়ে সার্ভার বা `localStorage` থেকে তথ্য আনবেন, তখন সেই ডেটা `unknown` ধরে নিয়ে আসলেই সেখানে সঠিক `id` ও `name` আছে কি না তা যাচাই (validate) করে নিতে হবে।',
          },
          {
            kind: 'paragraph',
            text: 'আরেকটি ছোট কিন্তু জরুরি বিষয় হলো তালিকা (list) রেন্ডার করা। কখনোই তালিকার ইন্ডেক্স (`index`) দিয়ে React-এর `key` বসাবেন না যদি তালিকাটি পরে সাজানো বা মোছা যায়; সবসময় ডেটার নিজস্ব স্থায়ী `id` ব্যবহার করুন। আর state বা props কখনো সরাসরি পরিবর্তন (mutate) না করে সবসময় নতুন object বা array তৈরি করে আপডেট করুন।',
          },
          {
            kind: 'callout',
            title: 'জোর করে Assertion নয়, সঠিক মডেলিং করুন',
            text: 'কোডে error দেখলে চট করে `user!` বা `as User` লিখে লাল দাগ লুকিয়ে ফেলবেন না। কেন মানটি `undefined` হতে পারে তা ভাবুন, Discriminated Union দিয়ে অবস্থাটি স্পষ্ট করুন এবং বাইরের তথ্যের জন্য রানটাইম যাচাই যোগ করুন।',
          },
        ],
      },
    ],
    takeaways: [
      'Props-এর type হলো component-এর সাথে বাইরের কোডের চুক্তি; `children` ও DOM event-এর জন্য React-এর নিজস্ব সুনির্দিষ্ট type ব্যবহার করুন।',
      'Discriminated union ব্যবহার করলে লোডিং, সফল ফলাফল ও এরর অবস্থা পরিষ্কার থাকে এবং অসম্ভব state তৈরি হতে পারে না।',
      'Hook-এর নিয়ম মানা, state অপরিবর্তনীয় (immutable) রাখা এবং সার্ভারের ডেটা রানটাইমে যাচাই করা—এগুলো type-এর পাশাপাশি আমাদেরই দায়িত্ব।',
    ],
    exercise: {
      title: 'Link এবং Button-এর জন্য নিরাপদ Action কম্পোনেন্ট তৈরি করুন',
      description: 'এমন একটি `Action` কম্পোনেন্ট লিখুন যা হয় একটি লিঙ্ক (`kind: "link"`) অথবা একটি বাটন (`kind: "button"`) হিসেবে কাজ করবে। লিঙ্ক হলে `href` দেওয়া বাধ্যতামূলক হবে, আর বাটন হলে `onActivate` ফাংশন দেওয়া বাধ্যতামূলক হবে। দুটিকে একই সাধারণ object-এ রেখে optional property বানাবেন না, যাতে কেউ ভুল করে লিঙ্কে `href` বাদ দিতে বা বাটনে `href` পাঠাতে না পারে।',
      language: 'tsx',
      solutionFilename: 'src/Action.tsx',
      starterCode: `// এখানে Discriminated Union দিয়ে ActionProps সাজান
type ActionProps =
  | { kind: 'link'; label: string; /* এখানে কী লাগবে? */ }
  | { kind: 'button'; label: string; /* এখানে কী লাগবে? */ };

export function Action(props: ActionProps) {
  // props.kind পরীক্ষা করে <a> অথবা <button> রিটার্ন করুন
}`,
      solution: `type ActionProps =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'button'; label: string; onActivate: () => void };

export function Action(props: ActionProps) {
  if (props.kind === 'link') {
    return <a href={props.href}>{props.label}</a>;
  }
  return (
    <button type="button" onClick={props.onActivate}>
      {props.label}
    </button>
  );
}

export default function ActionDemo() {
  return (
    <div>
      <Action kind="link" label="React ডকুমেন্টেশন" href="https://react.dev" />
      <Action
        kind="button"
        label="বার্তা দেখুন"
        onActivate={() => window.alert('কাজ সম্পন্ন হয়েছে!')}
      />
    </div>
  );
}`,
      explanation: 'এখানে `props.kind` পরীক্ষা করার সাথে সাথেই TypeScript স্বয়ংক্রিয়ভাবে বুঝে নেয় কখন `props.href` পাওয়া যাবে আর কখন `props.onActivate` পাওয়া যাবে। ফলে বাটনে ভুল করে `href` দেওয়া বা লিঙ্কে `href` ছাড়া কম্পোনেন্ট ব্যবহার করা কম্পাইল সময়েই ধরা পড়বে।',
    },
    quiz: {
      question: '`SearchState`-এর `success` শাখায় `user` প্রপার্টি বাধ্যতামূলক রাখার সবচেয়ে বড় সুবিধা কী?',
      options: [
        'সার্ভার থেকে আসা JSON ডেটা নিজে থেকেই যাচাই হয়ে যায়',
        '`status === "success"` পরীক্ষা করলেই `user` যে অবশ্যই আছে তার প্রমাণ TypeScript পেয়ে যায়',
        'কম্পোনেন্টের সব অপ্রয়োজনীয় রেন্ডারিং বন্ধ হয়ে যায়',
        'নেটওয়ার্কের পুরোনো অনুরোধ স্বয়ংক্রিয়ভাবে বাতিল হয়ে যায়',
      ],
      answer: 1,
      explanation: 'Discriminated union-এ `status` পরীক্ষা করার পর TypeScript নিশ্চিতভাবে সেই শাখার টাইপে চলে যায় (narrowing)। ফলে `success` শাখায় আলাদা করে `user` আছে কি না তা নিয়ে সন্দেহ থাকে না। তবে সার্ভারের JSON যাচাই বা রিকোয়েস্ট ক্যানসেল করার কোড আমাদের আলাদাভাবেই লিখতে হয়।',
    },
    references: [
      { label: 'React: Using TypeScript', url: 'https://react.dev/learn/typescript' },
      { label: 'React: Choosing the State Structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
      { label: 'React: useState', url: 'https://react.dev/reference/react/useState' },
    ],
  },
  {
    id: 'node-typescript',
    title: 'Node.js ও TypeScript',
    subtitle: 'Strict NodeNext কনফিগারেশন, Environment Variable যাচাই ও ছোট HTTP সার্ভার তৈরি',
    part: 7,
    duration: 30,
    level: 'অ্যাডভান্সড',
    objectives: [
      'Node.js runtime এবং TypeScript compiler-এর আলাদা দায়িত্ব স্পষ্টভাবে বুঝতে পারবেন।',
      'আধুনিক ES Module প্রজেক্টে strict `NodeNext` কনফিগারেশন ও `.js` ইমপোর্ট সঠিকভাবে লিখতে পারবেন।',
      'Environment variable এবং ফাইল সিস্টেম থেকে আসা তথ্য রানটাইমে যাচাই করতে পারবেন।',
    ],
    sections: [
      {
        id: 'node-runtime-and-compiler',
        title: 'Runtime কোড চালায়, আর Compiler কোড পরীক্ষা করে',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Node.js এবং TypeScript একসাথে ব্যবহারের শুরুতে একটি বিষয় খুব পরিষ্কার করে নেওয়া দরকার: Node.js হলো সেই ইঞ্জিন (runtime) যা আপনার JavaScript কোড চালায় এবং ফাইল পড়া, নেটওয়ার্ক সংযোগ বা প্রসেস নিয়ন্ত্রণের সুবিধা দেয়। অন্যদিকে TypeScript compiler (`tsc`) আপনার কোডের ভেতরের টাইপের চুক্তিগুলো পরীক্ষা করে এবং `.ts` ফাইল থেকে পরিষ্কার `.js` ফাইল তৈরি করে দেয়।',
          },
          {
            kind: 'paragraph',
            text: 'যদিও Node.js-এর নতুন সংস্করণগুলো সরাসরি কিছু সাধারণ TypeScript ফাইল চালাতে পারে, তবুও সেটি কিন্তু পূর্ণাঙ্গ টাইপ চেকিং করে না। তাই প্রফেশনাল প্রজেক্টে আমরা সবসময় স্পষ্ট একটি বিল্ড ও টাইপচেক ধাপ রাখি। আর মনে রাখবেন, `@types/node` প্যাকেজটি শুধু কোড এডিটর এবং কম্পাইলারকে Node-এর API (যেমন `process`, `fs`, `http`) চেনাতে সাহায্য করে; এটি নিজে কোনো Node runtime ইনস্টল করে না।',
          },
          {
            kind: 'list',
            items: [
              'অনুশীলনের জন্য আপনার কম্পিউটারে আলাদা একটি `node-ts-lab` ফোল্ডার খুলে সেখানে নিচের `package.json` এবং `src/config.ts` ও `src/server.ts` ফাইল তৈরি করুন।',
              'সেই ফোল্ডারে টার্মিনাল খুলে `npm install` চালালে শুধু আপনার অনুশীলন প্রজেক্টের জন্য প্রয়োজনীয় প্যাকেজগুলো যুক্ত হবে।',
              '`npm run build` দিয়ে কোড কম্পাইল করুন এবং সফল হলে `npm start` দিয়ে `dist/server.js` চালিয়ে দেখুন।',
            ],
          },
          {
            kind: 'code',
            filename: 'package.json',
            language: 'json',
            caption: 'Node.js ও TypeScript অনুশীলন প্রজেক্টের জন্য প্রয়োজনীয় package.json।',
            code: `{
  "name": "node-ts-lab",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "check": "tsc --noEmit -p tsconfig.json",
    "start": "node dist/server.js"
  },
  "devDependencies": {
    "typescript": "^6.0.0",
    "@types/node": "^24.0.0"
  }
}`,
          },
        ],
      },
      {
        id: 'node-module-resolution',
        title: 'NodeNext এবং `.js` ইমপোর্টের নিয়ম কেন এমন?',
        blocks: [
          {
            kind: 'paragraph',
            text: 'নতুনদের কাছে সবচেয়ে অবাক করা বিষয়গুলোর একটি হলো: আমাদের ফাইলটির নাম `src/config.ts`, অথচ অন্য ফাইল থেকে সেটিকে ইমপোর্ট করার সময় আমরা লিখছি `import { config } from "./config.js"`! এর কারণটি আসলে খুব যৌক্তিক। যখন আমরা `module: "NodeNext"` এবং `package.json`-এ `"type": "module"` ব্যবহার করি, তখন আমাদের কম্পাইল হওয়া কোড সরাসরি Node.js-এর নিজস্ব ES Module নিয়মে চলে।',
          },
          {
            kind: 'paragraph',
            text: 'Node.js-এর ES Module নিয়মে প্রতিটি রিলেটিভ ইমপোর্টে ফাইলের আসল রানটাইম এক্সটেনশন (`.js`) উল্লেখ করা বাধ্যতামূলক। TypeScript কম্পাইলার আপনার লেখা `./config.js` দেখেই বুদ্ধি করে সোর্স ফোল্ডারের `config.ts` ফাইলটি খুঁজে নেয়, আবার কম্পাইল শেষে যখন কোডটি `dist/` ফোল্ডারে যায়, তখন Node.js সত্যিই সেখানে `config.js` ফাইলটি পেয়ে যায়! তাই ব্রাউজার বান্ডলারের মতো এক্সটেনশন ছাড়া ইমপোর্ট Node.js-এ লিখবেন না।',
          },
          {
            kind: 'code',
            filename: 'tsconfig.json',
            language: 'json',
            caption: 'আধুনিক Node.js প্রজেক্টের জন্য একটি আদর্শ ও নিরাপদ tsconfig.json।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "noEmitOnError": true,
    "sourceMap": true,
    "types": ["node"],
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src/**/*.ts"]
}`,
          },
        ],
      },
      {
        id: 'node-environment-validation',
        title: 'Environment Variable থেকে নিরাপদ কনফিগারেশন তৈরি',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সার্ভার চালানোর সময় পোর্ট নম্বর বা অন্যান্য সেটিংস সাধারণত `process.env` থেকে আসে। কিন্তু `process.env.PORT`-এর টাইপ হলো `string | undefined`। আপনি যদি কোনো যাচাই ছাড়াই শুধু `Number(process.env.PORT)` লেখেন, তাহলে কেউ ভুল করে `PORT=""` (খালি স্ট্রিং) দিলে `Number("")` হয়ে যাবে `0`, আবার ভগ্নাংশ দিলেও সেটি সংখ্যা হয়ে যাবে!',
          },
          {
            kind: 'paragraph',
            text: 'তাই ভালো নিয়ম হলো: মানটি যদি একেবারেই দেওয়া না থাকে (`undefined`), কেবল তখনই একটি ডিফল্ট মান (যেমন `3000`) ব্যবহার করুন। কিন্তু মানটি যদি দেওয়া থাকে এবং সেটি বৈধ পোর্ট নম্বর না হয়, তবে অ্যাপ চালু হওয়ার শুরুতেই স্পষ্ট এরর দিয়ে থামিয়ে দিন। এতে ভুল কনফিগারেশন নিয়ে সার্ভার চালু হয়ে পরে অদ্ভুত সমস্যা তৈরি করতে পারবে না। আর খেয়াল রাখবেন, কখনো গোপন কী (secret) বা পাসওয়ার্ড এরর মেসেজে বা লগে প্রিন্ট করবেন না।',
          },
          {
            kind: 'code',
            filename: 'src/config.ts',
            language: 'typescript',
            caption: 'সার্ভার চালু হওয়ার আগেই PORT ভেরিয়েবলটি সঠিকভাবে যাচাই করে নেওয়ার ফাংশন।',
            code: `export function parsePort(raw: string | undefined): number {
  // কোনো মান না থাকলে ডিফল্ট পোর্ট 3000 ব্যবহার করব
  if (raw === undefined) return 3000;

  // শুধু ইংরেজি অঙ্ক (0-9) ছাড়া অন্য কিছু থাকলে সাথে সাথে বাতিল করব
  if (!/^[0-9]+$/.test(raw)) {
    throw new Error('PORT অবশ্যই একটি পূর্ণসংখ্যা হতে হবে');
  }

  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT অবশ্যই 1 থেকে 65535-এর মধ্যে হতে হবে');
  }
  return port;
}

export const config = { port: parsePort(process.env.PORT) };`,
          },
        ],
      },
      {
        id: 'node-http-and-failure',
        title: 'একটি ছোট HTTP সার্ভার এবং এরর সামলানোর পথ',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Node-এর বিল্ট-ইন `node:http` মডিউলটি বেশ নিচু স্তরের (low-level) একটি টুল। এটি আপনাকে রিকোয়েস্ট এবং রেসপন্স স্ট্রিম দেয়, কিন্তু নিজে থেকে JSON পার্স করা বা রাউটিং ফ্রেমওয়ার্কের কাজ করে দেয় না। নিচে আমরা একটি ছোট হেলথ-চেক সার্ভার তৈরি করেছি যা `GET /health` রুটে সার্ভারের অবস্থা জানায় এবং অন্য সব রুটে `404` ফেরত দেয়।',
          },
          {
            kind: 'paragraph',
            text: 'খেয়াল করুন, আমরা `server.on("error", ...)` ইভেন্টটিও শুনেছি। কেন? কারণ পোর্টটি যদি আগে থেকেই অন্য কোনো প্রোগ্রামের দখলে থাকে, তাহলে সার্ভার চালু হতে ব্যর্থ হবে এবং এই ইভেন্টের মাধ্যমে আমরা পরিষ্কার বার্তা দেখিয়ে প্রসেসটি বন্ধ করতে পারব। এছাড়া মনে রাখবেন, Node-এর ইভেন্ট লুপ যেন আটকে না যায় সেজন্য ফাইল পড়া বা নেটওয়ার্কের কাজগুলো সবসময় অ্যাসিনক্রোনাস (`Promise`-ভিত্তিক) রাখা উচিত।',
          },
          {
            kind: 'code',
            filename: 'src/server.ts',
            language: 'typescript',
            caption: 'যাচাইকৃত কনফিগারেশন ব্যবহার করে তৈরি একটি ছোট Node.js HTTP সার্ভার।',
            code: `import { createServer } from 'node:http';
import { config } from './config.js';

const server = createServer((request, response) => {
  const healthy = request.method === 'GET' && request.url === '/health';

  response.writeHead(healthy ? 200 : 404, {
    'Content-Type': 'application/json; charset=utf-8',
  });

  response.end(JSON.stringify(
    healthy
      ? { status: 'ok', uptime: process.uptime() }
      : { error: 'not_found' },
  ));
});

// পোর্ট খালি না থাকলে বা স্টার্টআপে সমস্যা হলে তা ধরার ব্যবস্থা
server.on('error', (error: Error) => {
  console.error('সার্ভার চালু করা যায়নি:', error.message);
  process.exitCode = 1;
});

server.listen(config.port, '127.0.0.1', () => {
  console.log('সার্ভার চলছে এই ঠিকানায়: http://127.0.0.1:' + config.port);
});`,
          },
          {
            kind: 'callout',
            title: 'এটি লোকাল অনুশীলন সার্ভার, পূর্ণাঙ্গ প্রোডাকশন সিস্টেম নয়',
            text: 'এই ছোট সার্ভারে ইউজার লগইন (authentication), অনুমতি যাচাই (authorization), HTTPS/TLS বা ডেটাবেস নেই। হেলথ চেক রুট কাজ করছে মানেই এটি সরাসরি ইন্টারনেটে উন্মুক্ত করার জন্য প্রস্তুত—এমনটা কখনো ভাববেন না।',
          },
        ],
      },
    ],
    takeaways: [
      'TypeScript কোড কম্পাইল ও পরীক্ষা করে, আর Node.js কম্পাইল হওয়া JavaScript কোড রানটাইমে চালায়—দুটি ধাপ সম্পূর্ণ আলাদা।',
      '`NodeNext` মোডে `package.json`-এর `"type": "module"` এবং রিলেটিভ ইমপোর্টে `.js` এক্সটেনশন একসাথে মিল রেখে লিখতে হয়।',
      '`process.env`, ফাইল বা নেটওয়ার্ক থেকে আসা যেকোনো তথ্য রানটাইমে যাচাই করে তবেই ব্যবহার করা নিরাপদ।',
    ],
    exercise: {
      title: 'JSON ফাইল থেকে যাচাইকৃত নামের তালিকা পড়ুন',
      description: 'এমন একটি `readNames(path)` ফাংশন লিখুন যা একটি UTF-8 JSON ফাইল পড়বে এবং সেখান থেকে শুধু `string`-এর তৈরি একটি array (`string[]`) ফেরত দেবে। ফাইলটিতে যদি কোনো সাধারণ object থাকে, বা array-এর ভেতরে সংখ্যা/অন্য কিছু মিশে থাকে, তবে তা গ্রহণ না করে `TypeError` ছুড়ে দেবে।',
      language: 'typescript',
      solutionFilename: 'src/read-names.ts',
      starterCode: `import { readFile } from 'node:fs/promises';

export async function readNames(path: string): Promise<string[]> {
  const text = await readFile(path, 'utf8');
  const value: unknown = JSON.parse(text);

  // এখানে যাচাই করুন value আসলেই একটি string-এর array কি না
  // না হলে TypeError ছুড়ে দিন, আর ঠিক থাকলে নতুন array রিটার্ন করুন
}`,
      solution: `import { readFile } from 'node:fs/promises';

export async function readNames(path: string): Promise<string[]> {
  const text = await readFile(path, 'utf8');
  const value: unknown = JSON.parse(text);
  if (
    !Array.isArray(value) ||
    !value.every((item: unknown): item is string => typeof item === 'string')
  ) {
    throw new TypeError('JSON ফাইলটিতে শুধুমাত্র string-এর array থাকতে হবে');
  }
  return [...value];
}

export async function printNames(path: string): Promise<void> {
  try {
    console.log(await readNames(path));
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : 'ফাইল পড়া সম্ভব হয়নি');
  }
}`,
      explanation: '`JSON.parse`-এর ফলাফলকে আমরা `unknown` হিসেবে নিয়েছি যাতে যাচাই না করে কিছু ব্যবহার করা না যায়। এরপর `Array.isArray` এবং `every`-এর ভেতরে type predicate (`item is string`) ব্যবহার করায় TypeScript নিশ্চিত হয়েছে যে পুরো তালিকাটিই আসলে `string[]`।',
    },
    quiz: {
      question: '`NodeNext` ESM প্রজেক্টে সোর্স ফাইলের নাম `config.ts` হওয়া সত্ত্বেও আমরা `./config.js` ইমপোর্ট লিখলে এটি কীভাবে কাজ করে?',
      options: [
        'Node.js রানটাইম নিজেই `.d.ts` ফাইল খুঁজে চালায়',
        'TypeScript কম্পাইলার সোর্স খোঁজার সময় `.ts` ফাইলটি চিনে নেয়, আর রানটাইমে Node.js কম্পাইল হওয়া `.js` ফাইলটি চালায়',
        '`tsconfig.json`-এর `paths` অপশন সব ইমপোর্ট নাম নিজে থেকে বদলে দেয়',
        '`@types/node` প্যাকেজটি সরাসরি `config.ts` ফাইলটি চালিয়ে দেয়',
      ],
      answer: 1,
      explanation: 'TypeScript কম্পাইলার ইমপোর্টের `.js` দেখে সোর্স ফোল্ডারের `.ts` ফাইলটি খুঁজে টাইপ চেক করে, কিন্তু আউটপুট ফাইলে ইমপোর্ট পথটি অপরিবর্তিত রাখে যাতে Node.js রানটাইমে আসল `.js` ফাইলটি খুঁজে পায়।',
    },
    references: [
      { label: 'TypeScript: Modules Reference', url: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html' },
      { label: 'Node.js: HTTP', url: 'https://nodejs.org/api/http.html' },
      { label: 'Node.js: TypeScript', url: 'https://nodejs.org/api/typescript.html' },
      { label: 'Node.js: File System Promises', url: 'https://nodejs.org/api/fs.html#promises-api' },
    ],
  },
  {
    id: 'testing-types',
    title: 'Runtime Test ও Type Test',
    subtitle: 'কোডের বাস্তব ফলাফল এবং পাবলিক Type চুক্তির ভুলগুলো আলাদাভাবে ধরার কৌশল',
    part: 7,
    duration: 32,
    level: 'অ্যাডভান্সড',
    objectives: [
      'Runtime test এবং compile-time type test কেন দুটোই প্রয়োজন এবং তাদের পার্থক্য কী তা ব্যাখ্যা করতে পারবেন।',
      'Vitest ব্যবহার করে সাধারণ ফলাফল, প্রান্তিক মান (edge cases) এবং এরর ছুড়ে দেওয়া পরীক্ষা করতে পারবেন।',
      '`expectTypeOf` এবং `@ts-expect-error` দিয়ে ফাংশনের টাইপ চুক্তি ও নিষিদ্ধ ব্যবহার পরীক্ষা করতে পারবেন।',
    ],
    sections: [
      {
        id: 'testing-two-contracts',
        title: 'দুটি আলাদা চুক্তি: কোডের আচরণ এবং কোডের Type',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অনেকেই ভাবেন, "আমি তো TypeScript ব্যবহার করছিই, তাহলে আবার টেস্ট লেখার কী দরকার?" আবার কেউ ভাবেন, "আমার তো সব ইউনিট টেস্ট পাস করছে, তাহলে টাইপ নিয়ে আলাদা করে ভাবার কী আছে?" বাস্তবে এই দুটি জিনিস সম্পূর্ণ আলাদা দুটি দিক পাহারা দেয়। একটি ফাংশনের parameter ও return type একদম সঠিক `number` হওয়া সত্ত্বেও ভেতরে গুণ করার বদলে যোগ করে ফেললে হিসাব ভুল হবে—এটি ধরবে **Runtime Test**। আবার ফাংশনটি রানটাইমে সঠিক হিসাব করলেও কোনো পরিবর্তনের কারণে তার return type যদি ভুলবশত `number` থেকে `any` বা `number | string` হয়ে যায়, সেটি ধরবে **Type Test**।',
          },
          {
            kind: 'paragraph',
            text: 'উদাহরণ হিসেবে নিচের `total` ফাংশনটি দেখুন। এটি পয়সা বা সেন্টের মতো ক্ষুদ্রতম মুদ্রা এককে পণ্যের দাম ও পরিমাণ গুণ করে মোট দাম বের করে। খেয়াল করুন, শুধু `number` টাইপ লিখে দিলেই কিন্তু ভগ্নাংশ (`0.5`), ঋণাত্মক সংখ্যা (`-10`) বা নিরাপদ সীমার বাইরের বিশাল সংখ্যা আটকানো যায় না। তাই টাইপের পাশাপাশি ফাংশনের ভেতরেও আমরা ব্যবসার নিয়মগুলো স্পষ্টভাবে যাচাই করেছি।',
          },
          {
            kind: 'code',
            filename: 'src/price.ts',
            language: 'typescript',
            caption: 'পূর্ণসংখ্যার মুদ্রা এককে নিরাপদ হিসাব করার ফাংশন।',
            code: `export function total(priceCents: number, quantity: number): number {
  // দাম এবং পরিমাণ দুটোই শূন্য বা ধনাত্মক পূর্ণসংখ্যা কি না তা পরীক্ষা করা হচ্ছে
  if (
    !Number.isSafeInteger(priceCents) || priceCents < 0 ||
    !Number.isSafeInteger(quantity) || quantity < 0
  ) {
    throw new RangeError('মূল্য ও পরিমাণ শূন্য বা ধনাত্মক পূর্ণসংখ্যা হতে হবে');
  }

  const result = priceCents * quantity;
  if (!Number.isSafeInteger(result)) {
    throw new RangeError('মোট মূল্য নিরাপদ সীমার বাইরে চলে গেছে');
  }
  return result;
}`,
          },
        ],
      },
      {
        id: 'testing-runtime-behavior',
        title: 'Runtime Test: ফাংশনটি সত্যিই চালিয়ে দেখা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Runtime test আমাদের ফাংশনটিকে সত্যিকারের ইনপুট দিয়ে চালায় এবং প্রাপ্ত ফলাফল আমাদের প্রত্যাশার সাথে মেলে কি না তা যাচাই করে। একটি ভালো টেস্ট স্যুট শুধু স্বাভাবিক ইনপুটই (`125 * 4 = 500`) দেখে না, বরং শূন্য (`0`), ঋণাত্মক সংখ্যা, ভগ্নাংশ, `NaN` এবং অতিরিক্ত বড় সংখ্যার মতো প্রান্তিক (boundary) দিকগুলোও পরীক্ষা করে।',
          },
          {
            kind: 'paragraph',
            text: 'একটি ছোট কিন্তু খুব গুরুত্বপূর্ণ নিয়ম: যখন আপনি পরীক্ষা করবেন যে ফাংশনটি সঠিক সময়ে এরর (`RangeError`) ছুড়ে দিচ্ছে কি না, তখন `expect(() => total(price, quantity)).toThrow(...)` এভাবে একটি কলব্যাক ফাংশনের ভেতরে কলটি লিখবেন। আপনি যদি সরাসরি `expect(total(price, quantity))` লিখে ফেলেন, তবে `expect` চলার আগেই ফাংশনটি ক্র্যাশ করবে এবং টেস্টটি সঠিকভাবে এরর ধরতে পারবে না।',
          },
          {
            kind: 'code',
            filename: 'src/price.test.ts',
            language: 'typescript',
            caption: 'Vitest দিয়ে স্বাভাবিক ফলাফল এবং অবৈধ ইনপুটের এরর পরীক্ষা।',
            code: `import { describe, expect, it } from 'vitest';
import { total } from './price.js';

describe('total ফাংশনের রানটাইম আচরণ', () => {
  it('চারটি জিনিসের মোট মূল্য সঠিকভাবে হিসাব করে', () => {
    expect(total(125, 4)).toBe(500);
  });

  it('পরিমাণ শূন্য হলে মোট মূল্য শূন্য দেয়', () => {
    expect(total(125, 0)).toBe(0);
  });

  it.each([
    [-1, 1],
    [100, 0.5],
    [Number.NaN, 1],
    [Number.MAX_SAFE_INTEGER, 2],
  ])('অবৈধ ইনপুট প্রত্যাখ্যান করে: দাম=%s, পরিমাণ=%s', (price, quantity) => {
    expect(() => total(price, quantity)).toThrow(RangeError);
  });
});`,
          },
        ],
      },
      {
        id: 'testing-static-regressions',
        title: 'Type Test: কম্পাইলার দিয়ে টাইপের চুক্তি পরীক্ষা করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এবার আসি Type Test-এ। Vitest-এ `.test-d.ts` নামের ফাইলগুলো রানটাইমে চালানো হয় না, বরং TypeScript কম্পাইলার দিয়ে বিশ্লেষণ করা হয়। এখানে `expectTypeOf` ব্যবহার করে আমরা নিশ্চিত করতে পারি যে `total` ফাংশনের প্রথম প্যারামিটার এবং রিটার্ন টাইপ আসলেই `number` আছে কি না।',
          },
          {
            kind: 'paragraph',
            text: 'পাশাপাশি, যেসব ভুল কল কম্পাইলারের আটকানো উচিত (যেমন সংখ্যার বদলে স্ট্রিং পাঠানো বা প্যারামিটার বাদ দেওয়া), সেগুলোর ঠিক আগের লাইনে আমরা `// @ts-expect-error` লিখে রাখি। এর অর্থ হলো: "পরের লাইনে অবশ্যই একটি টাইপ এরর থাকতে হবে; যদি ভবিষ্যতে কোনো পরিবর্তনের কারণে সেই লাইনে আর এরর না ধরে, তবে টেস্টটি ফেইল করবে!" তবে খেয়াল রাখবেন, `@ts-expect-error`-এর নিচে যেন বানান ভুল বা ভুল ইমপোর্ট না থাকে, তাই সবসময় উপরে কিছু বৈধ (positive) টাইপ টেস্টও সাথে রাখবেন।',
          },
          {
            kind: 'code',
            filename: 'src/price.test-d.ts',
            language: 'typescript',
            caption: 'কম্পাইল সময়ে পাবলিক টাইপ চুক্তি এবং নিষিদ্ধ ব্যবহার পরীক্ষা।',
            code: `import { expectTypeOf, test } from 'vitest';
import { total } from './price.js';

test('total ফাংশনের পাবলিক টাইপ চুক্তি', () => {
  expectTypeOf(total).parameter(0).toEqualTypeOf<number>();
  expectTypeOf(total).returns.toEqualTypeOf<number>();
  expectTypeOf(total(125, 2)).toEqualTypeOf<number>();

  // @ts-expect-error স্ট্রিং মূল্য গ্রহণ করা যাবে না
  total('125', 2);

  // @ts-expect-error পরিমাণ (quantity) বাদ দেওয়া যাবে না
  total(125);
});`,
          },
          {
            kind: 'callout',
            title: 'সাধারণ টেস্ট রান মানেই কিন্তু পূর্ণ Typecheck নয়',
            text: 'Vitest যখন সাধারণ রানটাইম টেস্ট চালায়, তখন সে দ্রুত চালানোর জন্য শুধু কোডটুকু ট্রান্সপাইল করে। তাই রিলিজ বা CI পাইপলাইনে রানটাইম টেস্টের পাশাপাশি `--typecheck` অথবা `tsc --noEmit` আলাদাভাবে চালানো জরুরি।',
          },
        ],
      },
      {
        id: 'testing-workflow-and-isolation',
        title: 'নিজের প্রজেক্টে দুটি পরীক্ষাই একসাথে সাজিয়ে নিন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আপনার নিজস্ব NodeNext অনুশীলন প্রজেক্টে নিচের `vitest.config.ts` ফাইলটি যোগ করে নিলে Vitest খুব সহজেই `.test.ts` (রানটাইম টেস্ট) এবং `.test-d.ts` (টাইপ টেস্ট) ফাইলগুলোকে আলাদা করে চিনতে পারবে। প্রথমে সাধারণ টেস্ট চালিয়ে ফাংশনের কাজ পরীক্ষা করুন, তারপর টাইপচেক চালিয়ে নিশ্চিত হোন যে আপনার টাইপের চুক্তিগুলোও অটুট আছে।',
          },
          {
            kind: 'list',
            items: [
              'আলাদা অনুশীলন ফোল্ডারে `npm install -D vitest typescript @types/node` চালান এবং `package.json`-এ `"type": "module"` রাখুন।',
              'ফাইলগুলো সাজান: `src/price.ts`, `src/price.test.ts`, `src/price.test-d.ts` এবং `vitest.config.ts`।',
              'রানটাইম টেস্ট চালাতে `npm exec vitest -- run` এবং রানটাইম ও টাইপ টেস্ট একসাথে চালাতে `npm exec vitest -- run --typecheck` ব্যবহার করুন।',
            ],
          },
          {
            kind: 'code',
            filename: 'vitest.config.ts',
            language: 'typescript',
            caption: 'রানটাইম ও টাইপ টেস্ট একসাথে পরিচালনার জন্য Vitest কনফিগারেশন।',
            code: `import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    typecheck: {
      include: ['src/**/*.test-d.ts'],
    },
  },
});`,
          },
        ],
      },
    ],
    takeaways: [
      'Runtime test ফাংশনের আসল হিসাব ও এরর পরীক্ষা করে, আর type test কম্পাইল সময়ের চুক্তি ও নিষিদ্ধ কল পরীক্ষা করে।',
      '`@ts-expect-error` শুধুমাত্র নির্দিষ্ট ভুল ব্যবহার যে কম্পাইলারে আটকাচ্ছে তা প্রমাণ করার জন্য; সাধারণ এরর লুকানোর জন্য নয়।',
      'প্রান্তিক মান (boundary cases), স্বাধীন টেস্ট ডেটা এবং আলাদা কম্পাইলার চেক মিলিয়েই একটি নির্ভরযোগ্য টেস্ট স্যুট তৈরি হয়।',
    ],
    exercise: {
      title: 'অজানা (unknown) ইনপুট যাচাইয়ের জন্য Runtime Test লিখুন',
      description: '`parseQuantity` ফাংশনটি `unknown` ইনপুট নিয়ে তা যদি শূন্য বা ধনাত্মক পূর্ণসংখ্যা হয় তবেই রিটার্ন করে, না হলে `TypeError` ছুড়ে দেয়। এই ফাংশনটির জন্য Vitest ব্যবহার করে বৈধ মান (`0` এবং `3`) এবং অবৈধ মান (`"3"`, `-1`, `1.5`, `Infinity`, `null`) পরীক্ষা করার টেস্ট লিখুন।',
      language: 'typescript',
      solutionFilename: 'src/quantity.test.ts',
      starterCode: `import { describe, expect, it } from 'vitest';

export function parseQuantity(value: unknown): number {
  if (
    typeof value !== 'number' ||
    !Number.isSafeInteger(value) || value < 0
  ) {
    throw new TypeError('অবৈধ quantity');
  }
  return value;
}

describe('parseQuantity', () => {
  // ১. শূন্য ও ধনাত্মক পূর্ণসংখ্যার জন্য টেস্ট লিখুন
  // ২. অবৈধ মানগুলোর জন্য toThrow(TypeError) টেস্ট লিখুন
});`,
      solution: `import { describe, expect, it } from 'vitest';

export function parseQuantity(value: unknown): number {
  if (
    typeof value !== 'number' ||
    !Number.isSafeInteger(value) || value < 0
  ) {
    throw new TypeError('অবৈধ quantity');
  }
  return value;
}

describe('parseQuantity', () => {
  it('শূন্য ও বৈধ পূর্ণসংখ্যা সঠিকভাবে গ্রহণ করে', () => {
    expect(parseQuantity(0)).toBe(0);
    expect(parseQuantity(3)).toBe(3);
  });

  it.each(['3', -1, 1.5, Infinity, null])('ভুল মান বাতিল করে: %s', (value) => {
    expect(() => parseQuantity(value)).toThrow(TypeError);
  });
});`,
      explanation: 'প্যারামিটারটি `unknown` হওয়ায় আমরা যেকোনো ধরনের ভুল ডেটা পাঠিয়ে ফাংশনটির রানটাইম সহনশীলতা পরীক্ষা করতে পেরেছি। শূন্য (`0`) যে একটি বৈধ পরিমাণ এবং ফাংশনটি তা ভুল করে বাতিল করছে না, সেটিও স্পষ্টভাবে পরীক্ষা করা হয়েছে।',
    },
    quiz: {
      question: 'Vitest-এর `.test-d.ts` টাইপ টেস্ট সম্পর্কে কোন কথাটি সঠিক?',
      options: [
        'এটি সব ধরনের ইনপুট দিয়ে ফাংশনটি রানটাইমে চালিয়ে দেখে',
        'এটি সার্ভারের ইউজার লগইন ও নিরাপত্তা নিশ্চিত করে',
        'এটি কম্পাইলারের মাধ্যমে শুধু টাইপের চুক্তি বিশ্লেষণ করে, কোডটি বাস্তবে চালায় না',
        'এটি লিখলে আর কোনো সাধারণ রানটাইম ইউনিট টেস্ট লেখার দরকার হয় না',
      ],
      answer: 2,
      explanation: 'টাইপ টেস্ট শুধু কম্পাইল সময়ে টাইপগুলোর সঠিকতা ও সম্পর্ক যাচাই করে। ভেতরের গাণিতিক হিসাব বা রানটাইম লজিক ঠিক আছে কি না তা জানার জন্য রানটাইম টেস্ট অবশ্যই দরকার।',
    },
    references: [
      { label: 'Vitest: Testing Types', url: 'https://vitest.dev/guide/testing-types.html' },
      { label: 'Vitest: Getting Started', url: 'https://vitest.dev/guide/' },
      { label: 'Vitest: Expect API', url: 'https://vitest.dev/api/expect.html' },
      { label: 'TypeScript: @ts-expect-error', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#ts-expect-error-comments' },
    ],
  },
  {
    id: 'migration-debugging',
    title: 'Migration ও Type Error Debugging',
    subtitle: 'চলমান JavaScript প্রজেক্টকে ধাপে ধাপে TypeScript-এ আনা এবং জটিল এরর সমাধানের উপায়',
    part: 7,
    duration: 29,
    level: 'অ্যাডভান্সড',
    objectives: [
      'চলমান JavaScript প্রজেক্ট ভেঙে না ফেলে ছোট ছোট ধাপে TypeScript-এ মাইগ্রেট করতে পারবেন।',
      'কম্পাইলারের লম্বা ডায়াগনস্টিক মেসেজ পড়ে আসল সমস্যাটি কোথায় তা খুঁজে বের করতে পারবেন।',
      'Optional property এবং অ্যারের অনুপস্থিত মান (`undefined`) নিরাপদে সামলাতে পারবেন।',
    ],
    sections: [
      {
        id: 'migration-incremental-checking',
        title: 'একদিনে সব ফাইল রিনেম করার চেষ্টা করবেন না',
        blocks: [
          {
            kind: 'paragraph',
            text: 'পুরোনো একটি JavaScript প্রজেক্টকে TypeScript-এ আনার সময় সবচেয়ে বড় ভুল হলো এক ধাক্কায় শত শত `.js` ফাইলকে `.ts` বানিয়ে ফেলা। এতে হাজারখানেক কম্পাইলার এরর একসাথে ভেসে ওঠে এবং টিমের সবাই হতাশ হয়ে পড়ে। বুদ্ধিমানের কাজ হলো চলমান অ্যাপের কাজ অক্ষত রেখে ছোট ও নিরাপদ ধাপে এগোনো।',
          },
          {
            kind: 'paragraph',
            text: 'শুরুতে আপনার বর্তমান টেস্ট এবং বিল্ড ঠিকঠাক চলছে কি না তা নিশ্চিত করে নিন। এরপর `tsconfig.json`-এ `allowJs: true` এবং `checkJs: true` চালু করুন। এতে একটিও ফাইল রিনেম না করেই আপনি দেখতে পাবেন কোথায় কোথায় সম্ভাব্য সমস্যা আছে। এরপর যেসব ছোট ইউটিলিটি বা মডেল ফাইলের ওপর অন্য ফাইলের নির্ভরতা কম, সেগুলোকে একে একে `.ts`-এ রূপান্তর করুন। মনে রাখবেন, একই কমিটে ফাইলের টাইপ পরিবর্তন এবং ব্যবসার জটিল লজিক পরিবর্তন একসাথে করবেন না—তাতে কোনো বাগ তৈরি হলে কারণ খুঁজে পাওয়া কঠিন হয়ে যায়।',
          },
          {
            kind: 'code',
            filename: 'tsconfig.migration.json',
            language: 'json',
            caption: 'ধাপে ধাপে JavaScript প্রজেক্ট যাচাই ও মাইগ্রেট করার জন্য একটি সহায়ক কনফিগারেশন।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "allowJs": true,
    "checkJs": true,
    "noEmit": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "types": ["node"]
  },
  "include": ["src/**/*"]
}`,
          },
          {
            kind: 'list',
            items: [
              'সবার আগে ডেটা মডেল, ছোট পার্সার এবং পিওর ইউটিলিটি ফাংশনগুলো মাইগ্রেট করুন; এরপর ধীরে ধীরে UI ও কন্ট্রোলারের দিকে যান।',
              'পুরোনো ডেটাবেস বা বাইরের সিস্টেম থেকে আসা অগোছালো ডেটার জন্য সীমান্তে (boundary) ছোট অ্যাডাপ্টার ফাংশন রাখুন।',
              'প্রতিটি ছোট পরিবর্তনের পর টেস্ট এবং টাইপচেক চালান যাতে কোনো কিছু ভেঙে গেলে সাথে সাথে ধরা পড়ে।',
            ],
          },
        ],
      },
      {
        id: 'migration-boundary-adapter',
        title: 'পুরোনো ডেটার জন্য একটি পরিষ্কার Adapter তৈরি করুন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'পুরোনো প্রজেক্টে প্রায়ই দেখা যায়, আগের সেভ করা ডেটায় ইউজারের `id` কখনো সংখ্যা (`12`), আবার কখনো স্ট্রিং (`"old-13"`), এবং `name` হয়তো `null` বা খালি রয়ে গেছে। আপনি যদি এই অগোছালো ধরনটি পুরো নতুন কোডবেসে ছড়িয়ে দেন, তবে প্রতিটি কম্পোনেন্টেই বারবার `if/else` লিখতে হবে।',
          },
          {
            kind: 'paragraph',
            text: 'এর চেয়ে অনেক ভালো উপায় হলো প্রবেশপথেই একটি ছোট রূপান্তরকারী বা **Adapter** ফাংশন (`migrateUser`) লেখা। এই ফাংশনটি পুরোনো `LegacyUser` নিয়ে সেটিকে যাচাই ও পরিষ্কার করে আমাদের নতুন ও গোছালো `User` টাইপে রূপান্তর করে দেবে। ফলে অ্যাপের বাকি সব জায়গায় আপনি নিশ্চিন্তে পরিষ্কার `User` টাইপ ব্যবহার করতে পারবেন।',
          },
          {
            kind: 'code',
            filename: 'src/migrate-user.ts',
            language: 'typescript',
            caption: 'পুরোনো অগোছালো ইউজার ডেটাকে নতুন ও পরিষ্কার User টাইপে রূপান্তর করার অ্যাডাপ্টার।',
            code: `export type LegacyUser = {
  id: string | number;
  name?: string | null;
};

export type User = { id: string; name: string };

export function migrateUser(legacy: LegacyUser): User {
  // পুরোনো id সংখ্যা হলে সেটি নিরাপদ পূর্ণসংখ্যা কি না তা দেখে নিচ্ছি
  if (typeof legacy.id === 'number' && !Number.isSafeInteger(legacy.id)) {
    throw new TypeError('পুরোনো numeric id বৈধ নয়');
  }

  const id = String(legacy.id).trim();
  if (!id) throw new TypeError('id খালি হতে পারে না');

  const name = legacy.name?.trim();
  // নাম না থাকলে পণ্যের নিয়ম অনুযায়ী "নামহীন" বসানো হচ্ছে
  return { id, name: name ? name : 'নামহীন' };
}

export function migrateUsers(users: readonly LegacyUser[]): User[] {
  return users.map(migrateUser);
}

console.log(migrateUsers([
  { id: 12, name: '  রিমা  ' },
  { id: 'old-13', name: null },
]));`,
          },
        ],
      },
      {
        id: 'debugging-diagnostic-chain',
        title: 'Type Error মেসেজের আসল কারণ পড়ার কৌশল',
        blocks: [
          {
            kind: 'paragraph',
            text: 'TypeScript যখন বড় কোনো object বা union-এর এরর দেয়, তখন অনেকগুলো লাইন দেখে ঘাবড়ে যাওয়া স্বাভাবিক। মনে রাখবেন, কোডের যে লাইনে লাল দাগ দেখাচ্ছে, আসল ভুলটি সবসময় সেই লাইনেই নাও থাকতে পারে। ডায়াগনস্টিক মেসেজের **প্রথম লাইনটি** আপনাকে জানায় কোন সার্বিক টাইপটি কোন টাইপের সাথে মেলেনি (যেমন `Type A is not assignable to type B`), আর **সবচেয়ে নিচের দিকের লাইনগুলো** বলে দেয় ঠিক কোন প্রপার্টির ভেতরে আসল অমিলটি হয়েছে।',
          },
          {
            kind: 'paragraph',
            text: 'তাই বড় এরর দেখলে প্রথমে নিচের সুনির্দিষ্ট প্রপার্টির বার্তাটি পড়ুন। এডিটরে ভেরিয়েবলের ওপর মাউস রেখে (hover করে) দেখুন TypeScript কী টাইপ অনুমান করেছে। আর কখনো যদি কোনো মডিউল খুঁজে না পাওয়ার এরর পান, তবে `tsc --showConfig` দিয়ে আপনার কার্যকর কনফিগারেশন এবং `tsc --traceResolution` দিয়ে কম্পাইলার কোথায় ফাইল খুঁজছে তা খুব সহজেই দেখে নিতে পারেন।',
          },
          {
            kind: 'callout',
            title: 'এরর ধামাচাপা দেওয়া সমাধান নয়',
            text: 'লাল দাগ সরানোর জন্য হুট করে `as any`, `!` (non-null assertion) বা `strict: false` করে দেবেন না। এতে শুধু কম্পাইলারের মুখ বন্ধ হয়, কিন্তু রানটাইমে অ্যাপ ক্র্যাশ করার ঝুঁকি পুরোপুরি থেকেই যায়।',
          },
        ],
      },
      {
        id: 'debugging-optional-and-indexed-values',
        title: 'Optional Property এবং খালি তালিকার বাস্তবতা মেনে কোড লিখুন',
        blocks: [
          {
            kind: 'paragraph',
            text: '`exactOptionalPropertyTypes` চালু থাকলে `email?: string` লেখার মানে হলো: প্রপার্টিটি হয় পুরোপুরি অনুপস্থিত থাকবে, আর নয়তো উপস্থিত থাকলে তার মান অবশ্যই একটি `string` হবে। সেক্ষেত্রে `{ displayName: "রিমা", email: undefined }` লিখলে কম্পাইলার আপনাকে সতর্ক করবে। তাই ইমেইল না থাকলে প্রপার্টিটি অবজেক্টে যোগই করবেন না।',
          },
          {
            kind: 'paragraph',
            text: 'আবার `noUncheckedIndexedAccess` চালু থাকলে যেকোনো অ্যারের প্রথম উপাদান `profiles[0]`-এর টাইপ হবে `Profile | undefined`। কেন? কারণ অ্যারেটি তো খালিও (`[]`) হতে পারে! কম্পাইলার আপনাকে বাধ্য করছে সেই বাস্তব পরিস্থিতিটি সামলাতে, যাতে খালি তালিকায় `.email` পড়তে গিয়ে আপনার অ্যাপ হঠাৎ ক্র্যাশ না করে।',
          },
          {
            kind: 'code',
            filename: 'src/profile.ts',
            language: 'typescript',
            caption: 'exactOptionalPropertyTypes এবং noUncheckedIndexedAccess মেনে নিরাপদ কোড লেখা।',
            code: `export type Profile = {
  displayName: string;
  email?: string;
};

export function createProfile(
  displayName: string,
  email: string | undefined,
): Profile {
  const cleanName = displayName.trim();
  if (!cleanName) throw new TypeError('ব্যবহারকারীর নাম প্রয়োজন');

  // email না থাকলে প্রপার্টিটি অবজেক্টে যোগই করা হচ্ছে না
  return email === undefined
    ? { displayName: cleanName }
    : { displayName: cleanName, email };
}

export function firstEmail(profiles: readonly Profile[]): string {
  // তালিকা খালি হলে বা প্রথম প্রোফাইলে ইমেইল না থাকলে নিরাপদ বার্তা দেবে
  return profiles[0]?.email ?? 'ইমেইল পাওয়া যায়নি';
}

console.log(firstEmail([]));
console.log(createProfile('রিমা', undefined));`,
          },
        ],
      },
    ],
    takeaways: [
      'মাইগ্রেশন সবসময় ছোট ও পরীক্ষাযোগ্য ধাপে করুন এবং পুরোনো ডেটা পরিষ্কার করার জন্য সীমান্তে ছোট অ্যাডাপ্টার রাখুন।',
      'কম্পাইলার এরর ডিবাগ করার সময় মেসেজের একদম ভেতরের প্রপার্টি-ভিত্তিক কারণটি পড়ুন; `any` বা `!` দিয়ে সমস্যা লুকাবেন না।',
      'Optional property এবং অ্যারের ইনডেক্স অ্যাক্সেসে `undefined` আসার বাস্তব সম্ভাবনা মাথায় রেখে কোড লিখুন।',
    ],
    exercise: {
      title: '`find`-এর অনুপস্থিত ফলাফল নিরাপদে সামলান',
      description: '`users.find(...)` সবসময় কাঙ্ক্ষিত ইউজার নাও পেতে পারে, তাই এর রিটার্ন টাইপ `User | undefined`। কোনো `!` বা টাইপ কাস্টিং (`as`) ব্যবহার না করে `greeting` ফাংশনটি সম্পন্ন করুন, যা ইউজার পাওয়া গেলে `"স্বাগতম, <নাম>"` এবং পাওয়া না গেলে `"ব্যবহারকারী পাওয়া যায়নি"` রিটার্ন করবে।',
      language: 'typescript',
      solutionFilename: 'src/greeting.ts',
      starterCode: `type User = { id: string; name: string };

export function greeting(users: readonly User[], id: string): string {
  const user = users.find((candidate) => candidate.id === id);
  // এখানে user পাওয়া না গেলে এবং পাওয়া গেলে কী হবে তা লিখুন
}`,
      solution: `type User = { id: string; name: string };

export function greeting(users: readonly User[], id: string): string {
  const user = users.find((candidate) => candidate.id === id);
  if (user === undefined) return 'ব্যবহারকারী পাওয়া যায়নি';
  return 'স্বাগতম, ' + user.name;
}

const users: readonly User[] = [{ id: 'u1', name: 'রিমা' }];
if (greeting(users, 'u1') !== 'স্বাগতম, রিমা') {
  throw new Error('উপস্থিত user-এর test ব্যর্থ');
}
if (greeting(users, 'missing') !== 'ব্যবহারকারী পাওয়া যায়নি') {
  throw new Error('অনুপস্থিত user-এর test ব্যর্থ');
}`,
      explanation: '`if (user === undefined)` দিয়ে অনুপস্থিতির কেসটি শুরুতেই আলাদা করে ফেলায় পরের লাইনে TypeScript নিশ্চিতভাবে জানে যে `user` একটি বৈধ `User` অবজেক্ট। ফলে কোনো জোরাজুরি ছাড়াই নিরাপদে `user.name` পড়া গেছে।',
    },
    quiz: {
      question: '`users.find(...)` ব্যবহারের পর ইউজার না থাকার সম্ভাব্য এররটি সত্যিকার অর্থে সমাধান করার সঠিক উপায় কোনটি?',
      options: [
        '`find`-এর ফলাফলের শেষে `!` চিহ্ন বসিয়ে দেওয়া',
        '`tsconfig.json`-এ `strictNullChecks` বন্ধ করে দেওয়া',
        'ফলাফলটি `undefined` কি না তা পরীক্ষা করে তার জন্য স্পষ্ট আচরণ নির্ধারণ করা',
        '`users` তালিকাটির টাইপ `any` করে দেওয়া',
      ],
      answer: 2,
      explanation: 'ইউজার খুঁজে না পাওয়া একটি স্বাভাবিক রানটাইম ঘটনা। সেটি `if` দিয়ে পরীক্ষা করে সামলালেই কেবল টাইপ এবং রানটাইম—উভয় দিক থেকেই কোড নিরাপদ হয়।',
    },
    references: [
      { label: 'TypeScript: Migrating from JavaScript', url: 'https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html' },
      { label: 'TypeScript: Narrowing', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html' },
      { label: 'TypeScript: exactOptionalPropertyTypes', url: 'https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html' },
      { label: 'TypeScript: traceResolution', url: 'https://www.typescriptlang.org/tsconfig/traceResolution.html' },
    ],
  },
  {
    id: 'performance-security',
    title: 'Performance ও Security',
    subtitle: 'মাপজোখ করে পারফরম্যান্স উন্নয়ন, অজানা ইনপুট যাচাই এবং নিরাপত্তার সীমানা',
    part: 7,
    duration: 27,
    level: 'অ্যাডভান্সড',
    objectives: [
      'Type safety, রানটাইম পারফরম্যান্স এবং অ্যাপের নিরাপত্তার মধ্যকার পার্থক্য পরিষ্কারভাবে ব্যাখ্যা করতে পারবেন।',
      'ডেটা খোঁজার অ্যালগরিদম বদলানোর আগে ও পরে কাজের সময় মেপে তুলনা করতে পারবেন।',
      'বাইরের অজানা (`unknown`) ইনপুট যাচাই করে শুধু অনুমোদিত ফিল্ড গ্রহণ করতে এবং প্রোডাকশনের ঝুঁকি চিনতে পারবেন।',
    ],
    sections: [
      {
        id: 'performance-measure-before-changing',
        title: 'অনুমান নয়, পরিবর্তন করার আগে মাপুন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একটি কথা শুরুতেই মনে রাখা ভালো: TypeScript-এর `type`, `interface` বা জটিল `generic`গুলো কম্পাইল হওয়ার পর JavaScript ফাইলে সম্পূর্ণ মুছে যায় (erased)। তাই খুব চমৎকার টাইপ লিখলেই আপনার কোড রানটাইমে দ্রুত চলতে শুরু করবে না। কোড দ্রুত বা ধীর হওয়া নির্ভর করে আপনার রানটাইম অ্যালগরিদম, ডেটা স্ট্রাকচার, নেটওয়ার্ক কল এবং মেমোরি ব্যবহারের ওপর।',
          },
          {
            kind: 'paragraph',
            text: 'তাই কোনো কোড "ধীর চলছে" মনে হলেই আন্দাজে অপ্টিমাইজ করতে নামবেন না। প্রথমে প্রোফাইলার বা টাইমার দিয়ে মেপে দেখুন ঠিক কোন জায়গায় সময় বেশি লাগছে। একই ইনপুট দিয়ে পরিবর্তনের আগের ও পরের সময় এবং ফলাফল তুলনা করুন। তাছাড়া মনে রাখবেন, অ্যাপের রানটাইম স্পিড আর কম্পাইলারের `tsc` টাইপচেক করার সময়—দুটি আলাদা জিনিস। অতিরিক্ত জটিল রিকার্সিভ টাইপ লিখলে বরং এডিটর ও কম্পাইলার ধীর হয়ে যেতে পারে।',
          },
          {
            kind: 'list',
            items: [
              'কোনো অংশ অপ্টিমাইজ করার আগে ইনপুটের আকার এবং বর্তমান সময় লিখে রাখুন; শুধু অনুমানের ওপর নির্ভর করবেন না।',
              'অপ্রয়োজনীয় নেটওয়ার্ক রিকোয়েস্ট, বারবার একই JSON পার্স করা বা বিশাল লুপের ভেতর সিনক্রোনাস কাজ আগে খুঁজে বের করুন।',
              'React অ্যাপে সত্যিকারের ধীরগতি ধরা পড়লে তবেই মাপজোখ করে `useMemo` বা `useCallback` ব্যবহার করুন।',
            ],
          },
        ],
      },
      {
        id: 'performance-indexed-lookups',
        title: 'একই তালিকায় বারবার খুঁজতে হলে Map দিয়ে ইনডেক্স করুন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ধরুন আপনার কাছে ২,০০০টি নোটের একটি অ্যারে আছে এবং আপনাকে ৩,০০০টি আলাদা `id` দিয়ে নোটগুলো খুঁজে বের করতে হবে। আপনি যদি প্রতিবার `notes.find(...)` চালান, তবে কম্পিউটারকে বারবার শুরু থেকে শেষ পর্যন্ত তালিকাটি স্ক্যান করতে হবে (প্রায় $m \\times n$ বার তুলনা)।',
          },
          {
            kind: 'paragraph',
            text: 'কিন্তু আপনি যদি শুরুতে একবার লুপ চালিয়ে একটি `Map<string, Note>` তৈরি করে নেন, তবে পরের প্রতিটি খোঁজ প্রায় সাথে সাথেই সম্পন্ন হবে! নিচের কোডে আমরা দুটি পদ্ধতিরই সময় মেপেছি—এবং ন্যায্য তুলনার জন্য `Map` তৈরি করার সময়টুকুও দ্বিতীয় হিসাবের ভেতরে রেখেছি। আরেকটি গুরুত্বপূর্ণ দিক দেখুন: ইনডেক্স তৈরির সময় ডুপ্লিকেট `id` পেলে আমরা চুপচাপ আগের নোটটি মুছে না ফেলে এরর দিয়েছি, কারণ ভুল ডেটা দ্রুত ফেরত দেওয়া কোনো ভালো অপ্টিমাইজেশন নয়।',
          },
          {
            kind: 'code',
            filename: 'src/lookup-benchmark.ts',
            language: 'typescript',
            caption: 'বারবার Array.find চালানোর বদলে Map দিয়ে ইনডেক্স করে খোঁজার তুলনামূলক পরীক্ষা।',
            code: `export type Note = { id: string; title: string };

export function createNoteIndex(notes: readonly Note[]): ReadonlyMap<string, Note> {
  const index = new Map<string, Note>();
  for (const note of notes) {
    if (index.has(note.id)) throw new Error('Duplicate id পাওয়া গেছে: ' + note.id);
    index.set(note.id, note);
  }
  return index;
}

const notes: Note[] = Array.from({ length: 2000 }, (_, index) => ({
  id: 'n' + index,
  title: 'নোট ' + index,
}));
const ids = Array.from({ length: 3000 }, (_, index) => 'n' + (index % 2000));

// ১. বারবার Array.find চালিয়ে খোঁজা
const linearStart = performance.now();
let linearMatches = 0;
for (const id of ids) {
  if (notes.find((note) => note.id === id)) linearMatches += 1;
}
const linearTime = performance.now() - linearStart;

// ২. একবার Map তৈরি করে তারপর খোঁজা
const indexedStart = performance.now();
const index = createNoteIndex(notes);
let indexedMatches = 0;
for (const id of ids) {
  if (index.has(id)) indexedMatches += 1;
}
const indexedTime = performance.now() - indexedStart;

if (linearMatches !== indexedMatches) throw new Error('দুই পদ্ধতির ফলাফল এক নয়');
console.log({ linearTime, indexedTime, matches: indexedMatches });`,
          },
        ],
      },
      {
        id: 'security-validate-and-project-input',
        title: 'অজানা ইনপুট যাচাই করুন এবং শুধু অনুমোদিত ফিল্ড বেছে নিন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ব্যবহারকারীর ফর্ম, URL বা HTTP রিকোয়েস্টের বডি কখনোই আপনার TypeScript টাইপ দেখে আসবে না। কেউ যদি রিকোয়েস্টে `{"title": "বই পড়া", "admin": true}` পাঠায় আর আপনি শুধু `body as CreateNote` লিখে সেটি সরাসরি ডেটাবেসে সেভ করে দেন (mass assignment), তবে সেই অতিরিক্ত `"admin": true` প্রপার্টিটিও কিন্তু ভেতরে চলে যাবে!',
          },
          {
            kind: 'paragraph',
            text: 'তাই নিরাপত্তার প্রথম নিয়ম হলো: বাইরের ডেটাকে `unknown` হিসেবে গ্রহণ করুন, তার প্রতিটি প্রয়োজনীয় ফিল্ডের টাইপ ও দৈর্ঘ্য রানটাইমে পরীক্ষা করুন, এবং সবশেষে **শুধুমাত্র অনুমোদিত ফিল্ডগুলো দিয়ে নতুন একটি অবজেক্ট তৈরি করে** রিটার্ন করুন। নিচের উদাহরণে ইনপুটে `"admin": true` থাকা সত্ত্বেও আমাদের পার্সার শুধু যাচাইকৃত `title`-টুকুই রেখে বাকি সব বাড়তি প্রপার্টি বাদ দিয়ে দিয়েছে।',
          },
          {
            kind: 'code',
            filename: 'src/note-input.ts',
            language: 'typescript',
            caption: 'অজানা JSON থেকে যাচাইকৃত ও শুধুমাত্র অনুমোদিত ফিল্ড নিয়ে নিরাপদ অবজেক্ট তৈরি।',
            code: `export type CreateNote = { title: string };

export function parseCreateNote(value: unknown): CreateNote {
  if (
    typeof value !== 'object' || value === null || Array.isArray(value) ||
    !('title' in value) || typeof value.title !== 'string'
  ) {
    throw new TypeError('title অবশ্যই একটি string হতে হবে');
  }

  const title = value.title.trim();
  if (title.length < 1 || title.length > 120) {
    throw new RangeError('title-এর দৈর্ঘ্য 1 থেকে 120 অক্ষরের মধ্যে হতে হবে');
  }

  // শুধু অনুমোদিত title ফিল্ডটিই নতুন অবজেক্টে নেওয়া হয়েছে
  return { title };
}

const input: unknown = JSON.parse('{"title":"  বই পড়া  ","admin":true}');
console.log(parseCreateNote(input)); // আউটপুট: { title: 'বই পড়া' }`,
          },
          {
            kind: 'callout',
            title: 'Type কখনোই Authentication বা Authorization নয়',
            text: 'TypeScript-এর টাইপ রানটাইমে মুছে যায়। তাই কেউ রিকোয়েস্টে `role: "admin"` পাঠালেই সে অ্যাডমিন হয়ে যায় না। ব্যবহারকারী আসলেই কে (authentication) এবং নির্দিষ্ট ডেটা পরিবর্তনের অনুমতি তার আছে কি না (authorization), তা অবশ্যই সার্ভারে যাচাই করতে হবে।',
          },
        ],
      },
      {
        id: 'security-production-threats',
        title: 'প্রোডাকশন অ্যাপের অন্যান্য নিরাপত্তা সীমানা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ইনপুট ভ্যালিডেশন নিরাপত্তার একটি বড় ধাপ হলেও এটিই একমাত্র কাজ নয়। মনে রাখবেন, TypeScript-এর `readonly` শুধু কম্পাইল সময়ে ভুলবশত পরিবর্তন আটকায়, এটি কোনো গোপন তথ্য লুকিয়ে রাখে না। ফ্রন্টএন্ড বা ক্লায়েন্ট বান্ডেলে রাখা যেকোনো API key ব্যবহারকারী ব্রাউজারের DevTools খুললেই দেখতে পাবে।',
          },
          {
            kind: 'paragraph',
            text: 'একইভাবে, ডেটাবেস কোয়েরিতে সবসময় parameterized query ব্যবহার করুন, এরর রেসপন্সে কখনোই সার্ভারের অভ্যন্তরীণ stack trace বা গোপন কনফিগারেশন পাঠাবেন না, এবং রিকোয়েস্ট বডির সাইজ ও রেট লিমিট বেঁধে দিন। আর মনে রাখবেন, ব্রাউজারের CORS নিয়মটি শুধু অন্য ওয়েবসাইটের স্ক্রিপ্টকে রেসপন্স পড়তে বাধা দেয়—এটি ইউজার অথেনটিকেশনের বিকল্প নয়।',
          },
        ],
      },
    ],
    takeaways: [
      'সুন্দর টাইপ লিখলেই কোড দ্রুত চলে না; পারফরম্যান্স বাড়াতে হলে আগে সময় মেপে সঠিক ডেটা স্ট্রাকচার ও অ্যালগরিদম বেছে নিন।',
      'বাইরের যেকোনো ইনপুটকে `unknown` ধরে যাচাই করুন এবং পুরো অবজেক্ট কপি না করে শুধু অনুমোদিত ফিল্ডগুলো আলাদা করে নিন।',
      'TypeScript-এর টাইপ, `readonly` বা CORS কখনোই সার্ভার-সাইড লগইন, অনুমতি যাচাই বা প্রোডাকশন সিকিউরিটির বিকল্প নয়।',
    ],
    exercise: {
      title: 'URL Query থেকে `limit` প্যারামিটারটি নিরাপদে পার্স করুন',
      description: 'একটি API-তে তালিকা দেখানোর জন্য `parseLimit(raw: string | null)` ফাংশন লিখুন। মানটি `null` হলে ডিফল্ট `20` রিটার্ন করবে। অন্যথায় সেটি শুধুমাত্র `1` থেকে `100`-এর মধ্যকার পূর্ণসংখ্যা গ্রহণ করবে। খালি স্ট্রিং (`""`), বৈজ্ঞানিক নোটেশন (`"1e2"`), ভগ্নাংশ (`"2.5"`) বা `100`-এর বেশি মান আসলে এরর ছুড়ে দেবে।',
      language: 'typescript',
      solutionFilename: 'src/parse-limit.ts',
      starterCode: `export function parseLimit(raw: string | null): number {
  if (raw === null) return 20;
  // এখানে যাচাই করুন raw শুধুই 0-9 অঙ্ক দিয়ে লেখা এবং 1 থেকে 100-এর মধ্যে কি না
}`,
      solution: `export function parseLimit(raw: string | null): number {
  if (raw === null) return 20;
  if (!/^[0-9]+$/.test(raw)) throw new TypeError('limit পূর্ণসংখ্যা হতে হবে');
  const limit = Number(raw);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
    throw new RangeError('limit 1 থেকে 100 হতে হবে');
  }
  return limit;
}

if (parseLimit(null) !== 20 || parseLimit('25') !== 25) {
  throw new Error('বৈধ limit test ব্যর্থ');
}
for (const raw of ['', '1e2', '2.5', '101']) {
  let rejected = false;
  try {
    parseLimit(raw);
  } catch {
    rejected = true;
  }
  if (!rejected) throw new Error('ভুল limit গ্রহণ করেছে: ' + raw);
}`,
      explanation: '`/^[0-9]+$/` রেগুলার এক্সপ্রেশনটি শুরুতেই খালি স্ট্রিং, `"1e2"` বা `"2.5"` আটকে দেয়। এরপর সংখ্যাটি `1` থেকে `100`-এর ভেতরে আছে কি না তা নিশ্চিত করায় কেউ বিশাল সংখ্যা পাঠিয়ে সার্ভারকে অতিরিক্ত কাজের চাপে ফেলতে পারবে না।',
    },
    quiz: {
      question: 'HTTP রিকোয়েস্টের বডিকে `body as CreateNote` লিখে টাইপ কাস্ট করলে কী ধরনের নিরাপত্তা পাওয়া যায়?',
      options: [
        'সকল ফিল্ডের টাইপ ও দৈর্ঘ্য রানটাইমে স্বয়ংক্রিয়ভাবে পরীক্ষা হয়ে যায়',
        'ব্যবহারকারীর পরিচয় (authentication) নিশ্চিত হয়ে যায়',
        'ডেটাবেস ইনজেকশন আক্রমণ বন্ধ হয়ে যায়',
        'রানটাইমে আসলে কোনো যাচাই-ই হয় না; শুধু কম্পাইলারকে জোর করে একটি দাবি মানানো হয়',
      ],
      answer: 3,
      explanation: '`as CreateNote` কম্পাইল হওয়ার পর পুরোপুরি মুছে যায়। তাই রানটাইমে নিরাপদ থাকতে হলে সত্যিকারের ভ্যালিডেশন কোড লিখে প্রতিটি ফিল্ড পরীক্ষা করতে হবে।',
    },
    references: [
      { label: 'MDN: Map', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map' },
      { label: 'MDN: performance.now()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now' },
      { label: 'Node.js: Security Best Practices', url: 'https://nodejs.org/en/learn/getting-started/security-best-practices' },
      { label: 'TypeScript: Erased Types', url: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html#erased-types' },
    ],
  },
  {
    id: 'project-task-manager',
    title: 'প্রজেক্ট: Typed Task Manager',
    subtitle: 'Pure reducer, Discriminated Action Union, ফিল্টারিং এবং অ্যাক্সেসিবল React DOM UI',
    part: 8,
    duration: 55,
    level: 'অ্যাডভান্সড',
    objectives: [
      'টাস্কের স্টেট এবং অ্যাকশন ইউনিয়ন দিয়ে একটি ছোট অ্যাপ্লিকেশন ডোমেইন সুন্দরভাবে মডেল করতে পারবেন।',
      'Immutable reducer-কে ফর্ম, চেকবক্স, ডিলিট ও ফিল্টার UI-এর সাথে নির্ভুলভাবে যুক্ত করতে পারবেন।',
      'UI ছাড়াই আলাদাভাবে Reducer-এর ইউনিট টেস্ট লিখে মূল লজিকের নির্ভরযোগ্যতা যাচাই করতে পারবেন।',
    ],
    sections: [
      {
        id: 'task-project-setup',
        title: 'ধাপ ১: প্রজেক্টের পরিকল্পনা ও ফাইল কাঠামো',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এতক্ষণ আমরা আলাদা আলাদা অধ্যায়ে যে নিয়মগুলো শিখেছি, এবার সেগুলো মিলিয়ে একটি পূর্ণাঙ্গ **Task Manager** ওয়েব অ্যাপ তৈরি করব। এখানে নতুন কাজ যোগ করা, কাজ সম্পন্ন হিসেবে টিক দেওয়া, কাজ মুছে ফেলা এবং কাজের অবস্থা অনুযায়ী (`all`, `active`, `done`) ফিল্টার করে দেখার ব্যবস্থা থাকবে।',
          },
          {
            kind: 'paragraph',
            text: 'ডিজাইনের শুরুতেই একটি গুরুত্বপূর্ণ সিদ্ধান্ত নিই: আমরা স্টেটের ভেতরে শুধুমাত্র মূল টাস্কের তালিকা (`tasks`) এবং বর্তমান ফিল্টার (`filter`) রাখব। ফিল্টার করার পর যে তালিকাটি স্ক্রিনে দেখা যাবে (`visibleTasks`) কিংবা কয়টি কাজ বাকি আছে (`remaining`), সেগুলোর জন্য আলাদা `useState` নেব না—কারণ মূল `tasks` থেকেই সেগুলো প্রতিবার সাথে সাথে হিসাব করে নেওয়া যায়। একই তথ্য দুই জায়গায় রাখলে সেগুলোর মধ্যে তালমিল রাখার অহেতুক ঝামেলা তৈরি হয়।',
          },
          {
            kind: 'list',
            items: [
              'আপনার কম্পিউটারের আলাদা একটি ফোল্ডারে `npm create vite@latest typed-task-manager -- --template react-ts` চালিয়ে একটি React + TypeScript প্রজেক্ট তৈরি করুন।',
              'প্রজেক্ট ফোল্ডারে গিয়ে `npm install` এবং টেস্টের জন্য `npm install -D vitest` চালান।',
              'আমাদের মূল ফাইলগুলো হবে: `src/tasks.ts` (ডোমেইন ও রিডিউসার), `src/App.tsx` (ইউজার ইন্টারফেস), `src/main.tsx` (এন্ট্রি পয়েন্ট) এবং `src/tasks.test.ts` (টেস্ট)।',
              'প্রজেক্টটি ব্রাউজারে চালাতে `npm run dev` এবং প্রোডাকশন বিল্ড যাচাই করতে `npm run build` ব্যবহার করুন।',
            ],
          },
        ],
      },
      {
        id: 'task-project-domain-reducer',
        title: 'ধাপ ২: Pure Reducer-এ ব্যবসার মূল নিয়মগুলো সাজানো',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আমাদের অ্যাপের হৃদপিণ্ড হলো `src/tasks.ts` ফাইলের `taskReducer` ফাংশনটি। খেয়াল করুন, প্রতিটি কাজের জন্য কী তথ্য লাগবে তা আমরা `TaskAction` নামের একটি Discriminated Union দিয়ে বেঁধে দিয়েছি: কাজ যোগ করতে (`add`) লাগবে `id` ও `title`, টগল বা ডিলিট করতে লাগবে শুধু `id`, আর ফিল্টার বদলাতে লাগবে `filter`।',
          },
          {
            kind: 'paragraph',
            text: 'একটি খুব ভালো অভ্যাস হলো রিডিউসারকে **Pure Function** হিসেবে রাখা। অর্থাৎ রিডিউসারের ভেতরে আমরা কোনো র‍্যান্ডম আইডি তৈরি করছি না, নেটওয়ার্ক কল করছি না বা সরাসরি ব্রাউজার স্টোরেজে হাত দিচ্ছি না। একই স্টেট এবং একই অ্যাকশন দিলে এটি সবসময় হুবহু একই নতুন স্টেট ফিরিয়ে দেবে। ফলে রিডিউসারটিকে টেস্ট করা পানির মতো সহজ হয়ে যায়!',
          },
          {
            kind: 'code',
            filename: 'src/tasks.ts',
            language: 'typescript',
            caption: 'টাস্ক ডোমেইনের টাইপ, পিওর রিডিউসার এবং ফিল্টার সিলেক্টর ফাংশন।',
            code: `export type Task = {
  readonly id: string;
  readonly title: string;
  readonly done: boolean;
};
export type Filter = 'all' | 'active' | 'done';
export type TaskState = {
  readonly tasks: readonly Task[];
  readonly filter: Filter;
};
export type TaskAction =
  | { type: 'add'; id: string; title: string }
  | { type: 'toggle'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'filter'; filter: Filter };

export const initialState: TaskState = { tasks: [], filter: 'all' };

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'add': {
      const title = action.title.trim();
      // খালি শিরোনাম, অতিরিক্ত বড় টেক্সট বা ডুপ্লিকেট আইডি গ্রহণ করা হবে না
      if (
        !title || title.length > 120 || !action.id ||
        state.tasks.some((task) => task.id === action.id)
      ) return state;
      return {
        ...state,
        tasks: [...state.tasks, { id: action.id, title, done: false }],
      };
    }
    case 'toggle':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id ? { ...task, done: !task.done } : task,
        ),
      };
    case 'remove':
      return { ...state, tasks: state.tasks.filter((task) => task.id !== action.id) };
    case 'filter':
      return { ...state, filter: action.filter };
  }
  const unexpected: never = action;
  throw new Error('অজানা action: ' + JSON.stringify(unexpected));
}

export function visibleTasks(state: TaskState): readonly Task[] {
  if (state.filter === 'all') return state.tasks;
  return state.tasks.filter((task) =>
    state.filter === 'done' ? task.done : !task.done,
  );
}`,
          },
        ],
      },
      {
        id: 'task-project-form-and-list',
        title: 'ধাপ ৩: ফর্ম, ফিল্টার ও টাস্ক লিস্টের React কম্পোনেন্ট তৈরি',
        blocks: [
          {
            kind: 'paragraph',
            text: 'এবার `src/App.tsx`-এ আমরা `useReducer(taskReducer, initialState)` ব্যবহার করে আমাদের ডোমেইন লজিককে UI-এর সাথে যুক্ত করব। নতুন টাস্ক যোগ করার সময় ব্রাউজারের `crypto.randomUUID()` দিয়ে ইভেন্ট হ্যান্ডলারের ভেতরেই একটি অনন্য আইডি তৈরি করে অ্যাকশনের সাথে পাঠানো হচ্ছে।',
          },
          {
            kind: 'paragraph',
            text: 'ব্যবহারযোগ্যতা ও অ্যাক্সেসিবিলিটির (accessibility) দিকেও লক্ষ্য রাখুন: প্রতিটি ফিল্টার বাটনে `aria-pressed` আছে, এরর বার্তার জন্য `role="alert"` আছে এবং মুছে ফেলার বাটনে কোন কাজটি মোছা হচ্ছে তা স্পষ্ট করার জন্য `aria-label` দেওয়া হয়েছে। ছোট একটি কারিগরি বিষয় মনে রাখবেন: JavaScript-এর `string.length` ও HTML-এর `maxLength` আসলে UTF-16 code unit গোনে, তাই বাংলা যুক্তাক্ষরের ক্ষেত্রে দৃশ্যমান অক্ষরের চেয়ে সংখ্যাটি কিছুটা বেশি হতে পারে।',
          },
          {
            kind: 'code',
            filename: 'src/App.tsx',
            language: 'tsx',
            caption: 'টাইপড ইভেন্ট হ্যান্ডলার ও অ্যাক্সেসিবল কন্ট্রোলসহ সম্পূর্ণ Task Manager UI।',
            code: `import { useReducer, useState } from 'react';
import type { ChangeEvent, SyntheticEvent } from 'react';
import { initialState, taskReducer, visibleTasks } from './tasks';
import type { Filter } from './tasks';

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'সব' },
  { value: 'active', label: 'বাকি' },
  { value: 'done', label: 'সম্পন্ন' },
];

export default function App() {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const tasks = visibleTasks(state);
  const remaining = state.tasks.filter((task) => !task.done).length;

  function changeTitle(event: ChangeEvent<HTMLInputElement>) {
    setTitle(event.currentTarget.value);
  }

  function addTask(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle || cleanTitle.length > 120) {
      setError('খালি নয়, সর্বোচ্চ 120 code unit-এর কাজ লিখুন');
      return;
    }
    dispatch({ type: 'add', id: crypto.randomUUID(), title: cleanTitle });
    setTitle('');
    setError(null);
  }

  return (
    <main>
      <h1>আমার কাজ</h1>
      <form onSubmit={addTask}>
        <label htmlFor="task-title">নতুন কাজ</label>
        <input
          id="task-title"
          value={title}
          maxLength={120}
          onChange={changeTitle}
          aria-describedby={error ? 'task-error' : undefined}
        />
        <button type="submit">যোগ করুন</button>
        {error && <p id="task-error" role="alert">{error}</p>}
      </form>

      <fieldset>
        <legend>কোন কাজ দেখবেন?</legend>
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={state.filter === filter.value}
            onClick={() => dispatch({ type: 'filter', filter: filter.value })}
          >
            {filter.label}
          </button>
        ))}
      </fieldset>

      <p role="status">বাকি কাজ: {remaining}</p>
      {tasks.length === 0 && <p>এই filter-এ কোনো কাজ নেই।</p>}
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => dispatch({ type: 'toggle', id: task.id })}
              />
              {task.done ? <s>{task.title}</s> : task.title}
            </label>
            <button
              type="button"
              aria-label={'মুছুন: ' + task.title}
              onClick={() => dispatch({ type: 'remove', id: task.id })}
            >
              মুছুন
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}`,
          },
        ],
      },
      {
        id: 'task-project-integration-and-limits',
        title: 'ধাপ ৪: অ্যাপ মাউন্ট করা এবং প্রোডাকশনের পরবর্তী ধাপ',
        blocks: [
          {
            kind: 'paragraph',
            text: 'সবশেষে `src/main.tsx` ফাইলে আমরা DOM থেকে `#root` এলিমেন্টটি খুঁজে অ্যাপটি মাউন্ট করব। লক্ষ্য করুন, আমরা `document.getElementById("root")!` এভাবে অন্ধভাবে `!` চিহ্ন বসাইনি; বরং এলিমেন্টটি না পাওয়া গেলে স্পষ্ট এরর দিয়েছি। এখন ডেভ সার্ভার চালু করে কয়েকটি কাজ যোগ করুন, টিক দিন এবং ফিল্টার বদলে দেখুন সবকিছু কী চমৎকারভাবে কাজ করছে!',
          },
          {
            kind: 'code',
            filename: 'src/main.tsx',
            language: 'tsx',
            caption: 'নিরাপদ DOM এলিমেন্ট যাচাইসহ React অ্যাপ্লিকেশন মাউন্ট করা।',
            code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const element = document.getElementById('root');
if (element === null) throw new Error('index.html-এ root element নেই');

createRoot(element).render(
  <StrictMode>
    <App />
  </StrictMode>,
);`,
          },
          {
            kind: 'callout',
            title: 'এখান থেকে প্রোডাকশন অ্যাপে যেতে আর কী লাগবে?',
            text: 'বর্তমানে পেজ রিলোড দিলে কাজগুলো মুছে যাবে কারণ ডেটা মেমোরিতে আছে। আপনি যদি `localStorage` যোগ করেন, তবে সংরক্ষিত JSON পড়ার সময় অবশ্যই রানটাইম ভ্যালিডেশন করবেন। আর মাল্টি-ইউজার প্রোডাকশন অ্যাপ বানাতে হলে সার্ভার-সাইড ডেটাবেস ও ইউজার অথেনটিকেশন যুক্ত করতে হবে।',
          },
        ],
      },
    ],
    takeaways: [
      'Pure reducer এবং Discriminated Action Union ব্যবসার নিয়মগুলোকে UI কম্পোনেন্ট থেকে পরিষ্কারভাবে আলাদা রাখে।',
      'ফিল্টার করা তালিকা এবং বাকি কাজের সংখ্যা আলাদা স্টেটে না রেখে মূল স্টেট থেকে হিসাব (derive) করাই নিরাপদ।',
      'কম্পোনেন্ট রেন্ডার না করেও শুধু রিডিউসার ফাংশনটির ওপর পূর্ণাঙ্গ ইউনিট টেস্ট চালানো যায়।',
    ],
    exercise: {
      title: 'Task Reducer-এর জন্য স্বয়ংক্রিয় Regression Test লিখুন',
      description: '`src/tasks.test.ts` ফাইলে আমাদের `taskReducer` ও `visibleTasks` ফাংশনগুলোর জন্য টেস্ট লিখুন। কাজ যোগ করা, টগল করা, ফিল্টার করা ও মুছে ফেলার পাশাপাশি এটিও পরীক্ষা করুন যে পুরোনো স্টেট অপরিবর্তিত (immutable) থাকছে এবং খালি শিরোনাম বা ডুপ্লিকেট আইডি যোগ হচ্ছে না।',
      language: 'typescript',
      solutionFilename: 'src/tasks.test.ts',
      starterCode: `import { describe, expect, it } from 'vitest';
import { initialState, taskReducer, visibleTasks } from './tasks';

describe('task manager reducer', () => {
  it('যোগ, toggle, filter ও remove যুক্তভাবে কাজ করে', () => {
    // ১. একটি কাজ যোগ করুন এবং ট্রিম হওয়া নাম যাচাই করুন
    // ২. কাজটি toggle করে done অবস্থা ও ফিল্টার যাচাই করুন
    // ৩. কাজটি remove করে তালিকা খালি হওয়া যাচাই করুন
  });

  it('blank title ও duplicate id state বদলায় না', () => {
    // খালি শিরোনাম এবং একই id দুবার পাঠিয়ে পরীক্ষা করুন
  });
});`,
      solution: `import { describe, expect, it } from 'vitest';
import { initialState, taskReducer, visibleTasks } from './tasks';

describe('task manager reducer', () => {
  it('যোগ, toggle, filter ও remove যুক্তভাবে কাজ করে', () => {
    const added = taskReducer(initialState, {
      type: 'add', id: 't1', title: '  বই পড়া  ',
    });
    expect(added.tasks).toEqual([{ id: 't1', title: 'বই পড়া', done: false }]);
    expect(initialState.tasks).toEqual([]);

    const toggled = taskReducer(added, { type: 'toggle', id: 't1' });
    expect(toggled.tasks[0]?.done).toBe(true);
    expect(added.tasks[0]?.done).toBe(false);

    const active = taskReducer(toggled, { type: 'filter', filter: 'active' });
    expect(visibleTasks(active)).toEqual([]);
    const done = taskReducer(toggled, { type: 'filter', filter: 'done' });
    expect(visibleTasks(done)).toHaveLength(1);

    const removed = taskReducer(done, { type: 'remove', id: 't1' });
    expect(removed.tasks).toEqual([]);
  });

  it('blank title ও duplicate id state বদলায় না', () => {
    expect(taskReducer(initialState, {
      type: 'add', id: 'empty', title: '   ',
    })).toBe(initialState);
    const added = taskReducer(initialState, { type: 'add', id: 't1', title: 'কাজ' });
    expect(taskReducer(added, {
      type: 'add', id: 't1', title: 'অন্য কাজ',
    })).toBe(added);
  });
});`,
      explanation: 'রিডিউসারটি পিওর ফাংশন হওয়ায় কোনো ব্রাউজার বা DOM ছাড়াই আমরা নিমেষে পুরো অ্যাপের মূল আচরণ পরীক্ষা করে ফেলতে পারলাম।',
    },
    quiz: {
      question: '`taskReducer`-এর ভেতরে সরাসরি `crypto.randomUUID()` না ডেকে বাইরে থেকে `action.id` পাঠানোর মূল কারণ কী?',
      options: [
        'TypeScript রিডিউসারের ভেতরে স্ট্রিং আইডি সমর্থন করে না',
        'রিডিউসারকে Pure ও Deterministic রাখা, যাতে একই ইনপুটে সবসময় একই আউটপুট পাওয়া যায় এবং সহজে টেস্ট করা যায়',
        'React DOM-এ র‍্যান্ডম আইডি ব্যবহার করা নিষিদ্ধ',
        'সবগুলো কাজের আইডি সবসময় একই হওয়া দরকার',
      ],
      answer: 1,
      explanation: 'ইভেন্ট হ্যান্ডলারের ভেতরে নতুন আইডি তৈরি করে অ্যাকশনে পাঠালে রিডিউসারটি সম্পূর্ণ পিওর থাকে। এতে ইউনিট টেস্ট এবং React Strict Mode-এ এর আচরণ শতভাগ নির্ভরযোগ্য হয়।',
    },
    references: [
      { label: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
      { label: 'React: Build a React App from Scratch', url: 'https://react.dev/learn/build-a-react-app-from-scratch' },
      { label: 'React: Choosing the State Structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
      { label: 'MDN: Crypto.randomUUID()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID' },
    ],
  },
  {
    id: 'project-rest-api',
    title: 'প্রজেক্ট: Validated REST API',
    subtitle: 'node:http দিয়ে সম্পূর্ণ CRUD সার্ভার, বাউন্ডেড JSON পার্সিং, ভ্যালিডেশন ও ইন্টিগ্রেশন টেস্ট',
    part: 8,
    duration: 70,
    level: 'অ্যাডভান্সড',
    objectives: [
      'কোনো বাইরের ফ্রেমওয়ার্ক ছাড়াই `node:http` ও `NodeNext` বিল্ড দিয়ে একটি সম্পূর্ণ CRUD সার্ভার তৈরি করতে পারবেন।',
      'অজানা (`unknown`) JSON ইনপুট যাচাই করে সুনির্দিষ্ট HTTP স্ট্যাটাস কোড ও একরকম এরর ফরম্যাট ফেরত দিতে পারবেন।',
      'আসল লোকাল পোর্টে সার্ভার চালিয়ে `fetch` দিয়ে এন্ড-টু-এন্ড HTTP ইন্টিগ্রেশন টেস্ট লিখতে পারবেন।',
    ],
    sections: [
      {
        id: 'api-project-setup-and-contract',
        title: 'ধাপ ১: API-এর চুক্তি ও প্রজেক্ট কনফিগারেশন স্থির করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'আমাদের দ্বিতীয় প্রজেক্টে আমরা টাস্ক ম্যানেজারের জন্য একটি ব্যাকএন্ড **REST API** তৈরি করব। কোড লেখার আগেই চলুন এন্ডপয়েন্টগুলোর নিয়ম বা চুক্তি পরিষ্কার করে নিই: `GET /tasks` সব কাজের তালিকা দেবে, `POST /tasks` নতুন কাজ তৈরি করবে (`201 Created`), `GET /tasks/:id` একটি নির্দিষ্ট কাজ দেখাবে, `PUT /tasks/:id` কাজের তথ্য আপডেট করবে এবং `DELETE /tasks/:id` কাজটি মুছে ফেলবে (`204 No Content`)।',
          },
          {
            kind: 'paragraph',
            text: 'পাশাপাশি ভুলের ক্ষেত্রেও আমাদের সার্ভার সুনির্দিষ্ট HTTP স্ট্যাটাস দেবে: রিসোর্স না পেলে `404`, ভুল HTTP মেথড হলে `405`, ভাঙা JSON হলে `400`, বডি ৮ কিলোবাইটের বেশি হলে `413`, ভুল `Content-Type` হলে `415` এবং ফিল্ডের মান নিয়ম না মানলে `422 Unprocessable Entity`। চুক্তি আগে থেকে স্থির থাকলে ফ্রন্টএন্ড ডেভেলপার এবং স্বয়ংক্রিয় টেস্ট—উভয়েই জানে ঠিক কী প্রত্যাশা করতে হবে।',
          },
          {
            kind: 'list',
            items: [
              'আলাদা একটি `validated-api` ফোল্ডার খুলে নিচের `package.json` এবং `tsconfig.json` ফাইল দুটি রাখুন ও `npm install` চালান।',
              'ফাইল কাঠামো: `src/domain.ts` (টাইপ ও ভ্যালিডেটর), `src/server.ts` (HTTP রাউটিং ও স্টোরেজ), `src/main.ts` (সার্ভার চালু করা) এবং `src/server.test.ts` (ইন্টিগ্রেশন টেস্ট)।',
              'কম্পাইল ও চালু করতে `npm run build && npm start` এবং টেস্ট চালাতে `npm test` ব্যবহার করুন।',
            ],
          },
          {
            kind: 'code',
            filename: 'package.json',
            language: 'json',
            caption: 'NodeNext ESM বিল্ড এবং Node-এর বিল্ট-ইন টেস্ট রানার চালানোর স্ক্রিপ্ট।',
            code: `{
  "name": "validated-api",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "check": "tsc --noEmit -p tsconfig.json",
    "start": "node dist/main.js",
    "test": "npm run build && node --test dist/server.test.js"
  },
  "devDependencies": {
    "typescript": "^6.0.0",
    "@types/node": "^24.0.0"
  }
}`,
          },
          {
            kind: 'code',
            filename: 'tsconfig.json',
            language: 'json',
            caption: 'স্ট্রিক্ট NodeNext কম্পাইলার কনফিগারেশন।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "noEmitOnError": true,
    "types": ["node"],
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src/**/*.ts"]
}`,
          },
        ],
      },
      {
        id: 'api-project-runtime-domain',
        title: 'ধাপ ২: ডোমেইন মডেল, `ApiError` এবং রানটাইম ভ্যালিডেটর',
        blocks: [
          {
            kind: 'paragraph',
            text: '`src/domain.ts` ফাইলে আমরা আমাদের `Task` টাইপ এবং `ApiError` ক্লাস তৈরি করব। প্রত্যাশিত যেকোনো সমস্যার জন্য আমরা স্ট্যাটাস কোড এবং একটি মেশিন-রিডেবল কোডসহ (যেমন `"invalid_input"`) `ApiError` ছুড়ে দেব, যাতে সার্ভারের ক্যাচ ব্লক সব এন্ডপয়েন্টেই একই ফরম্যাটে এরর রেসপন্স পাঠাতে পারে।',
          },
          {
            kind: 'paragraph',
            text: '`parseTaskInput` ফাংশনটি লক্ষ্য করুন: `POST`-এর সময় ক্লায়েন্ট `done` না পাঠালে তা ডিফল্টভাবে `false` ধরা হয়, কিন্তু `PUT` (পূর্ণ আপডেট)-এর সময় `title` এবং `done` দুটোই থাকা বাধ্যতামূলক। আর ক্লায়েন্ট যদি বডিতে নিজের ইচ্ছেমতো `id` বা `"admin": true` পাঠায়ও, আমাদের ভ্যালিডেটর সেগুলো সম্পূর্ণ উপেক্ষা করে শুধু পরিষ্কার `{ title, done }` অবজেক্টই ফেরত দেয়।',
          },
          {
            kind: 'code',
            filename: 'src/domain.ts',
            language: 'typescript',
            caption: 'টাস্ক ডোমেইনের টাইপ, কাস্টম ApiError এবং ইনপুট ভ্যালিডেশন ফাংশন।',
            code: `export type Task = { id: string; title: string; done: boolean };
export type TaskInput = Pick<Task, 'title' | 'done'>;

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function parseTaskInput(value: unknown, requireDone = false): TaskInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ApiError(422, 'invalid_input', 'একটি JSON object প্রয়োজন');
  }
  if (!('title' in value) || typeof value.title !== 'string') {
    throw new ApiError(422, 'invalid_input', 'title একটি string হতে হবে');
  }
  const title = value.title.trim();
  if (title.length < 1 || title.length > 120) {
    throw new ApiError(422, 'invalid_input', 'title-এর দৈর্ঘ্য 1 থেকে 120 হতে হবে');
  }
  if (requireDone && !('done' in value)) {
    throw new ApiError(422, 'invalid_input', 'PUT-এ done প্রয়োজন');
  }
  const done = 'done' in value ? value.done : false;
  if (typeof done !== 'boolean') {
    throw new ApiError(422, 'invalid_input', 'done একটি boolean হতে হবে');
  }
  return { title, done };
}`,
          },
        ],
      },
      {
        id: 'api-project-http-storage-and-errors',
        title: 'ধাপ ৩: নিরাপদ স্ট্রিম রিডিং, রাউটিং ও এরর হ্যান্ডলিং',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Node.js-এ HTTP রিকোয়েস্টের বডি একসাথে আসে না, ছোট ছোট `Buffer` চাংক (chunk) আকারে স্ট্রিম হয়ে আসে। কেউ যেন বিশাল মেগাবাইটের ফাইল পাঠিয়ে সার্ভারের মেমোরি শেষ করে দিতে না পারে, সেজন্য `readJson` ফাংশনে আমরা প্রতি চাংকের বাইট গুনে ৮ কিলোবাইটের (`8192` bytes) বেশি হলেই সাথে সাথে `413 Payload Too Large` এরর দিচ্ছি।',
          },
          {
            kind: 'paragraph',
            text: 'এছাড়া `createTaskServer()` ফাংশনটি সরাসরি কোনো পোর্ট না খুলে একটি নতুন `Server` ইনস্ট্যান্স এবং নিজস্ব `Map` স্টোরেজ তৈরি করে দেয়। এর সুবিধা হলো, প্রতিটি টেস্ট নিজের আলাদা সার্ভার তৈরি করে সমান্তরালভাবে চলতে পারবে—এক টেস্টের ডেটা অন্য টেস্টের সাথে মিশবে না।',
          },
          {
            kind: 'code',
            filename: 'src/server.ts',
            language: 'typescript',
            caption: 'নিজস্ব Map স্টোরেজ ও নিরাপদ বডি রিডারসহ সম্পূর্ণ HTTP সার্ভার ফ্যাক্টরি।',
            code: `import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { randomUUID } from 'node:crypto';
import { ApiError, parseTaskInput } from './domain.js';
import type { Task } from './domain.js';

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function readJson(request: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let bytes = 0;
    let failed = false;

    function fail(error: ApiError) {
      if (failed) return;
      failed = true;
      chunks.length = 0;
      reject(error);
    }

    request.on('data', (chunk: Buffer) => {
      if (failed) return;
      bytes += chunk.length;
      if (bytes > 8192) {
        fail(new ApiError(413, 'payload_too_large', 'Body আট কিলোবাইটের বেশি'));
        return;
      }
      chunks.push(chunk);
    });

    request.once('end', () => {
      if (failed) return;
      try {
        const body: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        resolve(body);
      } catch {
        fail(new ApiError(400, 'bad_json', 'JSON syntax অবৈধ'));
      }
    });
    request.once('error', () => {
      fail(new ApiError(400, 'request_failed', 'Body পড়া যায়নি'));
    });
    request.once('close', () => {
      if (!request.complete) {
        fail(new ApiError(400, 'request_failed', 'Request অসম্পূর্ণ'));
      }
    });

    const mediaType = request.headers['content-type']
      ?.split(';')[0]?.trim().toLowerCase();
    if (mediaType !== 'application/json') {
      fail(new ApiError(415, 'unsupported_media', 'application/json প্রয়োজন'));
    }
  });
}

export function createTaskServer() {
  const tasks = new Map<string, Task>();

  async function handle(request: IncomingMessage, response: ServerResponse) {
    const url = new URL(request.url ?? '/', 'http://127.0.0.1');
    const method = request.method;

    if (url.pathname === '/tasks') {
      if (method === 'GET') {
        sendJson(response, 200, [...tasks.values()]);
        return;
      }
      if (method === 'POST') {
        const input = parseTaskInput(await readJson(request));
        const task: Task = { id: randomUUID(), ...input };
        tasks.set(task.id, task);
        response.setHeader('Location', '/tasks/' + task.id);
        sendJson(response, 201, task);
        return;
      }
      response.setHeader('Allow', 'GET, POST');
      throw new ApiError(405, 'method_not_allowed', 'এই method অনুমোদিত নয়');
    }

    if (url.pathname.startsWith('/tasks/')) {
      const id = url.pathname.slice('/tasks/'.length);
      if (!id || id.includes('/')) {
        throw new ApiError(404, 'not_found', 'Route পাওয়া যায়নি');
      }
      if (method === 'GET') {
        const task = tasks.get(id);
        if (task === undefined) {
          throw new ApiError(404, 'not_found', 'কাজ পাওয়া যায়নি');
        }
        sendJson(response, 200, task);
        return;
      }
      if (method === 'PUT') {
        const input = parseTaskInput(await readJson(request), true);
        if (!tasks.has(id)) {
          throw new ApiError(404, 'not_found', 'কাজ পাওয়া যায়নি');
        }
        const task: Task = { id, ...input };
        tasks.set(id, task);
        sendJson(response, 200, task);
        return;
      }
      if (method === 'DELETE') {
        if (!tasks.delete(id)) {
          throw new ApiError(404, 'not_found', 'কাজ পাওয়া যায়নি');
        }
        response.writeHead(204);
        response.end();
        return;
      }
      response.setHeader('Allow', 'GET, PUT, DELETE');
      throw new ApiError(405, 'method_not_allowed', 'এই method অনুমোদিত নয়');
    }
    throw new ApiError(404, 'not_found', 'Route পাওয়া যায়নি');
  }

  const server = createServer((request, response) => {
    void handle(request, response).catch((error: unknown) => {
      request.resume();
      if (response.headersSent || response.destroyed) {
        response.destroy();
        return;
      }
      const problem = error instanceof ApiError
        ? error
        : new ApiError(500, 'internal_error', 'অভ্যন্তরীণ সমস্যা');
      if (!(error instanceof ApiError)) console.error('Unexpected API failure');
      response.setHeader('Connection', 'close');
      sendJson(response, problem.status, {
        error: { code: problem.code, message: problem.message },
      });
    });
  });
  server.requestTimeout = 10_000;
  server.headersTimeout = 10_000;
  return server;
}`,
          },
        ],
      },
      {
        id: 'api-project-run-and-production-gaps',
        title: 'ধাপ ৪: সার্ভার চালু করা এবং প্রোডাকশনের সীমাবদ্ধতা বোঝা',
        blocks: [
          {
            kind: 'paragraph',
            text: '`src/main.ts` ফাইলটি খুব ছোট—এটি কেবল `createTaskServer()` কল করে `3000` পোর্টে সার্ভারটি চালু করে। মনে রাখবেন, আমাদের বর্তমান ডেটা একটি ইন-মেমোরি `Map`-এ থাকছে। তাই সার্ভার রিস্টার্ট দিলে সব ডেটা মুছে যাবে এবং একাধিক সার্ভার প্রসেস চালালে তারা একে অপরের ডেটা দেখতে পাবে না। বাস্তব প্রোডাকশনে যাওয়ার আগে এর সাথে PostgreSQL বা SQLite-এর মতো স্থায়ী ডেটাবেস, পেজিনেশন এবং ইউজার অথেনটিকেশন যুক্ত করতে হবে।',
          },
          {
            kind: 'code',
            filename: 'src/main.ts',
            language: 'typescript',
            caption: 'সার্ভার পোর্ট ৩০০০-এ চালু করার এন্ট্রি পয়েন্ট।',
            code: `import { createTaskServer } from './server.js';

const server = createTaskServer();
server.on('error', (error: Error) => {
  console.error('Startup failure:', error.message);
  process.exitCode = 1;
});
server.listen(3000, '127.0.0.1', () => {
  console.log('API: http://127.0.0.1:3000/tasks');
});`,
          },
          {
            kind: 'callout',
            title: 'ইনপুট ভ্যালিডেশন আছে, কিন্তু লগইন ও ডেটাবেস এখনো নেই',
            text: 'এই সার্ভারটি লোকালহোস্টে শেখার জন্য চমৎকার। তবে পাবলিক ইন্টারনেটে প্রকাশ করার আগে অবশ্যই ইউজার লগইন (authentication), কে কোন টাস্ক বদলাতে পারবে তার অনুমতি (authorization), HTTPS এবং রেট লিমিটিং যোগ করতে হবে।',
          },
        ],
      },
    ],
    takeaways: [
      'ফ্রেমওয়ার্ক ছাড়া HTTP সার্ভার লিখলে রাউটিং, স্ট্রিম সাইজ লিমিট, কনটেন্ট-টাইপ এবং স্ট্যাটাস কোডের আসল মেকানিজমটি স্পষ্টভাবে বোঝা যায়।',
      '`unknown` ইনপুট ভ্যালিডেটর এবং একরকম এরর এনভেলপ (`{ error: { code, message } }`) ক্লায়েন্ট ও সার্ভারের চুক্তি মজবুত রাখে।',
      'সার্ভার ফ্যাক্টরি (`createTaskServer`) এবং স্টার্টআপ ফাইল (`main.ts`) আলাদা রাখলে স্বয়ংক্রিয় ইন্টিগ্রেশন টেস্ট লেখা অনেক সহজ হয়।',
    ],
    exercise: {
      title: 'সম্পূর্ণ CRUD এবং ভ্যালিডেশনের HTTP Integration Test লিখুন',
      description: '`src/server.test.ts` ফাইলে `createTaskServer()` থেকে একটি অস্থায়ী পোর্টে (`0`) সার্ভার চালু করে আসল `fetch` দিয়ে পরীক্ষা করুন: ১) নতুন কাজ তৈরি (`201`) ও বাড়তি `"admin": true` প্রপার্টি বাদ পড়া, ২) কাজ পড়া (`200`), ৩) কাজ আপডেট করা (`200`), ৪) কাজ মুছে ফেলা (`204` ও পরের বার `404`), এবং ৫) ভুল টাইটেলে `422` এরর পাওয়া।',
      language: 'typescript',
      solutionFilename: 'src/server.test.ts',
      starterCode: `import test from 'node:test';
import assert from 'node:assert/strict';
import { createTaskServer } from './server.js';

test('CRUD এবং runtime validation', async () => {
  const server = createTaskServer();
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  try {
    // এখানে পোর্ট বের করে POST, GET, PUT, DELETE এবং 422 এরর পরীক্ষা করুন
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
      server.closeAllConnections();
    });
  }
});`,
      solution: `import test from 'node:test';
import assert from 'node:assert/strict';
import { createTaskServer } from './server.js';

test('CRUD এবং runtime validation', async () => {
  const server = createTaskServer();
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  try {
    const address = server.address();
    if (address === null || typeof address === 'string') {
      throw new Error('TCP address পাওয়া যায়নি');
    }
    const base = 'http://127.0.0.1:' + address.port;
    const created = await fetch(base + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'বই পড়া', admin: true }),
    });
    assert.equal(created.status, 201);
    const body: unknown = await created.json();
    if (
      typeof body !== 'object' || body === null ||
      !('id' in body) || typeof body.id !== 'string'
    ) throw new Error('Create response অবৈধ');
    const id = body.id;
    assert.deepEqual(body, { id, title: 'বই পড়া', done: false });

    const read = await fetch(base + '/tasks/' + id);
    assert.equal(read.status, 200);
    assert.deepEqual(await read.json(), body);

    const updated = await fetch(base + '/tasks/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'বই শেষ', done: true }),
    });
    assert.equal(updated.status, 200);
    assert.deepEqual(await updated.json(), { id, title: 'বই শেষ', done: true });

    const removed = await fetch(base + '/tasks/' + id, { method: 'DELETE' });
    assert.equal(removed.status, 204);
    assert.equal((await fetch(base + '/tasks/' + id)).status, 404);

    const invalid = await fetch(base + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 42 }),
    });
    assert.equal(invalid.status, 422);
    assert.deepEqual(await invalid.json(), {
      error: { code: 'invalid_input', message: 'title একটি string হতে হবে' },
    });
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
      server.closeAllConnections();
    });
  }
});`,
      explanation: 'এটি কোনো নকল (mock) ফাংশন টেস্ট নয়; এটি সত্যিকারের লোকাল TCP সকেটে HTTP রিকোয়েস্ট পাঠিয়ে স্ট্যাটাস কোড, হেডার এবং JSON বডি পুরোপুরি যাচাই করেছে। শেষে `finally` ব্লকে সার্ভারটি পরিষ্কারভাবে বন্ধ করা হয়েছে।',
    },
    quiz: {
      question: '`Map`-ভিত্তিক ইন-মেমোরি স্টোরেজ সম্পর্কে কোন কথাটি সঠিক?',
      options: [
        'সার্ভার রিস্টার্ট দিলেও এর ভেতরের ডেটা স্থায়ীভাবে থেকে যায়',
        'একাধিক Node.js প্রসেস আপনাআপনি একই `Map` ভাগ করে নেয়',
        'এটি শুধুমাত্র চালু থাকা প্রসেসের মেমোরিতে অস্থায়ীভাবে ডেটা রাখে; প্রোডাকশনের জন্য স্থায়ী ডেটাবেস ও অনুমতি যাচাই আলাদাভাবে প্রয়োজন',
        '`Task` টাইপ লেখা থাকলে আর ইউজার অথেনটিকেশন লাগে না',
      ],
      answer: 2,
      explanation: 'TypeScript-এর টাইপ এবং ইন-মেমোরি `Map` কখনোই স্থায়ী ডেটাবেস, মাল্টি-প্রসেস সিঙ্ক বা ইউজার মালিকানা যাচাইয়ের কাজ করে না।',
    },
    references: [
      { label: 'Node.js: HTTP', url: 'https://nodejs.org/api/http.html' },
      { label: 'Node.js: Test Runner', url: 'https://nodejs.org/api/test.html' },
      { label: 'TypeScript: Modules Reference', url: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html' },
      { label: 'MDN: HTTP Response Status Codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status' },
    ],
  },
  {
    id: 'project-typed-library',
    title: 'প্রজেক্ট: নিজের Typed Library',
    subtitle: 'Typed Event Emitter, নিরাপদ Unsubscribe, ESM Exports এবং Type Regression Test',
    part: 8,
    duration: 65,
    level: 'অ্যাডভান্সড',
    objectives: [
      'ইভেন্টের নাম ও পেলোডের (payload) সম্পর্ক অটুট রেখে একটি জেনেরিক লাইব্রেরি API ডিজাইন করতে পারবেন।',
      'স্বতন্ত্র সাবস্ক্রিপশন, নিরাপদ আনসাবস্ক্রাইব এবং লিসেনার স্ন্যাপশটসহ ইভেন্ট এমিটার তৈরি করতে পারবেন।',
      '`.d.ts` ডিক্লারেশন ফাইল, `package.json` এক্সপোর্ট এবং রানটাইম ও টাইপ টেস্ট দিয়ে লাইব্রেরি প্যাকেজিং যাচাই করতে পারবেন।',
    ],
    sections: [
      {
        id: 'library-project-public-contract',
        title: 'ধাপ ১: লাইব্রেরি ব্যবহারকারীর (Consumer) চোখ দিয়ে API ডিজাইন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অ্যাপ্লিকেশন কোড আর লাইব্রেরি কোডের মধ্যে বড় একটি পার্থক্য আছে: লাইব্রেরি বানানোর সময় প্রথমে ভাবতে হয় অন্য ডেভেলপাররা আপনার লাইব্রেরিটি কীভাবে ইমপোর্ট ও ব্যবহার করবেন। আমাদের তৃতীয় প্রজেক্টে আমরা `@bangla-book/typed-events` নামের একটি ছোট ও টাইপ-নিরাপদ **Event Emitter** লাইব্রেরি তৈরি করব।',
          },
          {
            kind: 'paragraph',
            text: 'আমাদের লাইব্রেরির পাবলিক চুক্তিটি খুব স্পষ্ট: `bus.on(eventName, listener)` দিয়ে লিসেনার নিবন্ধন করলে একটি `Unsubscribe` ফাংশন ফেরত পাওয়া যাবে, আর `bus.emit(eventName, payload)` ডাকলে সেই ইভেন্টের সব লিসেনার সঠিক পেলোডসহ কল হবে। একই ফাংশন দুবার নিবন্ধন করলে দুটি আলাদা সাবস্ক্রিপশন তৈরি হবে এবং আনসাবস্ক্রাইব ফাংশনটি একাধিকবার কল করলেও কোনো এরর দেবে না (idempotent)।',
          },
          {
            kind: 'list',
            items: [
              'আলাদা একটি `typed-events` ফোল্ডারে `package.json`, `tsconfig.json`, `tsconfig.build.json`, `src/emitter.ts`, `src/index.ts`, `tests/index.test.ts` এবং `tests/index.test-d.ts` ফাইলগুলো সাজান।',
              '`npm install` চালিয়ে ডিপেন্ডেন্সি নিন, তারপর `npm run check`, `npm test` এবং `npm run build` চালিয়ে দেখুন।',
              '`npm pack --dry-run` চালালে দেখতে পাবেন প্যাকেজে কোন কোন ফাইল থাকছে, আর `npm pack` চালালে একটি স্থানীয় `.tgz` টারবল তৈরি হবে যা অন্য প্রজেক্টে ইনস্টল করে পরীক্ষা করা যায়।',
            ],
          },
        ],
      },
      {
        id: 'library-project-emitter-implementation',
        title: 'ধাপ ২: Correlated Event Tuple এবং মেমোরি-নিরাপদ আনসাবস্ক্রাইব',
        blocks: [
          {
            kind: 'paragraph',
            text: 'টাইপ ডিজাইনের সবচেয়ে সূক্ষ্ম জায়গাটি দেখুন: আমরা যদি `emit(name: keyof Events, payload: Events[keyof Events])` লিখতাম, তবে ইউনিয়ন কি (union key) পাঠানোর সময় এক ইভেন্টের নামের সাথে অন্য ইভেন্টের পেলোড মিশে যাওয়ার ফাঁক থেকে যেত! সেজন্য আমরা `EventArgs<Events>` নামের একটি Mapped Tuple Union তৈরি করেছি, যা প্রতিটি ইভেন্টের নাম ও তার নিজস্ব পেলোডকে জোড়ায় জোড়ায় (`[name: K, payload: Events[K]]`) বেঁধে রাখে।',
          },
          {
            kind: 'paragraph',
            text: 'রানটাইম আচরণেও দুটি চমৎকার কৌশল আছে: প্রথমত, `emit` চলাকালীন আমরা `[...bucket]` দিয়ে লিসেনার সেটের একটি কপি (snapshot) নিয়ে লুপ চালাচ্ছি—যাতে কোনো লিসেনার নিজের ভেতর থেকেই আনসাবস্ক্রাইব করলে লুপটি মাঝপথে এলোমেলো না হয়ে যায়। দ্বিতীয়ত, সব লিসেনার সরে গেলে আমরা খালি সেটটি `Map` থেকেও মুছে ফেলছি যাতে মেমোরি পরিষ্কার থাকে।',
          },
          {
            kind: 'code',
            filename: 'src/emitter.ts',
            language: 'typescript',
            caption: 'ইভেন্ট ও পেলোডের সম্পর্ক অক্ষুণ্ণ রেখে তৈরি TypedEmitter ক্লাস।',
            code: `export type Unsubscribe = () => void;

export type EventArgs<Events extends object> = {
  [K in keyof Events]-?: [name: K, payload: Events[K]];
}[keyof Events];

export class TypedEmitter<Events extends object> {
  private readonly listeners = new Map<
    keyof Events,
    Set<(payload: unknown) => void>
  >();

  on<K extends keyof Events>(
    name: K,
    listener: (payload: Events[K]) => void,
  ): Unsubscribe {
    const bucket = this.listeners.get(name) ?? new Set<(payload: unknown) => void>();
    this.listeners.set(name, bucket);
    // emit-এর correlated tuple-ই এই wrapper-এর payload চুক্তি রক্ষা করে।
    const wrapped = (payload: unknown) => listener(payload as Events[K]);
    bucket.add(wrapped);
    let active = true;

    return () => {
      if (!active) return;
      active = false;
      bucket.delete(wrapped);
      if (bucket.size === 0 && this.listeners.get(name) === bucket) {
        this.listeners.delete(name);
      }
    };
  }

  emit(...event: EventArgs<Events>): void {
    const [name, payload] = event;
    const bucket = this.listeners.get(name);
    if (bucket === undefined) return;
    for (const listener of [...bucket]) listener(payload);
  }
}`,
          },
          {
            kind: 'code',
            filename: 'src/index.ts',
            language: 'typescript',
            caption: 'লাইব্রেরির পরিষ্কার পাবলিক এন্ট্রি পয়েন্ট।',
            code: `export { TypedEmitter } from './emitter.js';
export type { EventArgs, Unsubscribe } from './emitter.js';`,
          },
        ],
      },
      {
        id: 'library-project-runtime-and-type-tests',
        title: 'ধাপ ৩: রানটাইম আচরণ এবং কম্পাইল-টাইম চুক্তি—দুটোই পরীক্ষা করা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'ভালো লাইব্রেরির পরিচয় তার টেস্ট স্যুটে। প্রথমে `tests/index.test.ts`-এ আমরা পরীক্ষা করছি যে ইভেন্ট এমিট করলে লিসেনার ঠিকমতো ডেটা পাচ্ছে কি না, আনসাবস্ক্রাইব দুবার কল করলেও নিরাপদ থাকছে কি না, এবং একই ফাংশন দুবার যোগ করলে একটি আনসাবস্ক্রাইব অন্যটিকে মুছে দিচ্ছে কি না।',
          },
          {
            kind: 'paragraph',
            text: 'এরপর `tests/index.test-d.ts`-এ আমরা কম্পাইলারকে পরীক্ষা করছি: ভুল পেলোড (`{ id: 1 }`), অজানা ইভেন্টের নাম (`"missing"`), কিংবা ইউনিয়ন কি-এর সাথে অসম্পূর্ণ পেলোড পাঠালে কম্পাইলার আসলেই এরর দিচ্ছে কি না তা `@ts-expect-error` দিয়ে নিশ্চিত করা হয়েছে।',
          },
          {
            kind: 'code',
            filename: 'tests/index.test.ts',
            language: 'typescript',
            caption: 'ইভেন্ট ডেলিভারি ও আনসাবস্ক্রিপশন আচরণের রানটাইম টেস্ট।',
            code: `import { describe, expect, it } from 'vitest';
import { TypedEmitter } from '../src/index.js';

type Events = { created: { id: string }; count: number };

describe('TypedEmitter', () => {
  it('payload দেয় এবং unsubscribe পুনরায় ডাকাও নিরাপদ', () => {
    const bus = new TypedEmitter<Events>();
    const received: string[] = [];
    const off = bus.on('created', (payload) => received.push(payload.id));
    bus.emit('created', { id: 't1' });
    off();
    off();
    bus.emit('created', { id: 't2' });
    expect(received).toEqual(['t1']);
  });

  it('একই callback-এর দুটি subscription স্বাধীন', () => {
    const bus = new TypedEmitter<Events>();
    const received: number[] = [];
    const listener = (value: number) => { received.push(value); };
    const offFirst = bus.on('count', listener);
    const offSecond = bus.on('count', listener);
    offFirst();
    bus.emit('count', 2);
    offSecond();
    bus.emit('count', 3);
    expect(received).toEqual([2]);
  });
});`,
          },
          {
            kind: 'code',
            filename: 'tests/index.test-d.ts',
            language: 'typescript',
            caption: 'ইভেন্ট ও পেলোডের টাইপ সম্পর্ক যাচাইয়ের স্ট্যাটিক টাইপ টেস্ট।',
            code: `import { expectTypeOf, test } from 'vitest';
import { TypedEmitter } from '../src/index.js';
import type { EventArgs, Unsubscribe } from '../src/index.js';

type Events = { created: { id: string }; count: number };

test('event ও payload সম্পর্ক অক্ষত থাকে', () => {
  const bus = new TypedEmitter<Events>();
  const off = bus.on('created', (payload) => {
    expectTypeOf(payload.id).toEqualTypeOf<string>();
  });
  expectTypeOf(off).toEqualTypeOf<Unsubscribe>();
  bus.emit('created', { id: 't1' });
  bus.emit('count', 2);

  // @ts-expect-error created-এর id string হতে হবে
  bus.emit('created', { id: 1 });
  // @ts-expect-error অজানা event
  bus.emit('missing', {});

  const key: keyof Events = Math.random() < 0.5 ? 'created' : 'count';
  // @ts-expect-error union key-এর সঙ্গে অসম্পূর্ণ payload জোড়া নিরাপদ নয়
  bus.emit(key, { id: 't1' });

  const event: EventArgs<Events> = Math.random() < 0.5
    ? ['created', { id: 't1' }]
    : ['count', 2];
  bus.emit(...event);
});`,
          },
        ],
      },
      {
        id: 'library-project-package-and-consumption',
        title: 'ধাপ ৪: `package.json` এক্সপোর্ট, ডিক্লারেশন বিল্ড ও কনজিউমার পরীক্ষা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'যখন কেউ আপনার লাইব্রেরিটি ইনস্টল করবে, তখন তার Node.js রানটাইমের জন্য দরকার হবে কম্পাইল করা `.js` ফাইল, আর তার কোড এডিটর ও TypeScript কম্পাইলারের জন্য দরকার হবে `.d.ts` ডিক্লারেশন ফাইল। তাই `package.json`-এর `exports` ফিল্ডে `"types": "./dist/index.d.ts"` সবার আগে এবং `"import": "./dist/index.js"` পরে রাখা হয়েছে।',
          },
          {
            kind: 'paragraph',
            text: 'লক্ষ্য করুন, আমরা `tsconfig.json` দিয়ে টেস্টসহ পুরো প্রজেক্ট টাইপচেক করছি, আর `tsconfig.build.json` দিয়ে শুধুমাত্র `src/` ফোল্ডারের কোডকে `dist/` ফোল্ডারে বিল্ড করছি—যাতে টেস্ট ফাইলগুলো অযথা প্যাকেজের ভেতর চলে না যায়।',
          },
          {
            kind: 'code',
            filename: 'package.json',
            language: 'json',
            caption: 'টাইপ ডিক্লারেশন ও ESM এক্সপোর্টসহ লাইব্রেরির package.json।',
            code: `{
  "name": "@bangla-book/typed-events",
  "version": "0.1.0",
  "type": "module",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "files": ["dist"],
  "sideEffects": false,
  "scripts": {
    "check": "tsc --noEmit -p tsconfig.json",
    "test": "vitest run",
    "test:types": "vitest run --typecheck",
    "build": "tsc -p tsconfig.build.json",
    "prepack": "npm run check && npm test && npm run build"
  },
  "devDependencies": {
    "typescript": "^6.0.0",
    "vitest": "^5.0.0",
    "@types/node": "^24.0.0"
  }
}`,
          },
          {
            kind: 'code',
            filename: 'tsconfig.json',
            language: 'json',
            caption: 'সোর্স ও টেস্ট ফাইল যাচাইয়ের মূল কনফিগারেশন।',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts", "tests/**/*.ts"]
}`,
          },
          {
            kind: 'code',
            filename: 'tsconfig.build.json',
            language: 'json',
            caption: 'শুধুমাত্র src ফোল্ডার থেকে .js এবং .d.ts তৈরির বিল্ড কনফিগারেশন।',
            code: `{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "noEmit": false,
    "noEmitOnError": true,
    "declaration": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            kind: 'code',
            filename: 'consumer/src/main.mts',
            language: 'typescript',
            caption: 'আলাদা কনজিউমার প্রজেক্টে প্যাকেজটি ইমপোর্ট করে ব্যবহারের উদাহরণ।',
            code: `import { TypedEmitter } from '@bangla-book/typed-events';

type Events = { saved: { id: string; revision: number } };
const bus = new TypedEmitter<Events>();
const off = bus.on('saved', (payload) => {
  console.log('সংরক্ষিত:', payload.id, payload.revision);
});
bus.emit('saved', { id: 't1', revision: 1 });
off();
bus.emit('saved', { id: 't1', revision: 2 });`,
          },
          {
            kind: 'callout',
            title: 'মেমোরি লিক এড়াতে আনসাবস্ক্রাইব করতে ভুলবেন না',
            text: 'এটি একটি ইন-মেমোরি সিনক্রোনাস ইভেন্ট বাস। কোনো UI কম্পোনেন্ট আনমাউন্ট হওয়ার সময় বা সার্ভিস বন্ধ হওয়ার সময় অবশ্যই `off()` ফাংশনটি কল করে লিসেনার সরিয়ে ফেলবেন, নাহলে পুরোনো লিসেনার মেমোরিতে আটকে থাকবে।',
          },
        ],
      },
    ],
    takeaways: [
      '`EventArgs` ম্যাপড টাপল ইউনিয়ন ব্যবহার করলে ইভেন্টের নাম এবং পেলোডের সম্পর্ক কখনোই বিচ্ছিন্ন হয় না।',
      'ইভেন্ট চলাকালীন লিসেনার তালিকার কপি (snapshot) নেওয়া এবং ইডেমপোটেন্ট আনসাবস্ক্রাইব রাখা রানটাইম বাগ প্রতিরোধ করে।',
      'লাইব্রেরি প্রকাশের আগে `.d.ts` জেনারেশন, `exports` ম্যাপ এবং আলাদা কনজিউমার প্রজেক্টে ইমপোর্ট পরীক্ষা করা অপরিহার্য।',
    ],
    exercise: {
      title: 'একবার চলার জন্য `once` হেল্পার ফাংশন তৈরি করুন',
      description: 'এমন একটি `once(bus, name, listener)` ফাংশন লিখুন যা ইভেন্টটি প্রথমবার ঘটার সাথে সাথেই নিজেকে আনসাবস্ক্রাইব করে নেবে এবং মাত্র একবারই কলব্যাকটি চালাবে। এমনকি লিসেনারের ভেতর থেকে যদি আবার একই ইভেন্ট `emit` করা হয় (reentrant emit), তবুও যেন সেটি দ্বিতীয়বার না চলে!',
      language: 'typescript',
      solutionFilename: 'tests/once.test.ts',
      starterCode: `import { expect, it } from 'vitest';
import { TypedEmitter } from '../src/index.js';
import type { Unsubscribe } from '../src/index.js';

export function once<Events extends object, K extends keyof Events>(
  bus: TypedEmitter<Events>,
  name: K,
  listener: (payload: Events[K]) => void,
): Unsubscribe {
  // এখানে bus.on ব্যবহার করে প্রথমবার চলার আগেই off() কল করার ব্যবস্থা করুন
}

it('recursive emit হলেও একবার চলে', () => {
  const bus = new TypedEmitter<{ tick: number }>();
  const seen: number[] = [];
  const off = once(bus, 'tick', (value) => {
    seen.push(value);
    bus.emit('tick', value + 1);
  });
  bus.emit('tick', 1);
  bus.emit('tick', 9);
  off();
  expect(seen).toEqual([1]);
});`,
      solution: `import { expect, it } from 'vitest';
import { TypedEmitter } from '../src/index.js';
import type { Unsubscribe } from '../src/index.js';

export function once<Events extends object, K extends keyof Events>(
  bus: TypedEmitter<Events>,
  name: K,
  listener: (payload: Events[K]) => void,
): Unsubscribe {
  let off: Unsubscribe = () => {};
  off = bus.on(name, (payload) => {
    off();
    listener(payload);
  });
  return off;
}

it('recursive emit হলেও একবার চলে', () => {
  const bus = new TypedEmitter<{ tick: number }>();
  const seen: number[] = [];
  const off = once(bus, 'tick', (value) => {
    seen.push(value);
    bus.emit('tick', value + 1);
  });
  bus.emit('tick', 1);
  bus.emit('tick', 9);
  off();
  expect(seen).toEqual([1]);
});`,
      explanation: 'লিসেনারের ভেতরে `listener(payload)` ডাকার ঠিক আগেই `off()` ডাকা হয়েছে। ফলে লিসেনারের ভেতর থেকে পুনরায় `bus.emit("tick", ...)` ডাকা হলেও ততক্ষণে সাবস্ক্রিপশনটি তালিকা থেকে সরে গেছে, তাই এটি ঠিক একবারই চলেছে।',
    },
    quiz: {
      question: 'প্রকাশিত লাইব্রেরির `package.json`-এ `exports`-এর ভেতর `types` এবং `import` শর্ত দুটির কাজ কী?',
      options: [
        'দুটোই রানটাইমে সরাসরি `.ts` সোর্স ফাইল চালায়',
        '`types` কম্পাইলার ও এডিটরকে `.d.ts` ডিক্লারেশন ফাইল চেনায়, আর `import` রানটাইমকে আসল `.js` ফাইল দেয়',
        '`types` দিলে রানটাইমে সব পেলোড আপনাআপনি ভ্যালিডেট হয়ে যায়',
        '`import` শর্তটি সার্ভারের ইউজার অথেনটিকেশন চালু করে',
      ],
      answer: 1,
      explanation: 'TypeScript কম্পাইলার টাইপ জানার জন্য `.d.ts` ফাইল খোঁজে, আর Node.js বা বান্ডলার কোড চালানোর জন্য `.js` ফাইল খোঁজে। দুটি শর্ত দুটি আলাদা প্রয়োজন মেটায়।',
    },
    references: [
      { label: 'TypeScript: Generics', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
      { label: 'TypeScript: Publishing Declaration Files', url: 'https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html' },
      { label: 'Node.js: Conditional Exports', url: 'https://nodejs.org/api/packages.html#conditional-exports' },
      { label: 'Vitest: Testing Types', url: 'https://vitest.dev/guide/testing-types.html' },
    ],
  },
  {
    id: 'expert-patterns',
    title: 'Expert Pattern ও Code Review',
    subtitle: 'Branded Invariant, Correlated Mapped Union এবং পেশাদার কোড রিভিউয়ের মাপকাঠি',
    part: 8,
    duration: 35,
    level: 'অ্যাডভান্সড',
    objectives: [
      'Branded type-এর শক্তি ও সীমা বুঝে রানটাইম নিয়মের (invariant) সাথে মিলিয়ে ডোমেইন আইডি মডেল করতে পারবেন।',
      'Mapped union এবং `satisfies` ব্যবহার করে ইভেন্ট ও হ্যান্ডলারের সম্পর্ক অটুট রাখতে পারবেন।',
      'অহেতুক টাইপ জটিলতা এড়িয়ে পরিষ্কার, নিরাপদ ও রিভিউ-বান্ধব কোড মূল্যায়ন করতে পারবেন।',
    ],
    sections: [
      {
        id: 'expert-domain-invariants',
        title: 'জটিল টাইপ নয়, প্রয়োজনীয় নিয়মকে (Invariant) প্রাধান্য দিন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'একজন অভিজ্ঞ TypeScript ডেভেলপার মানে এই নয় যে তিনি সবচেয়ে দুর্বোধ্য ও জটিল টাইপ লিখতে পারেন। বরং অভিজ্ঞ ডেভেলপার এমনভাবে কোড ডিজাইন করেন যাতে **সঠিক কাজটি করা সহজ হয় এবং ভুল কাজটি করা কঠিন হয়ে পড়ে**।',
          },
          {
            kind: 'paragraph',
            text: 'উদাহরণস্বরূপ, আপনার অ্যাপে `userId` এবং `taskId` দুটোই সাধারণ `string`। কিন্তু কেউ যদি ভুল করে `taskUrl(userId)` কল করে ফেলে? এই ভুল ঠেকাতে আমরা **Branded Type** (`TaskId`) ব্যবহার করতে পারি এবং শুধুমাত্র একটি ভ্যালিডেটর ফাংশনের (`parseTaskId`) মাধ্যমেই সেই ব্র্যান্ডটি তৈরি করার নিয়ম করতে পারি। তবে মনে রাখবেন, এই ব্র্যান্ডটি কেবলই কম্পাইলারের একটি চিহ্ন এবং এটি শুধু ততটুকুই নিশ্চয়তা দেয় যতটুকু `parseTaskId` রানটাইমে পরীক্ষা করেছে (যেমন শুরুতে `task_` প্রিফিক্স থাকা)। এটি কিন্তু ডেটাবেসে আইডিটির অস্তিত্ব বা ইউজারের মালিকানা প্রমাণ করে না!',
          },
          {
            kind: 'code',
            filename: 'src/identity.ts',
            language: 'typescript',
            caption: 'রানটাইম ফরম্যাট যাচাইয়ের সাথে যুক্ত Branded TaskId টাইপ।',
            code: `declare const taskIdBrand: unique symbol;

export type TaskId = string & { readonly [taskIdBrand]: 'TaskId' };

export function parseTaskId(value: unknown): TaskId {
  if (typeof value !== 'string' || !/^task_[a-z0-9]+$/.test(value)) {
    throw new TypeError('Task id task_ prefix এবং ছোট অক্ষর/সংখ্যা দিয়ে লিখুন');
  }
  return value as TaskId;
}

export function taskUrl(id: TaskId): string {
  return '/tasks/' + encodeURIComponent(id);
}

console.log(taskUrl(parseTaskId('task_a1')));`,
          },
        ],
      },
      {
        id: 'expert-correlated-mapped-unions',
        title: 'Mapped Union ও `satisfies` দিয়ে হ্যান্ডলার টেবিল সাজানো',
        blocks: [
          {
            kind: 'paragraph',
            text: 'বড় প্রজেক্টে বিভিন্ন ধরনের মেসেজ বা ইভেন্ট সামলানোর জন্য আমরা প্রায়ই একটি `Payloads` ম্যাপ তৈরি করি। সেখান থেকে Mapped Type (`{ [K in keyof Payloads]: { kind: K; payload: Payloads[K] } }[keyof Payloads]`) ব্যবহার করে স্বয়ংক্রিয়ভাবে একটি Discriminated Union (`Message`) বানিয়ে নেওয়া যায়। এর সুবিধা হলো, ভবিষ্যতে `Payloads`-এ নতুন কোনো ইভেন্ট যোগ করলে `Message` ইউনিয়নটি আপনাআপনি আপডেট হয়ে যাবে!',
          },
          {
            kind: 'paragraph',
            text: 'পাশাপাশি `handlers` অবজেক্টের শেষে `satisfies` ব্যবহার করায় কম্পাইলার নিশ্চিত করে যে প্রতিটি মেসেজ ধরনের জন্য সঠিক হ্যান্ডলার ফাংশন লেখা হয়েছে। আর `summarize` ফাংশনে একটি পরিষ্কার `switch` ও `never` চেক রাখায় কোনো শাখা বাদ পড়ার বিন্দুমাত্র সুযোগ থাকে না।',
          },
          {
            kind: 'code',
            filename: 'src/messages.ts',
            language: 'typescript',
            caption: 'Payloads ম্যাপ থেকে স্বয়ংক্রিয় Discriminated Union এবং টাইপ-নিরাপদ হ্যান্ডলার।',
            code: `import { parseTaskId } from './identity.js';
import type { TaskId } from './identity.js';

export type Payloads = {
  created: { id: TaskId; title: string };
  removed: { id: TaskId; reason: string };
};

export type Message = {
  [K in keyof Payloads]: { kind: K; payload: Payloads[K] };
}[keyof Payloads];

const handlers = {
  created: (payload) => 'তৈরি: ' + payload.title + ' (' + payload.id + ')',
  removed: (payload) => 'সরানো: ' + payload.id + ', কারণ: ' + payload.reason,
} satisfies { [K in keyof Payloads]: (payload: Payloads[K]) => string };

export function summarize(message: Message): string {
  switch (message.kind) {
    case 'created':
      return handlers.created(message.payload);
    case 'removed':
      return handlers.removed(message.payload);
  }
  const unreachable: never = message;
  throw new Error('অজানা message: ' + JSON.stringify(unreachable));
}

console.log(summarize({
  kind: 'created',
  payload: { id: parseTaskId('task_a1'), title: 'প্রথম কাজ' },
}));`,
          },
        ],
      },
      {
        id: 'expert-complexity-and-inference-budget',
        title: 'অপ্রয়োজনীয় জেনেরিক ও জটিলতার খরচ সম্পর্কে সচেতন থাকুন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'জেনেরিক তখনই সার্থক যখন সেটি দুটি প্যারামিটার বা ইনপুট ও আউটপুটের মধ্যকার সম্পর্ক প্রকাশ করে। কোনো টাইপ প্যারামিটার যদি পুরো ফাংশন সিগনেচারে মাত্র একবার ব্যবহৃত হয় এবং কোনো সম্পর্ক প্রকাশ না করে, তবে সেটি সাধারণত অপ্রয়োজনীয়। একইভাবে, অতিরিক্ত গভীর রিকার্সিভ কন্ডিশনাল টাইপ লিখলে কম্পাইলারের গতি কমে যায় এবং এরর মেসেজগুলোও দুর্বোধ্য হয়ে ওঠে।',
          },
          {
            kind: 'paragraph',
            text: 'সবচেয়ে ভালো কৌশল হলো: মডিউলের **পাবলিক সীমানায়** (exported functions & types) সহজ ও স্পষ্ট নামের টাইপ দিন, আর ফাংশনের **ভেতরের স্থানীয় ভেরিয়েবলগুলোর** জন্য কম্পাইলারের নিজস্ব Inference-এর ওপর ভরসা করুন। যেখানে সাধারণ একটি Union দিয়েই কাজ হয়ে যায়, সেখানে অযথা জটিল মেটাপ্রোগ্রামিং টেনে আনবেন না।',
          },
          {
            kind: 'callout',
            title: 'প্রতিটি `as` বা `!`-এর পেছনে প্রমাণ খুঁজুন',
            text: 'কোড রিভিউ করার সময় কোথাও `as` বা `!` দেখলে প্রশ্ন করুন: "কেন কম্পাইলার নিজে এটি বুঝতে পারল না, এবং রানটাইমে এটি নিরাপদ হওয়ার প্রমাণ কী?" বাইরের অজানা JSON-কে `as` দিয়ে কাস্ট করা আর পরীক্ষিত ইন্টারনাল স্ট্রাকচারে সীমিত কাস্ট করা কখনোই এক কথা নয়।',
          },
        ],
      },
      {
        id: 'expert-review-checklist',
        title: 'পেশাদার Code Review-এর ৪টি মূল প্রশ্ন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'টিমের কারো পুল রিকোয়েস্ট (PR) বা নিজের লেখা কোড রিভিউ করার সময় শুধু "বিল্ড পাস করেছে কি না" তা দেখা যথেষ্ট নয়। বরং দেখুন ভুল ইনপুট আসলে কোডটি কীভাবে আচরণ করবে, মেমোরি বা লিসেনার পরিষ্কার হচ্ছে কি না, এবং ভবিষ্যতে অন্য কেউ কোডটি পড়ে সহজে পরিবর্তন করতে পারবে কি না।',
          },
          {
            kind: 'list',
            items: [
              '**Boundary (সীমানা):** বাইরের অজানা ডেটা (`unknown`) ঠিক কোন জায়গায় যাচাই হয়ে বৈধ ডোমেইন অবজেক্টে রূপান্তরিত হচ্ছে?',
              '**Invariant (নিয়মের সততা):** টাইপ বা ব্র্যান্ড যতটুকু নিরাপত্তার দাবি করছে, রানটাইম ভ্যালিডেটর আসলেই ততটুকু পরীক্ষা করছে তো?',
              '**Failure & Cleanup (ব্যর্থতা ও পরিচ্ছন্নতা):** এরর ঘটলে রিসোর্স/লিসেনার পরিষ্কার হচ্ছে কি এবং এরর রেসপন্সে কোনো গোপন তথ্য ফাঁস হচ্ছে না তো?',
              '**Evidence (প্রমাণ):** পরিবর্তিত আচরণটির জন্য কি ইতিবাচক রানটাইম টেস্টের পাশাপাশি নেতিবাচক (ভুল ইনপুটের) টেস্টও যোগ করা হয়েছে?',
            ],
          },
        ],
      },
    ],
    takeaways: [
      'Branded type ভুল ধরনের আইডি অদলবদল হওয়া আটকায়, তবে এর নিরাপত্তা নির্ভর করে এর রানটাইম পার্সারের ওপর।',
      'Mapped Discriminated Union এবং `satisfies` নতুন ইভেন্ট যোগ করার সময় কোনো হ্যান্ডলার বাদ পড়া সাথে সাথে ধরে ফেলে।',
      'ভালো কোড রিভিউতে চতুর ও জটিল টাইপের চেয়ে পঠনযোগ্যতা, বাউন্ডারি ভ্যালিডেশন এবং টেস্টের প্রমাণকে বেশি গুরুত্ব দেওয়া হয়।',
    ],
    exercise: {
      title: 'অস্পষ্ট Optional Result বাদ দিয়ে Exhaustive Lookup তৈরি করুন',
      description: '`{ value?: T; error?: string }` ধরনের অস্পষ্ট অবজেক্টের বদলে `Lookup<T>` নামের একটি Discriminated Union তৈরি করুন যার তিনটি সুনির্দিষ্ট শাখা থাকবে: `found`, `missing` এবং `failed`। এরপর `describeLookup` ফাংশনে সবগুলো শাখা সামলান এবং খেয়াল রাখুন যেন `0` মানটিও বৈধ `found` ফলাফল হিসেবে সঠিকভাবে দেখানো হয়।',
      language: 'typescript',
      solutionFilename: 'src/lookup-result.ts',
      starterCode: `export type Lookup<T> =
  | { status: 'found'; value: T }
  | { status: 'missing'; id: string }
  | { status: 'failed'; message: string };

export function describeLookup<T>(
  result: Lookup<T>,
  render: (value: T) => string,
): string {
  // এখানে switch (result.status) এবং never চেক দিয়ে তিনটি শাখাই সামলান
}`,
      solution: `export type Lookup<T> =
  | { status: 'found'; value: T }
  | { status: 'missing'; id: string }
  | { status: 'failed'; message: string };

export function describeLookup<T>(
  result: Lookup<T>,
  render: (value: T) => string,
): string {
  switch (result.status) {
    case 'found':
      return render(result.value);
    case 'missing':
      return 'পাওয়া যায়নি: ' + result.id;
    case 'failed':
      return 'ব্যর্থ: ' + result.message;
  }
  const unreachable: never = result;
  throw new Error('অজানা ফল: ' + JSON.stringify(unreachable));
}

const output = describeLookup<number>(
  { status: 'found', value: 0 },
  (value) => 'মান: ' + value,
);
if (output !== 'মান: 0') throw new Error('শূন্য মান হারিয়েছে');
if (describeLookup<number>({ status: 'missing', id: 't1' }, String) !== 'পাওয়া যায়নি: t1') {
  throw new Error('Missing শাখা ভুল');
}`,
      explanation: '`status: "found"` দিয়ে শাখা আলাদা করায় `value` হিসেবে `0` বা খালি স্ট্রিং আসলেও কোনো সমস্যা হয় না (যা সাধারণ `if (result.value)` লিখলে ভুলবশত বাদ পড়ে যেত)। আর শেষে `never` চেক থাকায় ভবিষ্যতে নতুন কোনো স্ট্যাটাস যোগ করলে কম্পাইলার নিজেই আপনাকে মনে করিয়ে দেবে।',
    },
    quiz: {
      question: '`parseTaskId` থেকে একটি Branded `TaskId` পাওয়ার আসল অর্থ কী?',
      options: [
        'ব্যবহারকারীর ওই টাস্কটি এডিট করার পূর্ণ অনুমতি আছে',
        'সার্ভার ডেটাবেস চেক করে প্রমাণ করেছে যে আইডিটি বিশ্বজুড়ে অনন্য',
        'ভ্যালিডেটর ফাংশনের ফরম্যাট নিয়মটি পাস করে এটি টাইপ-লেভেলে `TaskId` পরিচয় পেয়েছে; কিন্তু ডেটাবেসে অস্তিত্ব বা মালিকানা যাচাই আলাদা বিষয়',
        'আইডিটি স্বয়ংক্রিয়ভাবে এনক্রিপ্ট হয়ে গেছে',
      ],
      answer: 2,
      explanation: 'Branded type কেবল কম্পাইলারকে আলাদা অর্থ বোঝাতে সাহায্য করে এবং এর ভ্যালিডেটর যতটুকু পরীক্ষা করেছে (`task_` প্রিফিক্স) শুধু ততটুকুই নিশ্চিত করে।',
    },
    references: [
      { label: 'TypeScript: Mapped Types', url: 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html' },
      { label: 'TypeScript: Conditional Types', url: 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html' },
      { label: 'TypeScript: satisfies Operator', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator' },
      { label: 'TypeScript: Exhaustiveness Checking', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking' },
    ],
  },
  {
    id: 'roadmap-reference',
    title: 'শেখার রোডম্যাপ ও Quick Reference',
    subtitle: 'দক্ষতা যাচাইয়ের মাইলফলক, প্রতিদিনের দরকারি সিনট্যাক্স চিটশিট এবং ইন্টারভিউ প্রস্তুতি',
    part: 8,
    duration: 30,
    level: 'অ্যাডভান্সড',
    objectives: [
      'নিজের অগ্রগতি যাচাইয়ের জন্য বাস্তব প্রজেক্ট ও টেস্ট-ভিত্তিক মাইলফলক স্থির করতে পারবেন।',
      'Utility type, জেনেরিক কি-লুকআপ এবং `unknown` ভ্যালিডেশনের কুইক রেফারেন্স চটজলদি কাজে লাগাতে পারবেন।',
      'ইন্টারভিউতে শুধু মুখস্থ সংজ্ঞা না বলে বাস্তব সমস্যার উদাহরণ ও ট্রেড-অফ দিয়ে উত্তর দিতে পারবেন।',
    ],
    sections: [
      {
        id: 'roadmap-actionable-milestones',
        title: 'পড়ার পর এবার নিজের হাতে বানানোর পালা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'অভিনন্দন! আপনি বইয়ের একদম শেষ অধ্যায়ে পৌঁছে গেছেন। কিন্তু প্রোগ্রামিং শেখার আসল রহস্য হলো—শুধু পড়ে গেলে চলবে না, কীবোর্ডে হাত রেখে কোড লিখতে হবে এবং কম্পাইলারের এররগুলোর মুখোমুখি হতে হবে। কারো কারো একটি বিষয় আয়ত্ত করতে দুই দিন লাগে, কারো হয়তো দুই সপ্তাহ। তাই দিন না গুনে নিচের বাস্তব মাইলফলকগুলো (milestones) একে একে সম্পন্ন করার লক্ষ্য নিন।',
          },
          {
            kind: 'list',
            items: [
              '**ধাপ ১ (মৌলিক ভিত্তি):** `strict: true` চালু রেখে একটিও `any` ব্যবহার না করে ১০টি ছোট ইউটিলিটি ফাংশন লিখুন, যেখানে খালি অ্যারে, `0`, `undefined` এবং ভুল ইনপুটের টেস্ট থাকবে।',
              '**ধাপ ২ (মডেলিং ও জেনেরিক):** Discriminated Union, `keyof` এবং Utility Type (`Pick`, `Omit`, `Partial`) দিয়ে একটি ছোট ই-কমার্স বা লাইব্রেরির ডেটা মডেল সাজান।',
              '**ধাপ ৩ (ফুল-স্ট্যাক প্রজেক্ট):** বইয়ের সমাধান না দেখে নিজে নিজে Task Manager UI এবং Validated REST API প্রজেক্ট দুটি তৈরি করুন ও সেগুলোর টেস্ট চালান।',
              '**ধাপ ৪ (লাইব্রেরি ও রিভিউ):** নিজের ছোট একটি টাইপড লাইব্রেরি বিল্ড করে অন্য প্রজেক্টে `.tgz` হিসেবে ইনস্টল করে দেখুন `.d.ts` অটোকমপ্লিট ঠিকমতো কাজ করছে কি না।',
            ],
          },
        ],
      },
      {
        id: 'reference-models-and-key-relationships',
        title: 'Quick Reference ১: মডেল রূপান্তর ও জেনেরিক প্রপার্টি অ্যাক্সেস',
        blocks: [
          {
            kind: 'paragraph',
            text: 'প্রতিদিনের কাজে বারবার একই টাইপ নতুন করে না লিখে মূল মডেল থেকে প্রয়োজনীয় টাইপ তৈরি করে নিন। নতুন ডেটা তৈরির ইনপুট থেকে সার্ভারের তৈরি করা `id` বাদ দিতে `Omit<User, "id">`, আংশিক আপডেটের জন্য `Partial<Pick<User, "name" | "email">>` এবং অবজেক্টের যেকোনো প্রপার্টি নিরাপদে পড়ার জন্য `<T, K extends keyof T>` প্যাটার্নটি মনে রাখুন।',
          },
          {
            kind: 'paragraph',
            text: 'আর দুটি খুব কাজের অপারেটর গুলিয়ে ফেলবেন না: `satisfies` মূল মান বা লিটারেল টাইপটি অক্ষুণ্ণ রেখে শুধু যাচাই করে যে সেটি কাঙ্ক্ষিত আকৃতি মেনেছে কি না; অন্যদিকে `as const` পুরো অবজেক্ট বা অ্যারেকে অপরিবর্তনীয় (readonly literal) হিসেবে লক করে দেয়।',
          },
          {
            kind: 'code',
            filename: 'src/model-reference.ts',
            language: 'typescript',
            caption: 'প্রতিদিনের কাজে ব্যবহৃত প্রধান Utility Type ও অপারেটরগুলোর সংক্ষিপ্ত রেফারেন্স।',
            code: `export type User = {
  readonly id: string;
  name: string;
  email?: string;
};
export type CreateUser = Omit<User, 'id'>;
export type EditUser = Partial<Pick<User, 'name' | 'email'>>;
export type UserField = keyof User;

export function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const draft: CreateUser = { name: 'রিমা' };
const user = { id: 'u1', name: 'রিমা' } satisfies User;
const name = getProperty(user, 'name');
const edit: EditUser = { name: 'রিমা আক্তার' };
const modes = ['reading', 'practice'] as const;
export type Mode = (typeof modes)[number];

console.log({ draft, name, edit, firstMode: modes[0] });`,
          },
        ],
      },
      {
        id: 'reference-runtime-boundary-and-results',
        title: 'Quick Reference ২: `unknown` বাউন্ডারি পার্সার এবং `Result` ইউনিয়ন',
        blocks: [
          {
            kind: 'paragraph',
            text: 'বাইরের যেকোনো ডেটা (`JSON.parse`, API রেসপন্স, `localStorage` বা ফর্ম ইনপুট) অ্যাপের ভেতরে ঢোকার মুখে এই প্যাটার্নটি ব্যবহার করুন: ইনপুটকে `unknown` হিসেবে নিন, ধাপে ধাপে টাইপ ও সীমা পরীক্ষা করুন, এবং ফলাফল হিসেবে `{ ok: true, value: T } | { ok: false, error: string }` রিটার্ন করুন। এতে কলার বাধ্য হবে সফল ও ব্যর্থ—উভয় অবস্থাই নিরাপদে সামলাতে।',
          },
          {
            kind: 'code',
            filename: 'src/preference-reference.ts',
            language: 'typescript',
            caption: 'অজানা JSON থেকে নিরাপদ ডোমেইন অবজেক্ট তৈরির আদর্শ রেফারেন্স টেমপ্লেট।',
            code: `export type Preference = { theme: 'light' | 'dark'; fontSize: number };
export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function parsePreference(input: unknown): Result<Preference> {
  if (
    typeof input !== 'object' || input === null || Array.isArray(input) ||
    !('theme' in input) || !('fontSize' in input)
  ) return { ok: false, error: 'Preference object প্রয়োজন' };

  const { theme, fontSize } = input;
  if (theme !== 'light' && theme !== 'dark') {
    return { ok: false, error: 'Theme light অথবা dark হবে' };
  }
  if (
    typeof fontSize !== 'number' || !Number.isInteger(fontSize) ||
    fontSize < 12 || fontSize > 28
  ) return { ok: false, error: 'Font size 12 থেকে 28 হবে' };

  return { ok: true, value: { theme, fontSize } };
}

const input: unknown = JSON.parse('{"theme":"dark","fontSize":18}');
const result = parsePreference(input);
console.log(result.ok ? result.value.theme : result.error);`,
          },
        ],
      },
      {
        id: 'roadmap-interview-and-continuous-practice',
        title: 'ইন্টারভিউতে উত্তর দেওয়ার কৌশল এবং শেখার পরবর্তী যাত্রা',
        blocks: [
          {
            kind: 'paragraph',
            text: 'চাকরির ইন্টারভিউতে যখন প্রশ্ন করা হয়—"কেন `any`-এর বদলে `unknown` ব্যবহার করবেন?" বা "TypeScript থাকলে আবার রানটাইম ভ্যালিডেশন কেন লাগে?"—তখন শুধু বইয়ের সংজ্ঞা বলবেন না। বরং একটি ছোট বাস্তব উদাহরণ দিয়ে বলুন কীভাবে ভুল ডেটা এসে প্রোডাকশনে বাগ তৈরি করতে পারে এবং আপনার টাইপ বা ভ্যালিডেটর কীভাবে সেই বাগটি ঠেকায়।',
          },
          {
            kind: 'list',
            items: [
              '**`any` বনাম `unknown`:** `any` সব ধরনের টাইপচেক বন্ধ করে দেয়, আর `unknown` ব্যবহার করার আগে আপনাকে রানটাইমে টাইপ প্রমাণ (narrowing) করতে বাধ্য করে।',
              '**`readonly` বনাম রানটাইম Immutability:** `readonly` শুধু কম্পাইল সময়ে প্রপার্টি বদলানো আটকায়; রানটাইমে অবজেক্ট লক করতে হলে `Object.freeze` বা নতুন কপি তৈরি করতে হয়।',
              '**Type Check পাস করলেও API কেন ভাঙতে পারে?** কারণ কম্পাইল হওয়ার পর সব টাইপ মুছে যায় (erased)। তাই নেটওয়ার্ক ডেটার জন্য রানটাইম ভ্যালিডেটর এবং ইন্টিগ্রেশন টেস্ট অপরিহার্য।',
            ],
          },
          {
            kind: 'callout',
            title: 'আপনার প্রোগ্রামিং যাত্রা শুভ হোক!',
            text: 'একটি বই শেষ করা মানে দারুণ একটি ভিত্তি তৈরি হওয়া। এবার নিজের প্রজেক্ট তৈরি করুন, অন্যের কোড পড়ুন, অফিসিয়াল ডকুমেন্টেশন ঘাঁটুন এবং প্রতিদিন একটু একটু করে আরও দক্ষ হয়ে উঠুন।',
          },
        ],
      },
    ],
    takeaways: [
      'কতগুলো অধ্যায় পড়েছেন তার চেয়ে আপনি নিজে কয়টি প্রজেক্ট ও টেস্ট লিখে চালিয়েছেন—সেটিই আসল দক্ষতার মাপকাঠি।',
      'Utility type এবং জেনেরিক কোডের ভেতরের সম্পর্ক রক্ষা করে, আর রানটাইম ভ্যালিডেটর বাইরের অজানা ডেটা থেকে অ্যাপকে বাঁচায়।',
      'ইন্টারভিউ এবং বাস্তব কাজে সবসময় "কেন এই টাইপ বা পদ্ধতি বেছে নিলাম"—তার পেছনের বাস্তব যুক্তিটি তুলে ধরুন।',
    ],
    exercise: {
      title: 'শেষ চ্যালেঞ্জ: সম্পূর্ণ নিরাপদ `parseScore` ফাংশন লিখুন',
      description: '`parseScore(input: unknown): ScoreResult` ফাংশনটি সম্পন্ন করুন। ইনপুটটি যদি সংখ্যা না হয় তবে `{ ok: false, error: "not-number" }`, আর যদি সসীম সংখ্যা না হয় কিংবা `0` থেকে `100`-এর বাইরে হয় তবে `{ ok: false, error: "out-of-range" }` রিটার্ন করবে। বৈধ হলে `{ ok: true, value: input }` দেবে (খেয়াল রাখবেন, `0` একটি বৈধ স্কোর!)।',
      language: 'typescript',
      solutionFilename: 'src/score-check.ts',
      starterCode: `export type ScoreResult =
  | { ok: true; value: number }
  | { ok: false; error: 'not-number' | 'out-of-range' };

export function parseScore(input: unknown): ScoreResult {
  // ১. typeof দিয়ে সংখ্যা কি না পরীক্ষা করুন
  // ২. Number.isFinite এবং 0 থেকে 100-এর সীমা পরীক্ষা করুন
}`,
      solution: `export type ScoreResult =
  | { ok: true; value: number }
  | { ok: false; error: 'not-number' | 'out-of-range' };

export function parseScore(input: unknown): ScoreResult {
  if (typeof input !== 'number') return { ok: false, error: 'not-number' };
  if (!Number.isFinite(input) || input < 0 || input > 100) {
    return { ok: false, error: 'out-of-range' };
  }
  return { ok: true, value: input };
}

const zero = parseScore(0);
if (!zero.ok || zero.value !== 0) throw new Error('শূন্য score হারিয়েছে');
const text = parseScore('50');
if (text.ok || text.error !== 'not-number') throw new Error('String গৃহীত হয়েছে');
const large = parseScore(101);
if (large.ok || large.error !== 'out-of-range') throw new Error('Range test ব্যর্থ');
const infinite = parseScore(Infinity);
if (infinite.ok) throw new Error('অসীম score গৃহীত হয়েছে');

console.log('Score: ' + zero.value);`,
      explanation: 'প্রথমে `typeof input !== "number"` দিয়ে স্ট্রিং বা নাল আলাদা করা হয়েছে, তারপর `Number.isFinite` ও রেঞ্জ চেক দিয়ে `NaN`, `Infinity` বা সীমার বাইরের সংখ্যা আটকানো হয়েছে। আর `ok: true` ডিসক্রিমিন্যান্ট ব্যবহার করায় `0` স্কোরটিও কোনো ঝামেলা ছাড়াই সঠিকভাবে কাজ করেছে!',
    },
    quiz: {
      question: 'এই বইটি শেষ করার পর নিজের দক্ষতা প্রমাণ করার সবচেয়ে কার্যকর উপায় কোনটি?',
      options: [
        'TypeScript-এর সবগুলো কীওয়ার্ড মুখস্থ বলা',
        'সব এররে `as any` বসিয়ে বিল্ড পাস করানো',
        'নিজে প্রজেক্ট তৈরি করা, ভুল ইনপুটের টেস্ট লেখা এবং কেন কোন ডিজাইন বেছে নিয়েছেন তা ব্যাখ্যা করতে পারা',
        'শুধু অধ্যায়ের নামগুলো মনে রাখা',
      ],
      answer: 2,
      explanation: 'নিজের হাতে কোড লেখা, প্রান্তিক ও ভুল ইনপুটের টেস্ট করা এবং ডিজাইনের ভালো-মন্দ ব্যাখ্যা করতে পারাই একজন দক্ষ ইঞ্জিনিয়ারের আসল পরিচয়।',
    },
    references: [
      { label: 'TypeScript: Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
      { label: 'TypeScript: Utility Types', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html' },
      { label: 'TypeScript: TSConfig Reference', url: 'https://www.typescriptlang.org/tsconfig/' },
      { label: 'React: Using TypeScript', url: 'https://react.dev/learn/typescript' },
      { label: 'Node.js: TypeScript', url: 'https://nodejs.org/api/typescript.html' },
      { label: 'Vitest: Testing Types', url: 'https://vitest.dev/guide/testing-types.html' },
    ],
  },
];
