// Homepage content, kept apart from the markup so it can move to the
// learning platform's CMS later without touching the components.
import { WA } from '../lib/wa';

export const navLinks = [
  { label: 'Who we teach', to: '/#paths' },
  { label: 'Foundation', to: '/#foundation' },
  { label: 'Programmes', to: '/#programmes' },
  { label: 'How to begin', to: '/#how' },
  { label: 'Quiz', to: '/quizzes' },
  { label: 'Prayer times', to: '/prayer-times' },
];

export const ribbon = [
  'For sisters of every age',
  'For children up to 12',
  'Taught in English and Urdu',
  'From anywhere in the world',
];

export const doors = [
  {
    who: 'For parents',
    icon: 'child',
    title: 'The years before twelve shape a lifetime',
    body: "Your child's first letters of the Quran, first Surah, and first dua by heart can be learned at home, correctly, with a teacher you trust.",
    urdu: 'آپ کے بچے کا قرآن سے پہلا تعلق، محبت اور درست تلفظ کے ساتھ۔',
    points: [
      'Correct Tajweed from the very first letter',
      'Understanding of what they recite',
      'Love of Allah taught before fear',
      'Parents welcome to observe, with regular progress updates',
    ],
    cta: 'Book a trial for my child',
    wa: WA.child,
  },
  {
    who: 'For sisters',
    icon: 'sister',
    featured: true,
    title: 'It is never too late to begin, or to begin again',
    body: 'Whether you learned as a child and lost the flow, never had the chance, or read well and now want to understand, you will be taught with patience and respect.',
    urdu: 'قرآن سیکھنے کے لیے کبھی دیر نہیں ہوتی۔',
    points: [
      'Start from the alphabet or from Tafsir',
      'Classes shaped around family, work and study',
      'Taught by female teachers',
      'Learn in English or in Urdu',
    ],
    cta: 'Book my trial class',
    wa: WA.sister,
  },
  {
    who: 'New to the Quran',
    icon: 'book',
    title: 'You do not need permission to open the Quran',
    body: 'Born Muslim and never studied, recently embraced Islam, or from another faith and simply curious: you are welcome, with no pressure of any kind.',
    urdu: 'قرآن پوری انسانیت کے لیے ہے۔',
    points: [
      'No prior knowledge needed',
      'Meaning explained in plain language',
      'Honest questions get well-sourced answers',
      'Learning is your choice and at your pace',
    ],
    cta: 'Ask us anything',
    wa: WA.newcomer,
  },
];

export const principles = [
  {
    title: 'Every person is sacred',
    body: 'Life, property and honour are inviolable.',
    practice: 'dignity for every student, in every class.',
    arabic: 'إِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ حَرَامٌ عَلَيْكُمْ',
    source: 'Sahih Muslim 1218',
  },
  {
    title: 'No one is above another, except in taqwa',
    body: 'No race, nation or colour holds superiority over another.',
    practice: 'one standard of care for every nationality and background.',
    arabic: 'إِلَّا بِالتَّقْوَى',
    source: 'Musnad Ahmad 23489, and Quran 49:13',
  },
  {
    title: 'Honour and kindness toward women',
    body: 'The people were told to fear Allah in how they treat women.',
    practice: 'a dedicated, respectful space where sisters learn.',
    arabic: 'فَاتَّقُوا اللَّهَ فِي النِّسَاءِ',
    source: 'Sahih Muslim 1218',
  },
  {
    title: 'Justice, not exploitation',
    body: 'Exploitative dealings were abolished and every trust returned.',
    practice: 'honest dealings, with no false promises and no pressure.',
    arabic: 'وَرِبَا الْجَاهِلِيَّةِ مَوْضُوعٌ',
    source: 'Sahih Muslim 1218',
  },
  {
    title: 'Hold firmly to the Book of Allah',
    body: 'The Quran was left as guidance that keeps people from going astray.',
    practice: 'the Quran at the centre, explained through authentic Sunnah.',
    arabic: 'كِتَابَ اللَّهِ',
    source: 'Sahih Muslim 1218',
  },
  {
    title: 'Pass it on',
    body: 'Those who heard were told to carry the message to those who had not.',
    practice: 'every student learns to live it, and to share it.',
    arabic: 'فَلْيُبَلِّغِ الشَّاهِدُ الْغَائِبَ',
    source: 'Sahih al-Bukhari 1739',
  },
];

export const openToAll = [
  { title: 'No sect, no agenda', body: 'We teach from the Quran and authentic Sunnah. We do not set one group against another, and we do not belittle any Muslim.' },
  { title: 'Every background welcome', body: 'Every nationality, culture and language. Muslims of every school, new Muslims, and people of other faiths who wish to learn.' },
  { title: 'Respect for scholarship', body: 'Where recognised schools differ, we explain the difference fairly and refer individual rulings to qualified scholars.' },
];

export const stages = [
  {
    step: 'Stage one',
    name: 'Foundation',
    sub: 'Read correctly',
    courses: [
      { name: 'Basic Qaida with Tajweed', urdu: 'قاعدہ مع تجوید', for: ['kid', 'sis'], body: 'Arabic letters, correct sounds, joining letters, vowel signs and the first rules of Tajweed. The starting point for anyone who has never read Arabic.' },
      { name: 'Nazrah Quran with Tajweed', urdu: 'ناظرہ قرآن مع تجوید', for: ['kid', 'sis'], body: 'Reading the Quran fluently with correct makharij, proper stopping and starting, and the adab of respectful recitation.' },
    ],
  },
  {
    step: 'Stage two',
    name: 'Mastery',
    sub: 'Recite beautifully',
    courses: [
      { name: 'Tajweed-ul-Quran', urdu: 'تجوید القرآن', for: ['kid', 'sis'], kidLabel: 'Older children', body: 'Makharij and sifaat, rules of noon and meem sakinah, madd, qalqalah, ghunnah, tafkheem and tarqeeq, waqf and ibtida, with practical correction of your own recitation.' },
    ],
  },
  {
    step: 'Stage three',
    name: 'Practice',
    sub: 'Worship with knowledge',
    courses: [
      { name: 'Masnoon Duas & Namaz', urdu: 'مسنون دعائیں اور نماز', for: ['kid', 'sis'], body: 'Daily Sunnah supplications, wudu, the method of salah and its recitations, taught with meaning and manners. Differences between recognised schools are explained with respect.' },
    ],
  },
  {
    step: 'Stage four',
    name: 'Understanding',
    sub: 'Live the meaning',
    courses: [
      { name: 'Tarjuma-tul-Quran', urdu: 'ترجمۃ القرآن', for: ['sis'], body: 'The meaning of the verses, key Quranic vocabulary and the core message of each passage, in Urdu or English.' },
      { name: 'Tafsir-ul-Quran', urdu: 'تفسیر القرآن', for: ['sis'], body: 'Explanation of the verses through recognised works of Tafsir, authentic Hadith and reliably established context, with lessons for everyday life.' },
      { name: 'Fahm-ul-Quran', urdu: 'فہم القرآن', for: ['sis'], body: 'The central themes of the Quran: the purpose of life, our relationship with Allah, character, family and justice, applied to modern life.' },
    ],
  },
];

export const cities = [
  ['London', 'Europe/London'],
  ['New York', 'America/New_York'],
  ['Toronto', 'America/Toronto'],
  ['Dubai', 'Asia/Dubai'],
  ['Sydney', 'Australia/Sydney'],
  ['Pakistan', 'Asia/Karachi'],
];

export const steps = [
  { title: 'Say salaam on WhatsApp', body: 'Tell us who is learning: you, your child, or both.' },
  { title: 'Take a free trial class', body: 'A teacher assesses the current level and answers your questions. No obligation.' },
  { title: 'Agree your plan', body: 'Programme, language and a schedule that fits your time zone.' },
  { title: 'Learn and grow', body: 'Regular classes with steady progress in recitation, understanding and practice.' },
];

export const promises = [
  { title: 'Official channels only', body: 'All scheduling and communication goes through official Deeniverse channels, never private contact with children.' },
  { title: 'Your privacy respected', body: "No student's name, photo, voice or progress is published without written consent, and a parent's consent for children." },
  { title: 'Female teachers for sisters', body: 'Sisters learn with female teachers in a dignified, comfortable setting.' },
  { title: 'Parents stay involved', body: "Parents are welcome to sit in on their child's classes and receive progress feedback." },
];

export const faqs = [
  { q: 'Who can study at Deeniverse?', a: 'Women and girls of any age, and children up to 12 years old, from any country.' },
  { q: 'I have never read Arabic. Can I still join?', a: 'Yes. Most beginners start with Basic Qaida with Tajweed, which teaches the letters and their sounds from the very beginning.' },
  { q: 'Which language are classes taught in?', a: 'English or Urdu. You choose at registration, and the Quran is always recited in its original Arabic.' },
  { q: 'Which school of thought do you follow?', a: "We teach the Quran and authentic Sunnah without any sectarian agenda. Where recognised schools differ, we explain the difference with respect. Namaz can be taught according to your family's school of thought." },
  { q: 'Can someone who is not Muslim join?', a: 'Yes. Anyone who sincerely wishes to read or understand the Quran is welcome, with no pressure of any kind.' },
  { q: 'How much are the fees?', a: 'Fees depend on the programme and schedule. Message us on WhatsApp for full details.' },
];
