import { Locale } from '../i18n/types';
import { BiographyDataset, FactMatch } from '../types/biography';

const STOP_WORDS = new Set([
  // English
  'a', 'an', 'and', 'are', 'about', 'bekzat', 'did', 'do', 'does', 'for',
  'from', 'get', 'go', 'have', 'he', 'his', 'how', 'in', 'is', 'it',
  'kalenuly', 'me', 'of', 'on', 'or', 'tell', 'the', 'to', 'up', 'what',
  'when', 'where', 'which', 'who', 'why', 'with',
  // Russian
  'и', 'в', 'во', 'на', 'о', 'об', 'с', 'со', 'к', 'ко', 'по', 'из', 'за',
  'что', 'где', 'как', 'кто', 'он', 'его', 'у', 'ли', 'не', 'да', 'для',
  'про', 'бекзат', 'бекзата', 'бекзате', 'каленулы', 'какие', 'какой',
  // Kazakh
  'және', 'мен', 'бен', 'пен', 'ол', 'оның', 'қай', 'не', 'кім', 'қалай',
  'қандай', 'туралы', 'үшін', 'бекзат', 'бекзаттың', 'қаленұлы', 'ма', 'ме',
]);

const ENTITY_ALIASES: ReadonlyArray<readonly [RegExp, string]> = [
  [/қбту|кбту/giu, 'kbtu'],
  [/нзм|ниш/giu, 'nis'],
  [/қызылорда|кызылорда|クズロルダ/giu, 'kyzylorda'],
  [/алматы|アルマトイ/giu, 'almaty'],
  [/аниме|アニメ/giu, 'anime'],
  [/манга|漫画/giu, 'manga'],
  [/музыка|音楽/giu, 'music'],
  [/хобби|趣味/giu, 'hobby'],
  [/мото|девиз|ұстаным|モットー/giu, 'motto'],
];

const CJK_REGEX = /[\u3040-\u30ff\u4e00-\u9fff]{2,}/g;

function normalizeLatinStem(word: string): string {
  if (!/^[a-z]+$/.test(word)) {
    return word;
  }
  if (word.length > 5 && word.endsWith('ing')) {
    return word.slice(0, -3);
  }
  if (word.length > 4 && word.endsWith('ies')) {
    return `${word.slice(0, -3)}y`;
  }
  if (word.length > 4 && word.endsWith('es')) {
    return word.slice(0, -2);
  }
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss') && word !== 'nis') {
    return word.slice(0, -1);
  }
  return word;
}

function normalizeCyrillicStem(word: string): string {
  if (word.length > 5 && /[а-яәіңғүұқөһ]/i.test(word)) {
    return word.slice(0, Math.min(word.length, 6));
  }
  return word;
}

export function tokenizeText(text: string): string[] {
  let normalized = text.toLowerCase();
  for (const [pattern, alias] of ENTITY_ALIASES) {
    normalized = normalized.replace(pattern, ` ${alias} `);
  }

  const tokens: string[] = [];

  // Extract CJK bigrams for Japanese text (which lacks spaces between words)
  const cjkRuns = normalized.match(CJK_REGEX) ?? [];
  for (const run of cjkRuns) {
    if (run.length <= 4) {
      tokens.push(run);
    }
    for (let i = 0; i < run.length - 1; i += 1) {
      tokens.push(run.slice(i, i + 2));
    }
  }

  const wordTokens = normalized
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/[\s-]+/)
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token))
    .map((token) => normalizeCyrillicStem(normalizeLatinStem(token)));

  tokens.push(...wordTokens);
  return tokens;
}

function buildWordSet(text: string): Set<string> {
  return new Set(tokenizeText(text));
}

function buildProfileEntries(
  dataset: BiographyDataset,
  locale: Locale,
): Array<{
  factId: string;
  title: string;
  searchable: string;
  snippet: string;
}> {
  const { profile } = dataset;
  const uni = profile.university[locale];
  const prog = profile.program[locale];
  const hs = profile.highSchool[locale];
  const loc = profile.location[locale];
  const home = profile.hometown[locale];
  const langs = profile.languages[locale].join(', ');
  const focus = profile.careerFocus[locale];
  const interests = profile.interests[locale].slice(0, 2).join(' / ');
  const quote = profile.personalQuote.value[locale];
  const email = profile.contactLinks[0]?.label[locale] ?? 'kalenuli.nis@gmail.com';

  const snippets = {
    en: {
      edu: `Bekzat studies ${prog} at ${uni} in ${loc}, after graduating from ${hs}.`,
      lang: `Bekzat speaks ${langs} and is focused on ${focus}.`,
      hobby: `Outside coding, Bekzat enjoys ${interests}. His motto: "${quote}"`,
      contact: `You can reach Bekzat via ${email}.`,
      plans: `Bekzat’s future plans: ${dataset.futurePlans.en[0]}`,
    },
    ru: {
      edu: `Бекзат учится на программе «${prog}» в ${uni} (${loc}) после окончания ${hs}.`,
      lang: `Бекзат владеет языками: ${langs}. Основной фокус: ${focus}.`,
      hobby: `Вне кода Бекзат увлекается: ${interests}. Его девиз: «${quote}»`,
      contact: `Связаться с Бекзатом можно по почте ${email}.`,
      plans: `Планы Бекзата на будущее: ${dataset.futurePlans.ru[0]}`,
    },
    kk: {
      edu: `Бекзат ${hs} мектебін бітірген соң, ${loc} қаласындағы ${uni} университетінде «${prog}» бағдарламасында оқиды.`,
      lang: `Бекзат меңгерген тілдер: ${langs}. Басты бағыты: ${focus}.`,
      hobby: `Кодтан тыс уақытта Бекзаттың қызығушылығы: ${interests}. Ұстанымы: «${quote}»`,
      contact: `Бекзатпен байланысу поштасы: ${email}.`,
      plans: `Бекзаттың болашақ жоспары: ${dataset.futurePlans.kk[0]}`,
    },
    ja: {
      edu: `ベクザットは${hs}を卒業後、${loc}の${uni}で${prog}を学んでいます。`,
      lang: `使用言語は${langs}で、専門目標は${focus}です。`,
      hobby: `趣味は${interests}です。モットー：「${quote}」`,
      contact: `連絡先メールアドレスは ${email} です。`,
      plans: `将来の計画：${dataset.futurePlans.ja[0]}`,
    },
  }[locale];

  return [
    {
      factId: 'profile-education',
      title: 'Education & University',
      searchable: `${uni} ${prog} ${hs} ${loc} ${home} study university high school учёба университет школа білім оқу мектеп 学歴 大学 高校 出身地`,
      snippet: snippets.edu,
    },
    {
      factId: 'profile-languages-career',
      title: 'Languages & Career Focus',
      searchable: `${langs} ${focus} language speak career backend goal язык карьера цель тіл мансап бағыт 言語 キャリア 目標 バックエンド`,
      snippet: snippets.lang,
    },
    {
      factId: 'profile-interests-quote',
      title: 'Hobbies, Interests & Motto',
      searchable: `${profile.interests[locale].join(' ')} ${quote} hobby hobbies interest quote motto dream хобби увлечения девиз аниме музыка қызығушылық хобби ұстаным 趣味 モットー アニメ 音楽`,
      snippet: snippets.hobby,
    },
    {
      factId: 'profile-contact',
      title: 'Public Contact',
      searchable: `email contact reach mail gmail почта контакт байланыс 連絡 メール ${email}`,
      snippet: snippets.contact,
    },
    {
      factId: 'profile-future-plans',
      title: 'Future Plans',
      searchable: `${dataset.futurePlans[locale].join(' ')} future plan next aim goal планы будущее жоспар болашақ 将来 計画 今後`,
      snippet: snippets.plans,
    },
  ];
}

export function retrieveRelevantFacts(
  question: string,
  dataset: BiographyDataset,
  limit = 3,
  locale: Locale = 'en',
): FactMatch[] {
  const tokens = Array.from(new Set(tokenizeText(question)));
  if (tokens.length === 0) {
    return [];
  }

  const candidates: FactMatch[] = [];

  for (const milestone of dataset.milestones) {
    const title = milestone.title[locale];
    const summary = milestone.summary[locale];
    const haystackWords = buildWordSet(
      [
        title,
        milestone.institutionOrPlace[locale],
        milestone.period[locale],
        milestone.category,
        summary,
        milestone.details[locale].join(' '),
        milestone.tags[locale].join(' '),
      ].join(' '),
    );
    const titleWords = buildWordSet(title);
    const tagWords = buildWordSet(milestone.tags[locale].join(' '));

    let score = 0;
    for (const token of tokens) {
      if (haystackWords.has(token)) {
        score += 1;
        if (titleWords.has(token)) score += 1;
        if (tagWords.has(token)) score += 1;
      }
    }

    if (score > 0) {
      candidates.push({
        factId: milestone.id,
        title,
        snippet: summary,
        score,
      });
    }
  }

  for (const course of dataset.courses) {
    const courseName = course.name[locale];
    const courseFocus = course.focus[locale];
    const courseWords = buildWordSet(
      `${course.code} ${courseName} ${courseFocus} ${course.tags.join(' ')} course subject предмет пән 科目`,
    );
    let score = 0;
    for (const token of tokens) {
      if (courseWords.has(token)) {
        score += 1;
      }
    }
    if (score > 0) {
      candidates.push({
        factId: course.id,
        title: `${course.code} — ${courseName}`,
        snippet: `${courseName} (${course.code}): ${courseFocus}`,
        score,
      });
    }
  }

  for (const entry of buildProfileEntries(dataset, locale)) {
    const entryWords = buildWordSet(entry.searchable);
    let score = 0;
    for (const token of tokens) {
      if (entryWords.has(token)) {
        score += 1;
      }
    }
    if (score > 0) {
      candidates.push({
        factId: entry.factId,
        title: entry.title,
        snippet: entry.snippet,
        score,
      });
    }
  }

  return candidates.sort((a, b) => b.score - a.score).slice(0, limit);
}
