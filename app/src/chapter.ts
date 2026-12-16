// Chapter 1. `from` is the ID of the ILM bank question each one is based on.
// Pictures, stories and puzzles are new; only the skill (and usually the amount) is kept.
export type Lang = 'en' | 'ur';
export type Say = Record<Lang, string>;
export type Art = 'mango' | 'orange' | 'apple' | 'pomegranate' | 'butterfly' | 'fish' | 'balloon' | 'star' | 'turtle' | 'bird' | 'frog' | 'kite' | 'rabbit' | 'marble';
export type Deco = 'missed-one' | 'odd-colour' | 'lily-pad' | 'two-ticks' | 'carrot';
type Base = { from: number; ask: Say; answers: number[]; why: Say };
export type Q = Base & (
  | { kind: 'count'; art: Art[]; n: number; scatter?: boolean; deco?: Deco; pen?: boolean }
  | { kind: 'hands'; hands: number[] }
  | { kind: 'dice'; dice: number[]; faces: number[] }
  | { kind: 'cards'; cards: number[] }
  | { kind: 'strips'; frame?: boolean; a: number; b?: number; size: number }
  | { kind: 'chart'; cells: number[][]; blanks: number[]; hex?: boolean }
  | { kind: 'honey'; start: number; path: number[]; hide: number[] }
  | { kind: 'hop'; start: number; add: number }
);
export type Theme = 'orchard' | 'pond' | 'fair' | 'hills' | 'snow' | 'bees' | 'night' | 'rail';
export type Lesson = { id: string; theme: Theme; title: Say; goal: Say; qs: Q[] };

const s = (en: string, ur: string): Say => ({ en, ur });
const there = (n: number, en: string, ur: string) => s(`There are ${n} ${en}.`, `یہاں ${n} ${ur} ہیں۔`);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const count = (from: number, art: Art[], n: number, en: string, ur: string, fem = false, scatter = true): Q => ({
  from, kind: 'count', art, n, scatter, answers: [n], ask: s(`How many ${en} are there?`, `یہاں ${fem ? 'کتنی' : 'کتنے'} ${ur} ہیں؟`), why: there(n, en, ur),
});
const strips = (from: number, a: number, size: number, frame = false): Q => ({
  from, kind: 'strips', a, size, frame, answers: [a], ask: s('How many beads are there?', 'یہاں کتنے موتی ہیں؟'),
  why: a < 10 ? s(`The box holds 10. ${10 - a} ${10 - a === 1 ? 'place is' : 'places are'} empty, so there are ${a}.`, `خانے 10 ہیں۔ ${10 - a} خالی ہیں، اس لیے موتی ${a} ہیں۔`)
    : s(`${Math.floor(a / 10)} full ${a < 20 ? 'ten' : 'tens'}${a % 10 ? ` and ${a % 10} more` : ''} make ${a}.`, `${Math.floor(a / 10)} پوری دہائی${a % 10 ? ` اور ${a % 10} مزید` : ''}، کل ${a}۔`),
});
const two = (from: number, a: number, b: number, size: number, frame = false): Q => ({
  from, kind: 'strips', a, b, size, frame, answers: [a, b], ask: s('How many beads of each colour?', 'ہر رنگ کے کتنے موتی ہیں؟'), why: s(`${a} pink and ${b} blue make ${a + b}.`, `${a} گلابی اور ${b} نیلے، کل ${a + b}۔`),
});
const chart = (from: number, cells: number[][], blanks: number[], hex = false, tens = false): Q => ({
  from, kind: 'chart', cells, blanks, hex, answers: blanks, ask: tens ? s('Count by tens. Fill in the missing numbers.', 'دس دس کر کے گنیں۔ خالی خانے بھریں۔') : s('Fill in the missing numbers.', 'خالی خانوں میں عدد لکھیں۔'),
  why: tens ? s('Each number is 10 more than the one before.', 'ہر عدد پچھلے سے 10 زیادہ ہے۔') : cells.length > 1 ? s('One step right is 1 more. One step down is 10 more.', 'دائیں جائیں تو 1 زیادہ، نیچے جائیں تو 10 زیادہ۔') : s('Each number is 1 more than the one before.', 'ہر عدد پچھلے سے 1 زیادہ ہے۔'),
});
const honey = (from: number, start: number, path: number[], hide: number[]): Q => ({
  from, kind: 'honey', start, path, hide, answers: hide.map((c) => start + path.indexOf(c)),
  ask: s(`Help the bee fly from ${start} to ${start + 9}. Each next number must touch.`, `مکھی کو ${start} سے ${start + 9} تک لے جائیں۔ اگلا عدد ساتھ والے خانے میں ہو۔`),
  why: s(`Follow the path: ${start}, ${start + 1}, ${start + 2}… up to ${start + 9}.`, `راستہ دیکھیں: ${start}، ${start + 1}، ${start + 2}… ${start + 9} تک۔`),
});
const hands = (from: number, h: number[]): Q => {
  const t = h.reduce((a, b) => a + b, 0);
  return { from, kind: 'hands', hands: h, answers: [t], ask: s('How many fingers are up?', 'کتنی انگلیاں کھڑی ہیں؟'), why: h.length > 1 ? s(`${h[0]} and ${h[1]} make ${t}.`, `${h[0]} اور ${h[1]}، کل ${t}۔`) : s(`${t} fingers are up.`, `${t} انگلیاں کھڑی ہیں۔`) };
};
const hop = (from: number, start: number, add: number): Q => ({
  from, kind: 'hop', start, add, answers: [start + add], ask: s(`The frog is on ${start}. It hops ${add} more. Where does it land?`, `مینڈک ${start} پر ہے۔ وہ ${add} بار آگے کودتا ہے۔ کہاں پہنچے گا؟`), why: s(`${start} + ${add} = ${start + add}`, `${start} + ${add} = ${start + add}`),
});
const dice = [3, 5, 6, 3, 4, 5, 6, 3, 5, 4, 5];

export const LESSONS: Lesson[] = [
  { id: 'one', theme: 'orchard', title: s('Count one by one', 'ایک ایک کر کے گنیں'), goal: s('You can count up to 19 things!', 'آپ 19 چیزیں گن سکتے ہیں!'), qs: [
    count(11198, ['mango'], 14, 'mangoes', 'آم', false, false),
    count(11199, ['butterfly'], 15, 'butterflies', 'تتلیاں', true),
    count(11197, ['fish'], 16, 'fish', 'مچھلیاں', true),
    count(11188, ['balloon'], 17, 'balloons', 'غبارے'),
    count(11196, ['star'], 18, 'stars', 'ستارے'),
    count(11195, ['orange', 'apple', 'pomegranate', 'mango'], 19, 'fruits', 'پھل'),
  ] },
  { id: 'more', theme: 'pond', title: s('One more, one less', 'ایک زیادہ، ایک کم'), goal: s('You can find one more and one less!', 'آپ ایک زیادہ اور ایک کم بتا سکتے ہیں!'), qs: [
    { from: 11200, kind: 'count', art: ['turtle'], n: 15, scatter: true, deco: 'missed-one', answers: [15], ask: s('Ayesha circled 14 turtles, but she missed one. How many turtles are there?', 'عائشہ نے 14 کچھوؤں پر دائرہ لگایا، مگر ایک رہ گیا۔ کل کتنے کچھوے ہیں؟'), why: s('14 and one more is 15.', '14 اور ایک مزید، کل 15۔') },
    { from: 11201, kind: 'count', art: ['bird'], n: 17, scatter: true, deco: 'odd-colour', answers: [16], ask: s('There are 17 birds. One is red. How many are blue?', 'یہاں 17 پرندے ہیں۔ ایک سرخ ہے۔ نیلے کتنے ہیں؟'), why: s('One less than 17 is 16.', '17 سے ایک کم 16 ہے۔') },
    { from: 11202, kind: 'count', art: ['frog'], n: 15, scatter: true, deco: 'lily-pad', answers: [14], ask: s('There are 15 frogs. One frog has no leaf to sit on. How many leaves are there?', 'یہاں 15 مینڈک ہیں۔ ایک کے پاس بیٹھنے کو پتا نہیں۔ پتے کتنے ہیں؟'), why: s('One less than 15 is 14.', '15 سے ایک کم 14 ہے۔') },
    { from: 11352, kind: 'count', art: ['kite'], n: 15, scatter: true, deco: 'two-ticks', answers: [15], ask: s('Ali made 16 ticks, but he ticked one kite twice. How many kites are there?', 'علی نے 16 نشان لگائے، مگر ایک پتنگ پر دو بار لگا دیا۔ پتنگیں کتنی ہیں؟'), why: s('One less than 16 is 15.', '16 سے ایک کم 15 ہے۔') },
    { from: 11353, kind: 'count', art: ['rabbit'], n: 19, scatter: true, deco: 'carrot', answers: [18], ask: s('There are 19 rabbits. Only one has no carrot. How many carrots are there?', 'یہاں 19 خرگوش ہیں۔ صرف ایک کے پاس گاجر نہیں۔ گاجریں کتنی ہیں؟'), why: s('One less than 19 is 18.', '19 سے ایک کم 18 ہے۔') },
  ] },
  { id: 'groups', theme: 'fair', title: s('Small groups', 'چھوٹے گروہ'), goal: s('You can see small groups quickly!', 'آپ چھوٹے گروہ جلدی پہچان لیتے ہیں!'), qs: [
    hands(11357, [4]), hands(11359, [5, 2]), hands(11362, [4, 3]), hands(11361, [5, 4]),
    { from: 11363, kind: 'cards', cards: [4, 7, 5, 9], answers: [4, 7, 5, 9], ask: s('How many flowers are on each card?', 'ہر کارڈ پر کتنے پھول ہیں؟'), why: s('Look for small groups, then add them.', 'چھوٹے گروہ دیکھیں، پھر انہیں ملائیں۔') },
    { from: 11354, kind: 'dice', dice, faces: [3, 4, 5, 6], answers: [3, 4, 5, 6].map((f) => dice.filter((d) => d === f).length), ask: s('How many of each dice can you find?', 'ہر طرح کے کتنے پانسے ہیں؟'), why: s('Count one kind at a time.', 'ایک وقت میں ایک ہی قسم گنیں۔') },
  ] },
  { id: 'ten', theme: 'hills', title: s('Friends of ten', 'دس کے ساتھی'), goal: s('You can use tens to count!', 'آپ دس کی مدد سے گن سکتے ہیں!'), qs: [
    strips(11367, 8, 10, true), two(11369, 7, 3, 10, true), strips(11374, 6, 10), two(11378, 4, 6, 10), strips(11375, 13, 20), two(11380, 12, 8, 20),
  ] },
  { id: 'chart', theme: 'snow', title: s('Number chart', 'عددوں کا چارٹ'), goal: s('You know your way around 100!', 'آپ 100 تک کے عدد جانتے ہیں!'), qs: [
    chart(11383, [range(21, 30)], [23, 25, 29]),
    chart(11519, [range(40, 49)], [41, 44, 45, 48], true),
    chart(11387, [range(22, 25), range(32, 35), range(42, 45)], [33, 44]),
    chart(11386, [range(47, 50), range(57, 60), range(67, 70)], [49, 58, 60, 68]),
    chart(11385, [range(91, 100)], [92, 94, 95, 99]),
    chart(11521, [range(1, 10).map((x) => x * 10)], [30, 40, 60, 80, 90], true, true),
  ] },
  { id: 'honey', theme: 'bees', title: s('Bee paths', 'مکھی کا راستہ'), goal: s('You solved every bee path!', 'آپ نے مکھی کے سب راستے بنا لیے!'), qs: [
    honey(11522, 40, [3, 0, 1, 2, 6, 9, 8, 7, 4, 5], [3, 4, 5]),
    honey(11523, 90, [7, 3, 4, 5, 8, 9, 6, 2, 1, 0], [3, 5, 9, 2]),
    honey(11524, 80, [1, 4, 0, 3, 7, 8, 5, 2, 6, 9], [0, 3, 7, 8, 9]),
    honey(11525, 74, [4, 7, 3, 0, 1, 5, 8, 9, 6, 2], [7, 3, 0, 9, 6, 2]),
    honey(11532, 16, [9, 6, 2, 1, 4, 5, 8, 7, 3, 0], [9, 6, 2, 1, 8, 7]),
  ] },
  { id: 'big', theme: 'night', title: s('Big counts', 'بڑی گنتی'), goal: s('You can count big groups by tens!', 'آپ دس دس کر کے بڑی گنتی کر سکتے ہیں!'), qs: [
    strips(11609, 20, 20), strips(11612, 31, 40), strips(11610, 50, 50), strips(11611, 70, 70), two(11613, 50, 27, 80), two(11614, 54, 16, 70),
  ] },
  { id: 'mix', theme: 'rail', title: s('Counting mix', 'ملی جلی گنتی'), goal: s('You finished the counting chapter!', 'آپ نے گنتی کا باب مکمل کر لیا!'), qs: [
    strips(11653, 52, 60), hop(12150, 17, 2), two(11655, 26, 26, 60),
    { from: 11659, kind: 'count', art: ['marble'], n: 16, scatter: true, pen: true, answers: [5], ask: s('Use the pen to circle groups of 3. How many groups can you make?', 'قلم سے تین تین کے گروہ بنائیں۔ کتنے گروہ بنے؟'), why: s('5 groups of 3, and 1 marble is left.', 'تین تین کے 5 گروہ، اور 1 کنچا بچ گیا۔') },
    hop(12150, 17, 4),
    { ...strips(11660, 104, 110), answers: [4], ask: s('There are more than 100 beads. How many more than 100?', 'موتی 100 سے زیادہ ہیں۔ 100 سے کتنے زیادہ ہیں؟'), why: s('10 full tens make 100. Then 4 more.', '10 پوری دہائیاں 100 ہیں۔ پھر 4 مزید۔') },
  ] },
];
export const starsFor = (firstTry: number, total: number) => (firstTry === total ? 3 : firstTry >= total * 0.6 ? 2 : 1);

export const T = {
  en: {
    chapter: 'Chapter 1', name: 'Counting', check: 'Check', next: 'Next', again: 'Try again', map: 'Map', replay: 'Play again', nextStop: 'Next lesson',
    praise: ['Well done!', 'Brilliant!', 'You got it!', 'Super counting!', 'Wonderful!'],
    hint: { count: 'Circle each one with the pen, or tap it. The numbers will help you.', hands: 'Tap each finger to count it.', dice: 'Find one kind first. Circle or tap each one.', cards: 'Tap the card you want, then count its flowers.', frame: 'A full row is 5. The whole box is 10.', strips: 'A full row is 10. Tap a row to count it.', chart: 'Say the numbers out loud in order.', honey: 'Find two numbers you know. What goes between them?', hop: 'Tap the frog to make it hop.', pen: 'Circle 3 marbles, then 3 more.' },
    close: 'So close! Check it once more.', some: 'Good try! The green ones are right.', look: 'Let’s look at it together.', first: (a: number, b: number) => `${a} of ${b} right on the first try`,
    noVoice: 'This device has no English voice.', listen: 'Listen', sound: 'Sound', del: 'Delete', back: 'Back to the map', stars: 'stars', pink: 'Pink', blue: 'Blue', level: 'Level', medals: 'Medals', left: 'Move left', right: 'Move right', medal: 'Counting champion!',
    hand: 'Tap', penT: 'Pen', marker: 'Highlighter', eraser: 'Eraser', undo: 'Undo', clear: 'Clear drawing', paper: 'Change paper', colour: 'Colour', tools: 'Drawing tools',
  },
  ur: {
    chapter: 'باب 1', name: 'گنتی', check: 'جواب دیکھیں', next: 'آگے', again: 'دوبارہ کوشش', map: 'نقشہ', replay: 'دوبارہ کھیلیں', nextStop: 'اگلا سبق',
    praise: ['شاباش!', 'بہت خوب!', 'بالکل درست!', 'زبردست!', 'کمال کر دیا!'],
    hint: { count: 'ہر ایک پر قلم سے دائرہ لگائیں یا اسے چھوئیں، اور گنیں۔', hands: 'ہر انگلی کو چھو کر گنیں۔', dice: 'پہلے ایک قسم ڈھونڈیں، پھر دائرہ لگائیں یا چھوئیں۔', cards: 'کارڈ چنیں، پھر پھول گنیں۔', frame: 'پوری قطار 5 ہے۔ پورا ڈبہ 10 ہے۔', strips: 'پوری قطار 10 ہے۔ قطار کو چھوئیں۔', chart: 'عدد ترتیب سے بول کر پڑھیں۔', honey: 'دو معلوم عدد دیکھیں۔ ان کے بیچ کیا آئے گا؟', hop: 'مینڈک کو چھوئیں، وہ کودے گا۔', pen: '3 کنچوں پر دائرہ لگائیں، پھر 3 اور۔' },
    close: 'بہت قریب! ایک بار پھر دیکھیں۔', some: 'اچھی کوشش! سبز والے درست ہیں۔', look: 'آئیں مل کر دیکھتے ہیں۔', first: (a: number, b: number) => `${b} میں سے ${a} پہلی بار میں درست`,
    noVoice: 'اس ڈیوائس میں اردو آواز موجود نہیں۔', listen: 'سنیں', sound: 'آواز', del: 'مٹائیں', back: 'نقشے پر واپس', stars: 'ستارے', pink: 'گلابی', blue: 'نیلے', level: 'لیول', medals: 'تمغے', left: 'بائیں جائیں', right: 'دائیں جائیں', medal: 'گنتی کے چیمپئن!',
    hand: 'چھوئیں', penT: 'قلم', marker: 'ہائی لائٹر', eraser: 'ربڑ', undo: 'واپس', clear: 'سب مٹائیں', paper: 'کاغذ بدلیں', colour: 'رنگ', tools: 'ڈرائنگ',
  },
};
