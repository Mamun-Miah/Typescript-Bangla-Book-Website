import type { PublicationInfo } from './publication';

import notices from './open-source-notices.json';

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  english?: boolean;
};

export const legalReviewedOn = '2026-11-04';

export const openSourceNotices = notices;

export function getPrivacySections(publication: PublicationInfo): LegalSection[] {
  const publisherLabel = publication.publisherName ?? 'Mamun Miah';
  const contactLabel = publication.supportEmail ?? 'mamun.miah.dev@gmail.com';
  return [
    {
      id: 'scope',
      title: 'এই নীতি সম্পর্কে / Scope',
      paragraphs: [
        `এই গোপনীয়তা নীতি (Privacy Policy) "${publication.appName}" অ্যাপের জন্য প্রযোজ্য। নীতিটি সর্বশেষ হালনাগাদ ও পর্যালোচনা করা হয়েছে ${legalReviewedOn} তারিখে। প্রকাশক: ${publisherLabel} (যোগাযোগ: ${contactLabel})।`,
        'এটি বাংলায় TypeScript প্রোগ্রামিং শেখার একটি স্বতন্ত্র অফলাইন শিক্ষামূলক বই ও রিডার অ্যাপ। বইয়ের সব পাঠ, কোড উদাহরণ, অনুশীলন ও কুইজ অ্যাপের ভেতরেই যুক্ত করা আছে এবং ইন্টারনেট ছাড়াই পড়া যায়। নিচে অ্যাপের স্থানীয় ডেটা সংরক্ষণ ও ব্যবহারের নিয়ম স্পষ্টভাবে তুলে ধরা হয়েছে।',
      ],
    },
    {
      id: 'local-data',
      title: 'ডিভাইসে সংরক্ষিত স্থানীয় তথ্য / Local Reading Data',
      paragraphs: [
        'আপনার পড়ার সুবিধার জন্য অ্যাপটি আপনার ডিভাইসের স্থানীয় স্টোরেজে (AsyncStorage) সম্পন্ন করা পাঠের তালিকা, বুকমার্ক, সর্বশেষ পড়া পাঠ এবং প্রতিটি পাঠের স্ক্রল অবস্থান সংরক্ষণ করে। এছাড়া আপনার পছন্দের থিম (লাইট/ডার্ক/সিস্টেম), ফন্ট, লেখার আকার, জুম এবং লাইন স্পেসিংয়ের সেটিংসও আপনার ডিভাইসেই থাকে।',
        'অ্যাপটি ওয়েব ব্রাউজারে ব্যবহার করলে একই তথ্য শুধু সেই ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে। এই তথ্য কোনো অনলাইন অ্যাকাউন্ট বা ক্লাউড সার্ভারে সিঙ্ক করা হয় না।',
      ],
    },
    {
      id: 'transient-input',
      title: 'সার্চ ও কুইজ / Search And Quiz Inputs',
      paragraphs: [
        'পাঠ খোঁজার জন্য সার্চ বক্সে যা লেখেন এবং কুইজে যে উত্তর বেছে নেন, তা কেবল বর্তমান সেশনের মেমরিতে সাময়িকভাবে থাকে। এসব ইনপুট স্থায়ীভাবে কোথাও সংরক্ষণ করা হয় না এবং কোনো সার্ভারে পাঠানো হয় না। শুধুমাত্র আপনি নিজে কোনো পাঠ "সম্পন্ন" বা "বুকমার্ক" করলে তা ডিভাইসের স্থানীয় স্টোরেজে জমা থাকে।',
      ],
    },
    {
      id: 'no-collection',
      title: 'ব্যক্তিগত তথ্য সংগ্রহ বা শেয়ার না করা / No Data Collection Or Sharing',
      paragraphs: [
        'এই অ্যাপ ব্যবহারের জন্য কোনো ইউজার অ্যাকাউন্ট, রেজিস্ট্রেশন বা লগইন প্রয়োজন হয় না। অ্যাপে কোনো বিজ্ঞাপন (Ads), বিজ্ঞাপন আইডি (Advertising ID), অ্যানালিটিক্স ট্র্যাকার, ক্র্যাশ ট্র্যাকিং SDK বা ইন-অ্যাপ পেমেন্ট নেই।',
        'ডেভেলপার বা প্রকাশকের কোনো সার্ভারে আপনার ব্যক্তিগত তথ্য, ডিভাইস আইডি, লোকেশন, কন্টাক্টস কিংবা পড়ার ইতিহাস সংগ্রহ বা পাঠানো হয় না। আমরা কোনো ব্যবহারকারীর তথ্য বিক্রি করি না বা তৃতীয় পক্ষের সাথে শেয়ার করি না।',
      ],
    },
    {
      id: 'clipboard',
      title: 'কোড কপি ও ক্লিপবোর্ড / Clipboard Usage',
      paragraphs: [
        'পাঠের কোনো কোড উদাহরণের "কপি" বোতামে চাপলে শুধুমাত্র সেই কোডটুকু আপনার ডিভাইসের সিস্টেম ক্লিপবোর্ডে কপি হয়, যাতে আপনি নিজের কোড এডিটরে পেস্ট করে অনুশীলন করতে পারেন। অ্যাপটি কখনোই আপনার ক্লিপবোর্ডে আগে থেকে থাকা লেখা পড়ে না বা সংগ্রহ করে না।',
      ],
    },
    {
      id: 'external-links',
      title: 'বাইরের লিংক / External Websites',
      paragraphs: [
        'প্রতিটি পাঠের শেষে অফিসিয়াল ডকুমেন্টেশন (যেমন TypeScript Handbook, MDN, React বা Node.js ডকস) এবং TypeScript Playground-এর রেফারেন্স লিংক রয়েছে। আপনি নিজে কোনো লিংকে চাপলে সেটি আপনার ডিভাইসের ডিফল্ট ব্রাউজারে খোলে। অ্যাপটি এসব লিংকে কোনো ট্র্যাকিং বা ব্যক্তিগত তথ্য যোগ করে না।',
        'বাইরের ওয়েবসাইটগুলো ব্যবহারের সময় আপনার ব্রাউজার ও সংশ্লিষ্ট ওয়েবসাইট তাদের নিজস্ব গোপনীয়তা নীতি অনুযায়ী IP ঠিকানা বা কুকি ব্যবহার করতে পারে।',
      ],
    },
    {
      id: 'support-messages',
      title: 'সহায়তা ও যোগাযোগ / Support Contact',
      paragraphs: [
        `আপনি যদি নিজের ইচ্ছায় ইমেইল অ্যাপের মাধ্যমে আমাদের সহায়তা ঠিকানায় (${contactLabel}) বার্তা পাঠান, তবে আপনার পাঠানো ইমেইল ঠিকানা ও বার্তার তথ্য কেবল আপনার প্রশ্নের উত্তর দেওয়া এবং অ্যাপের মানোন্নয়নের কাজে ব্যবহার করা হবে। সহায়তা ইমেইলে কোনো পাসওয়ার্ড বা সংবেদনশীল ব্যক্তিগত তথ্য না পাঠানোর অনুরোধ করা হচ্ছে।`,
      ],
    },
    {
      id: 'retention-and-reset',
      title: 'তথ্য সংরক্ষণ ও মুছে ফেলা / Data Retention And Deletion',
      paragraphs: [
        'আপনার পড়ার অগ্রগতি ও সেটিংস আপনার ডিভাইসেই থাকে যতক্ষণ না আপনি তা রিসেট করেন বা অ্যাপটি আনইনস্টল করেন। আপনি যেকোনো সময় অ্যাপের "অ্যাপের তথ্য / About" পাতায় গিয়ে "স্থানীয় তথ্য মুছুন / Reset Local Data" বোতামে চেপে ও নিশ্চিত করে এক ক্লিকেই সব বুকমার্ক, অগ্রগতি ও সেটিংস মুছে ফেলতে পারেন।',
        'Android রিলিজ কনফিগারেশনে allowBackup="false" দিয়ে ক্লাউড ব্যাকআপ বন্ধ করা হয়েছে এবং ডেটা এক্সক্লুশন রুলস দিয়ে অ্যাপের ব্যক্তিগত ফাইল, ডেটাবেস ও সেটিংস OS ব্যাকআপ ও ডিভাইস-ট্রান্সফার থেকে বাদ দেওয়ার ব্যবস্থা রাখা হয়েছে। এটি সব ডিভাইস প্রস্তুতকারক (OEM), অপারেটিং সিস্টেম বা মাইগ্রেশন পদ্ধতির আচরণের নিশ্চয়তা নয়।',
        'আগের কোনো ব্যাকআপ বা অ্যাপের বাইরে রাখা কপি থাকলে স্থানীয় তথ্য রিসেট করা বা অ্যাপ আনইনস্টল করা সেসব কপি মুছে দেয় না। সেগুলো নিয়ন্ত্রণ বা মুছতে সংশ্লিষ্ট ডিভাইস, ব্যাকআপ বা ক্লাউড সেবার নিজস্ব ব্যবস্থা ব্যবহার করতে হবে।',
      ],
    },
    {
      id: 'security',
      title: 'স্থানীয় স্টোরেজের নিরাপত্তা / Storage Security',
      paragraphs: [
        'ডিভাইসে সংরক্ষিত তথ্যগুলো কেবল সাধারণ পড়ার অগ্রগতি ও থিম/ফন্ট পছন্দ—এখানে কোনো পাসওয়ার্ড, আর্থিক তথ্য বা সংবেদনশীল ব্যক্তিগত ডেটা রাখা হয় না। নেটিভ প্ল্যাটফর্মে অপারেটিং সিস্টেমের স্ট্যান্ডার্ড অ্যাপ স্যান্ডবক্স এই স্টোরেজকে অন্য অ্যাপ থেকে আলাদা রাখে।',
      ],
    },
    {
      id: 'audience',
      title: 'লক্ষ্য পাঠক ও শিশুদের গোপনীয়তা / Target Audience And Children',
      paragraphs: [
        `এই প্রোগ্রামিং শেখার অ্যাপটি ১৩ বছর বা তার বেশি বয়সী (${publication.targetAudience ?? '13+'}) শিক্ষার্থী ও ডেভেলপারদের জন্য তৈরি। অ্যাপটি ১৩ বছরের কম বয়সী শিশুদের লক্ষ্য করে তৈরি নয় এবং কারো কাছ থেকেই কোনো ব্যক্তিগত তথ্য সংগ্রহ করে না।`,
      ],
    },
    {
      id: 'public-policy',
      title: 'নীতির প্রাপ্যতা ও পরিবর্তন / Policy Availability And Updates',
      paragraphs: [
        'এই গোপনীয়তা নীতি অ্যাপের ভেতরে অফলাইনে এবং লগইন ছাড়াই যেকোনো সময় পড়া যায়। পাশাপাশি নিচে দেওয়া পাবলিক HTTPS লিংকেও নীতিটি অনলাইনে প্রকাশিত রয়েছে। ভবিষ্যতে অ্যাপের ডেটা ব্যবহারের নিয়মে কোনো পরিবর্তন হলে এই পাতা এবং পাবলিক লিংক হালনাগাদ করা হবে।',
      ],
    },
    {
      id: 'english-summary',
      title: 'English Privacy Policy',
      english: true,
      paragraphs: [
        `${publication.appName} is an independent offline educational book and reader app for learning TypeScript in Bangla. Last reviewed on ${legalReviewedOn}. Publisher: ${publisherLabel} (Contact: ${contactLabel}).`,
        'Data Stored Locally: To support your learning experience, the app stores completed lesson IDs, bookmarks, the last opened lesson, scroll positions, and reading appearance settings (theme mode, font family, font size, zoom, and line spacing) locally on your device using AsyncStorage (or browser localStorage on the web). Search queries and selected quiz options remain in memory only during your active session.',
        'No Personal Data Collection or Sharing: The app requires no account or login, and contains no advertising SDKs, analytics trackers, Advertising ID permissions, or in-app purchases. No personal information or reading activity is transmitted to the developer or shared with third parties.',
        'Clipboard & External Links: Tapping the copy button on a code block writes only that bundled code snippet to your system clipboard; the app never reads your clipboard. Tapping external documentation links, TypeScript Playground links, or the support email link opens your external browser or email client under their respective privacy policies.',
        'Backup & Transfer: The Android release is configured with allowBackup="false" and exclusion rules for private files, databases and preferences in OS cloud backup and device transfer. These settings are not a guarantee for every OEM, OS version or migration mechanism. Resetting local data or uninstalling does not delete existing backup copies or copies outside the app; manage those through the relevant device or backup service.',
        `Data Deletion & Audience: You can delete locally saved reading progress, bookmarks, and preferences from the in-app "About" screen using the "Reset Local Data" button. Uninstalling the native app removes its local storage, subject to the backup and transfer limitations above. This app is intended for programming learners aged ${publication.targetAudience ?? '13+'} and does not target or collect data from children under 13.`,
      ],
    },
  ];
}

export function getTermsSections(publication: PublicationInfo): LegalSection[] {
  const publisherLabel = publication.publisherName ?? 'Mamun Miah';
  const contactLabel = publication.supportEmail ?? 'mamun.miah.dev@gmail.com';
  return [
    {
      id: 'independent-learning',
      title: 'স্বতন্ত্র শিক্ষামূলক বই / Independent Educational App',
      paragraphs: [
        `"${publication.appName}" বাংলায় TypeScript শেখার একটি স্বতন্ত্র শিক্ষামূলক অ্যাপ (প্রকাশক: ${publisherLabel}, পর্যালোচনার তারিখ: ${legalReviewedOn})। এটি Microsoft বা TypeScript টিমের অফিসিয়াল অ্যাপ নয় এবং তাদের কোনো স্পনসরশিপ বা সার্টিফিকেশন দাবি করে না। সংশ্লিষ্ট সকল নাম ও ট্রেডমার্ক তাদের নিজ নিজ স্বত্বাধিকারীর।`,
      ],
    },
    {
      id: 'educational-examples',
      title: 'উদাহরণ ও কোডের ব্যবহার / Educational Examples',
      paragraphs: [
        'বইয়ের প্রতিটি পাঠ, কোড উদাহরণ, অনুশীলন ও প্রজেক্ট সহজভাবে প্রোগ্রামিং শেখানোর উদ্দেশ্যে তৈরি করা হয়েছে। বাস্তব প্রোডাকশন সিস্টেমে ব্যবহারের আগে নিজের প্রয়োজন অনুযায়ী কোড পরীক্ষা, অথেনটিকেশন ও নিরাপত্তা যাচাই করে নিন।',
      ],
    },
    {
      id: 'free-local-reader',
      title: 'অ্যাপের ব্যবহার ও স্থানীয় ডেটা / App Usage And Local Data',
      paragraphs: [
        'অ্যাপে কোনো অ্যাকাউন্ট খোলা, পেইড সাবস্ক্রিপশন বা ইন-অ্যাপ পেমেন্ট নেই। সব পাঠ অফলাইনে পড়া যায়। শুধু বাইরের রেফারেন্স লিংক বা ইমেইল অ্যাপ খুলতে ইন্টারনেট সংযোগ প্রয়োজন হতে পারে।',
        'আপনার পড়ার অগ্রগতি ও ফন্ট/থিম সেটিংস আপনার ডিভাইসে থাকে, যা আপনি যেকোনো সময় "অ্যাপের তথ্য / About" পাতা থেকে মুছে ফেলতে পারেন।',
      ],
    },
    {
      id: 'licenses-and-credit',
      title: 'লাইসেন্স ও কপিরাইট স্বীকৃতি / Licenses And Attribution',
      paragraphs: [
        'অ্যাপে ব্যবহৃত ওপেন সোর্স সফটওয়্যার ও ফন্টের (Manrope, Noto Sans Bengali, Noto Serif Bengali) কপিরাইট ও লাইসেন্স নোটিস "লাইসেন্স ও স্বীকৃতি / Licenses" পাতায় হুবহু সংযুক্ত আছে। সফটওয়্যার বা ফন্ট পুনর্বিতরণের ক্ষেত্রে সংশ্লিষ্ট MIT এবং SIL Open Font License (OFL)-এর শর্তাবলি প্রযোজ্য হবে।',
      ],
    },
    {
      id: 'external-services',
      title: 'বাইরের ওয়েবসাইট ও সেবা / External Services',
      paragraphs: [
        'অফিসিয়াল ডকুমেন্টেশন, TypeScript Playground এবং ইমেইল সেবা নিজ নিজ প্রতিষ্ঠানের শর্তাবলি ও গোপনীয়তা নীতির অধীনে পরিচালিত হয়।',
      ],
    },
    {
      id: 'limits-and-contact',
      title: 'যোগাযোগ / Contact',
      paragraphs: [
        `বইয়ের কোনো পাঠে ভুল চোখে পড়লে বা অ্যাপ সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করতে পারেন: ${contactLabel}।`,
      ],
    },
    {
      id: 'english-summary',
      title: 'English Terms Summary',
      english: true,
      paragraphs: [
        `${publication.appName} is an independent educational reader published by ${publisherLabel} and is not affiliated with or endorsed by Microsoft. Code examples and projects are provided for educational purposes; always review and test code before production use. All bundled open-source software and font notices are available on the Licenses page. For support or feedback, contact ${contactLabel}.`,
      ],
    },
  ];
}
