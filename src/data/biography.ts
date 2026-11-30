import { BiographyDataset } from '../types/biography';
import { deepFreeze } from './deepFreeze';

/**
 * SINGLE AUTHORITATIVE 4-LANGUAGE BIOGRAPHY REGISTRY (AC-01 / FR-03 / Task #02 & #05)
 *
 * Truthful, zero-PII personal data for Kalenuly Bekzat across:
 * - Kazakh (kk), Russian (ru), English (en), and Japanese (ja).
 * Recursively frozen with deepFreeze() so UI or Q&A widgets can never mutate it.
 */
const RAW_BIOGRAPHY_DATA: BiographyDataset = {
  profile: {
    fullName: {
      en: 'Kalenuly Bekzat',
      ru: 'Каленулы Бекзат',
      kk: 'Қаленұлы Бекзат',
      ja: 'カレヌリ・ベクザット',
    },
    headline: {
      en: 'Year 3 Computer Systems & Software Student at KBTU · Aspiring Backend Engineer',
      ru: 'Студент 3-го курса «Компьютерные системы и ПО» в КБТУ · Будущий Backend-инженер',
      kk: 'ҚБТУ «Компьютерлік жүйелер және БҚ» 3-курс студенті · Болашақ Backend-инженер',
      ja: 'KBTU コンピュータシステム＆ソフトウェア学科3年 · バックエンドエンジニア志望',
    },
    location: {
      en: 'Almaty, Kazakhstan',
      ru: 'Алматы, Казахстан',
      kk: 'Алматы, Қазақстан',
      ja: 'カザフスタン・アルマトイ',
    },
    hometown: {
      en: 'Kyzylorda, Kazakhstan',
      ru: 'Кызылорда, Казахстан',
      kk: 'Қызылорда, Қазақстан',
      ja: 'カザフスタン・クズロルダ',
    },
    university: {
      en: 'Kazakh-British Technical University (KBTU)',
      ru: 'Казахстанско-Британский технический университет (КБТУ)',
      kk: 'Қазақ-Британ техникалық университеті (ҚБТУ)',
      ja: 'カザフ・ブリティッシュ工科大学 (KBTU)',
    },
    program: {
      en: 'Computer Systems and Software (CSS), Year 3',
      ru: 'Компьютерные системы и программное обеспечение (CSS), 3-й курс',
      kk: 'Компьютерлік жүйелер және бағдарламалық қамтамасыз ету (CSS), 3-курс',
      ja: 'コンピュータシステム＆ソフトウェア学科 (CSS) 3年次',
    },
    highSchool: {
      en: 'Nazarbayev Intellectual School (NIS), Kyzylorda',
      ru: 'Назарбаев Интеллектуальная школа (НИШ), Кызылорда',
      kk: 'Назарбаев Зияткерлік мектебі (НЗМ), Қызылорда',
      ja: 'ナザルバエフ知的学校 (NIS クズロルダ)',
    },
    languages: {
      en: ['Kazakh (Native)', 'Russian (Fluent)', 'English (C1)'],
      ru: ['Казахский (родной)', 'Русский (свободно)', 'Английский (C1)'],
      kk: ['Қазақ тілі (ана тілі)', 'Орыс тілі (еркін)', 'Ағылшын тілі (C1)'],
      ja: ['カザフ語（母語）', 'ロシア語（流暢）', '英語（C1）'],
    },
    careerFocus: {
      en: 'Backend Software Engineering, Systems & Linux Infrastructure',
      ru: 'Backend-разработка, системная инженерия и Linux-инфраструктура',
      kk: 'Backend-әзірлеу, жүйелік инженерия және Linux инфрақұрылымы',
      ja: 'バックエンド開発・システム工学・Linuxインフラ',
    },
    shortSummary: {
      en: 'Born and raised in the cozy city of Kyzylorda, I first got hooked on technology at age eight the moment I launched my first PC. From unforgettable high school years with my classmates at NIS Kyzylorda to studying Computer Systems and Software at KBTU in Almaty, I am building my engineering foundation from first principles.',
      ru: 'Я вырос в уютном городе Кызылорда и впервые увлёкся технологиями в восемь лет — в тот самый момент, когда включил свой первый ПК. После незабываемых школьных лет в кругу одноклассников в НИШ Кызылорда я поступил на «Компьютерные системы и ПО» в КБТУ в Алматы, где выстраиваю инженерную базу с фундаментальных принципов.',
      kk: 'Мен жылы әрі жайлы Қызылорда қаласында өстім; технологияға деген қызығушылығым 8 жасымда алғаш рет компьютерді қосқан сәттен басталды. Қызылордадағы НЗМ-де сыныптастарыммен бірге өткен ұмытылмас жылдардан кейін Алматыдағы ҚБТУ-дың «Компьютерлік жүйелер және БҚ» мамандығына түсіп, инженерлік негізімді іргетасынан қалап келемін.',
      ja: '穏やかな街クズロルダで育ち、8歳で初めてPCを起動した瞬間からテクノロジーに夢中になりました。NISクズロルダ校で仲間と過ごしたかけがえのない高校生活を経て、現在はアルマトイのKBTUでコンピュータシステム＆ソフトウェアを専攻し、第一原理から工学の基礎を築いています。',
    },
    interests: {
      en: [
        'Anime, Manga & Light Novels',
        'Listening to Music',
        'Linux & Systems Exploration (openEuler)',
        'Backend Architecture & First-Principles CS',
      ],
      ru: [
        'Аниме, манга и ранобэ',
        'Прослушивание музыки',
        'Linux и системное администрирование (openEuler)',
        'Backend-архитектура и фундаментальный CS',
      ],
      kk: [
        'Аниме, манга және ранобэ',
        'Музыка тыңдау',
        'Linux және жүйелік орта (openEuler)',
        'Backend-архитектура және іргелі CS',
      ],
      ja: [
        'アニメ・漫画・ライトノベル',
        '音楽鑑賞',
        'Linuxとシステム探求 (openEuler)',
        'バックエンド設計と基礎コンピュータ科学',
      ],
    },
    personalQuote: {
      value: {
        en: "If it was all a dream, I'd say 'what a nice dream,' stretch, and live out today in a good mood, no doubt.",
        ru: 'Если бы всё это было сном, я бы сказал «какой хороший сон», потянулся и без сомнений прожил сегодняшний день в отличном настроении.',
        kk: 'Егер осының бәрі түс болса, «қандай тамаша түс» дер едім де, керіліп алып, бүгінгі күнімді күмәнсіз көтеріңкі көңіл-күймен өткізер едім.',
        ja: 'もし全部が夢だったとしても、「いい夢だったな」と言って背伸びをして、間違いなく今日もご機嫌に過ごすと思う。',
      },
      isEditablePlaceholder: false,
      editHint: 'Personal motto provided by Bekzat; edit anytime.',
    },
    contactLinks: [
      {
        label: {
          en: 'kalenuli.nis@gmail.com',
          ru: 'kalenuli.nis@gmail.com',
          kk: 'kalenuli.nis@gmail.com',
          ja: 'kalenuli.nis@gmail.com',
        },
        href: 'mailto:kalenuli.nis@gmail.com',
        isEditablePlaceholder: false,
      },
      {
        label: {
          en: 'GitHub Repository (@Sdnaa2)',
          ru: 'Репозиторий GitHub (@Sdnaa2)',
          kk: 'GitHub репозиторийі (@Sdnaa2)',
          ja: 'GitHubリポジトリ (@Sdnaa2)',
        },
        href: 'https://github.com/Sdnaa2/se-tsis-autobiography',
        isEditablePlaceholder: false,
      },
    ],
  },
  milestones: [
    {
      id: 'ms-01-kyzylorda-spark',
      period: {
        en: 'Early Childhood · Age 8',
        ru: 'Детство · 8 лет',
        kk: 'Балалық шақ · 8 жас',
        ja: '幼少期 · 8歳',
      },
      sortOrder: 1,
      title: {
        en: 'First Spark at the Keyboard',
        ru: 'Первая искра за клавиатурой',
        kk: 'Пернетақтадағы алғашқы ұшқын',
        ja: 'キーボードとの最初の出会い',
      },
      institutionOrPlace: {
        en: 'Kyzylorda, Kazakhstan',
        ru: 'Кызылорда, Казахстан',
        kk: 'Қызылорда, Қазақстан',
        ja: 'カザフスタン・クズロルダ',
      },
      category: 'personal',
      summary: {
        en: 'Growing up in a cozy hometown atmosphere, curiosity took over the moment I launched a PC for the very first time at age eight.',
        ru: 'В уютной атмосфере родной Кызылорды любопытство захватило меня в тот самый момент, когда я в восемь лет впервые включил компьютер.',
        kk: 'Жайлы туған қалам Қызылордада 8 жасымда компьютерді алғаш қосқан сәттен бастап технологияға деген қызығушылығым оянды.',
        ja: '穏やかな故郷クズロルダで育ち、8歳で初めてPCを立ち上げた瞬間から仕組みへの好奇心が止まらなくなりました。',
      },
      details: {
        en: [
          'That first experience turning on a desktop computer sparked a lasting curiosity about how software works beneath the screen.',
          'Growing up in Kyzylorda shaped a calm, steady mindset that still anchors how I approach difficult problems today.',
        ],
        ru: [
          'Тот первый запуск настольного ПК пробудил устойчивый интерес к тому, как программы устроены изнутри.',
          'Спокойный ритм Кызылорды сформировал уравновешенный подход, который помогает разбираться со сложными задачами и сегодня.',
        ],
        kk: [
          'Үстел компьютерін алғаш іске қосуым бағдарламалардың экран артында қалай жұмыс істейтініне деген тұрақты қызығушылық тудырды.',
          'Қызылордада өсуім бүгінде күрделі тапсырмаларға сабырмен әрі жүйелі қарауыма негіз болды.',
        ],
        ja: [
          'デスクトップPCを初めて起動した体験が、画面の裏側でソフトウェアがどう動くのかという持続的な探究心の原点です。',
          'クズロルダで培った落ち着いた気質は、今も難題に向き合うときの軸になっています。',
        ],
      },
      tags: {
        en: ['Kyzylorda', 'Curiosity', 'Early Tech'],
        ru: ['Кызылорда', 'Любопытство', 'Первый ПК'],
        kk: ['Қызылорда', 'Қызығушылық', 'Алғашқы ПК'],
        ja: ['クズロルダ', '好奇心', '初めてのPC'],
      },
      isEditablePlaceholder: false,
    },
    {
      id: 'ms-02-nis-kyzylorda',
      period: {
        en: 'High School Years',
        ru: 'Школьные годы',
        kk: 'Мектеп жылдары',
        ja: '高校時代',
      },
      sortOrder: 2,
      title: {
        en: 'Nazarbayev Intellectual School (NIS)',
        ru: 'Назарбаев Интеллектуальная школа (НИШ)',
        kk: 'Назарбаев Зияткерлік мектебі (НЗМ)',
        ja: 'ナザルバエフ知的学校 (NIS)',
      },
      institutionOrPlace: {
        en: 'NIS Kyzylorda',
        ru: 'НИШ Кызылорда',
        kk: 'Қызылорда НЗМ',
        ja: 'NIS クズロルダ',
      },
      category: 'education',
      summary: {
        en: 'High school at NIS Kyzylorda gave me both strong academic discipline and my warmest memories with a close circle of classmates.',
        ru: 'Учёба в НИШ Кызылорда дала мне прочную академическую базу и самые тёплые воспоминания о днях, проведённых в кругу одноклассников.',
        kk: 'Қызылордадағы НЗМ маған мықты академиялық тәртіп пен сыныптастарымның ортасында өткен ең жылы естеліктерді сыйлады.',
        ja: 'NISクズロルダ校での日々は、確かな学習習慣とともに、クラスメイトと分かち合った最も温かい思い出をくれました。',
      },
      details: {
        en: [
          'What stands out most from NIS is not just the coursework, but the everyday moments, shared challenges, and friendships built alongside my classmates.',
          'Developed structured analytical thinking and trilingual fluency across Kazakh, Russian, and C1 English.',
        ],
        ru: [
          'Больше всего в НИШ запомнились не только уроки, но и повседневное общение, общие испытания и крепкая дружба с одноклассниками.',
          'Сформировал системное аналитическое мышление и свободное владение тремя языками: казахским, русским и английским (C1).',
        ],
        kk: [
          'НЗМ-нен есімде ең қатты қалғаны — тек сабақтар емес, сыныптастарыммен бірге өткен күнделікті сәттер, ортақ тәжірибе мен достық.',
          'Құрылымдық аналитикалық ойлауды және қазақ, орыс, ағылшын (C1) тілдерінде еркін сөйлеуді дамыттым.',
        ],
        ja: [
          '授業だけでなく、クラスメイトと日常を過ごし、共に課題を乗り越えた経験と友情が一番の宝物です。',
          '論理的な分析力と、カザフ語・ロシア語・英語（C1）の3言語運用能力を身につけました。',
        ],
      },
      tags: {
        en: ['NIS Kyzylorda', 'Classmates', 'Trilingual'],
        ru: ['НИШ Кызылорда', 'Одноклассники', 'Трёхъязычие'],
        kk: ['Қызылорда НЗМ', 'Сыныптастар', 'Үш тілділік'],
        ja: ['NISクズロルダ', 'クラスメイト', 'トライリンガル'],
      },
      isEditablePlaceholder: false,
    },
    {
      id: 'ms-03-kbtu-almaty',
      period: {
        en: 'University · Years 1–3',
        ru: 'Университет · 1–3 курсы',
        kk: 'Университет · 1–3 курстар',
        ja: '大学 · 1〜3年次',
      },
      sortOrder: 3,
      title: {
        en: 'Computer Systems & Software at KBTU',
        ru: 'Компьютерные системы и ПО в КБТУ',
        kk: 'ҚБТУ-дағы компьютерлік жүйелер және БҚ',
        ja: 'KBTU コンピュータシステム＆ソフトウェア学科',
      },
      institutionOrPlace: {
        en: 'KBTU, Almaty',
        ru: 'КБТУ, Алматы',
        kk: 'ҚБТУ, Алматы',
        ja: 'KBTU（アルマトイ）',
      },
      category: 'education',
      summary: {
        en: 'Moved to Almaty to study Computer Systems and Software (CSS) at KBTU, focusing on rebuilding core CS concepts from first principles.',
        ru: 'Переехал в Алматы для обучения в КБТУ по специальности «Компьютерные системы и ПО», делая упор на понимание основ Computer Science с первых принципов.',
        kk: 'Алматыға көшіп, ҚБТУ-да «Компьютерлік жүйелер және БҚ» (CSS) мамандығы бойынша білім алып, іргелі CS ұғымдарын түбінен меңгеруге ден қойдым.',
        ja: 'アルマトイに移りKBTUのCSS学科へ進学。コンピュータ科学の中核概念を第一原理から理解することに注力しています。',
      },
      details: {
        en: [
          'Coursework spans Software Engineering, Computer Architecture, Operating Systems (Huawei openEuler), Differential Equations, and Electrical Engineering.',
          'Transitioned from writing small programs to reasoning about system boundaries, Linux internals, and engineering discipline.',
        ],
        ru: [
          'Учебная программа охватывает Software Engineering, архитектуру ЭВМ, ОС Huawei openEuler, дифференциальные уравнения и электротехнику.',
          'Перешёл от написания небольших скриптов к проектированию системных границ, работе с Linux и инженерной дисциплине.',
        ],
        kk: [
          'Оқу бағдарламасы бағдарламалық инженерия, компьютер архитектурасы, Huawei openEuler ОС, дифференциалдық теңдеулер және электротехниканы қамтиды.',
          'Шағын код жазудан жүйелік шекараларды жобалауға, Linux ортасына және инженерлік тәртіпке көштім.',
        ],
        ja: [
          'ソフトウェア工学、コンピュータアーキテクチャ、OS（Huawei openEuler）、微分方程式、電気工学基礎を履修しています。',
          '小規模なコード記述から、システム境界の設計、Linux運用、テスト・検証を重視する工学姿勢へと成長しました。',
        ],
      },
      tags: {
        en: ['KBTU', 'Almaty', 'CSS Year 3'],
        ru: ['КБТУ', 'Алматы', 'CSS 3-й курс'],
        kk: ['ҚБТУ', 'Алматы', 'CSS 3-курс'],
        ja: ['KBTU', 'アルマトイ', 'CSS 3年次'],
      },
      isEditablePlaceholder: false,
    },
    {
      id: 'ms-04-se-systems-practice',
      period: {
        en: 'Fall 2026 · 5th Semester',
        ru: 'Осень 2026 · 5-й семестр',
        kk: '2026 күз · 5-семестр',
        ja: '2026年秋 · 第5学期',
      },
      sortOrder: 4,
      title: {
        en: 'Software Engineering & Linux Systems Practice',
        ru: 'Практика Software Engineering и систем Linux',
        kk: 'Бағдарламалық инженерия және Linux тәжірибесі',
        ja: 'ソフトウェア工学＆Linuxシステム実践',
      },
      institutionOrPlace: {
        en: 'KBTU — SE & openEuler Labs',
        ru: 'КБТУ — Лаборатории SE и openEuler',
        kk: 'ҚБТУ — SE және openEuler зертханалары',
        ja: 'KBTU — SE・openEuler 演習',
      },
      category: 'technical',
      summary: {
        en: 'Applied spec-driven development, PlantUML modeling, automated testing, and Linux administration across semester coursework.',
        ru: 'Применял спецификационно-ориентированную разработку, PlantUML-моделирование, автотесты и администрирование Linux в семестровых работах.',
        kk: 'Семестр бойы спецификацияға негізделген әзірлеуді, PlantUML модельдеуді, автотестілеуді және Linux әкімшілендіруін тәжірибеде қолдандым.',
        ja: '仕様駆動開発、PlantUMLモデリング、自動テスト、Linuxシステム管理を学期の演習・課題を通じて実践しました。',
      },
      details: {
        en: [
          'Software Engineering (CSCI 202609): Practiced RePPIT workflows, PlantUML architecture/sequence modeling, Vitest unit testing, and AI trust-boundary verification.',
          'OS Huawei openEuler (CSCI 1209): Hands-on Linux CLI, systemd services, RPM/DNF, firewalld, LVM storage, networking, and Bash scripting.',
          'Looking ahead: Preparing to build backend services with Java, Node.js, PostgreSQL, and Docker.',
        ],
        ru: [
          'Software Engineering (CSCI 202609): процесс RePPIT, диаграммы PlantUML, модульные тесты Vitest и проверка границ доверия ИИ.',
          'OS Huawei openEuler (CSCI 1209): практика Linux CLI, systemd, RPM/DNF, firewalld, LVM-хранилище, сеть и Bash-скрипты.',
          'Вектор развития: подготовка к созданию backend-сервисов на Java, Node.js, PostgreSQL и Docker.',
        ],
        kk: [
          'Software Engineering (CSCI 202609): RePPIT үдерісі, PlantUML архитектура/ретілік диаграммалары, Vitest тесттері және AI сенім шекараларын тексеру.',
          'OS Huawei openEuler (CSCI 1209): Linux CLI, systemd қызметтері, RPM/DNF, firewalld, LVM сақтау, желі және Bash скрипттері.',
          'Алдағы бағыт: Java, Node.js, PostgreSQL және Docker арқылы backend сервистерін құруға дайындық.',
        ],
        ja: [
          'ソフトウェア工学 (CSCI 202609): RePPITワークフロー、PlantUML設計、Vitest自動テスト、AI信頼境界の検証を実践。',
          'OS Huawei openEuler (CSCI 1209): Linux CLI、systemd、RPM/DNF、firewalld、LVMストレージ、ネットワーク、Bashスクリプト。',
          '今後の展望: Java・Node.js・PostgreSQL・Dockerを用いたバックエンド開発の深化。',
        ],
      },
      tags: {
        en: ['Software Engineering', 'TypeScript', 'openEuler', 'Backend Path'],
        ru: ['Software Engineering', 'TypeScript', 'openEuler', 'Backend'],
        kk: ['Software Engineering', 'TypeScript', 'openEuler', 'Backend'],
        ja: ['ソフトウェア工学', 'TypeScript', 'openEuler', 'バックエンド'],
      },
      isEditablePlaceholder: false,
    },
    {
      id: 'ms-05-personal-worlds',
      period: {
        en: 'Beyond Code · Everyday Life',
        ru: 'Вне кода · Повседневная жизнь',
        kk: 'Кодтан тыс · Күнделікті өмір',
        ja: 'コードの外側 · 日常の楽しみ',
      },
      sortOrder: 5,
      title: {
        en: 'Stories, Soundtracks & Mindset',
        ru: 'Истории, музыка и настрой',
        kk: 'Хикаялар, музыка және көңіл-күй',
        ja: '物語、音楽、そしてマインドセット',
      },
      institutionOrPlace: {
        en: 'Personal Interests',
        ru: 'Личные увлечения',
        kk: 'Жеке қызығушылықтар',
        ja: '趣味・パーソナル',
      },
      category: 'personal',
      summary: {
        en: 'Outside of university labs and terminal windows, I unwind with anime, manga, light novels, and music.',
        ru: 'В свободное от лабораторных и терминала время я отдыхаю за аниме, мангой, ранобэ и любимой музыкой.',
        kk: 'Зертханалық жұмыстар мен терминалдан тыс уақытта аниме, манга, ранобэ оқып және музыка тыңдап демаламын.',
        ja: '大学の演習やターミナル作業を離れた時間は、アニメ、漫画、ライトノベル、そして音楽を楽しんでリフレッシュしています。',
      },
      details: {
        en: [
          'Drawn to well-crafted world-building and character journeys in anime, manga, and light novels.',
          'Music keeps me grounded during late-night study sessions and long coding sprints.',
          'Personal motto: "If it was all a dream, I\'d say \'what a nice dream,\' stretch, and live out today in a good mood, no doubt."',
        ],
        ru: [
          'Ценю продуманное построение миров и развитие персонажей в аниме, манге и ранобэ.',
          'Музыка помогает сохранять спокойствие и ритм во время вечерней учёбы и кодинга.',
          'Личный девиз: «Если бы всё это было сном, я бы сказал "какой хороший сон", потянулся и без сомнений прожил сегодняшний день в отличном настроении.»',
        ],
        kk: [
          'Аниме, манга және ранобэдегі шебер құрылған әлемдер мен кейіпкерлердің дамуы ерекше ұнайды.',
          'Музыка кешкі оқу мен ұзақ код жазу кезінде сергектік пен тепе-теңдікті сақтауға көмектеседі.',
          'Өмірлік ұстанымым: «Егер осының бәрі түс болса, "қандай тамаша түс" дер едім де, керіліп алып, бүгінгі күнімді күмәнсіз көтеріңкі көңіл-күймен өткізер едім.»',
        ],
        ja: [
          'アニメ・漫画・ライトノベルの緻密な世界観やキャラクターの成長物語に惹かれます。',
          '音楽は夜の勉強や長時間のコーディング中でも心を落ち着けてくれる大切な相棒です。',
          'モットー：「もし全部が夢だったとしても、『いい夢だったな』と言って背伸びをして、間違いなく今日もご機嫌に過ごすと思う。」',
        ],
      },
      tags: {
        en: ['Anime & Manga', 'Light Novels', 'Music', 'Mindset'],
        ru: ['Аниме и манга', 'Ранобэ', 'Музыка', 'Настрой'],
        kk: ['Аниме және манга', 'Ранобэ', 'Музыка', 'Көңіл-күй'],
        ja: ['アニメ・漫画', 'ライトノベル', '音楽', 'モットー'],
      },
      isEditablePlaceholder: false,
    },
  ],
  courses: [
    {
      id: 'course-se',
      code: 'CSCI 202609',
      name: {
        en: 'Software Engineering',
        ru: 'Программная инженерия (Software Engineering)',
        kk: 'Бағдарламалық инженерия (Software Engineering)',
        ja: 'ソフトウェア工学',
      },
      focus: {
        en: 'Agile/RePPIT lifecycle, FR/NFR specifications, PlantUML modeling, TDD with Vitest, AI trust boundaries, and SAST/SCA code review.',
        ru: 'Жизненный цикл Agile/RePPIT, спецификации FR/NFR, PlantUML-модели, TDD на Vitest, границы доверия ИИ и аудит SAST/SCA.',
        kk: 'Agile/RePPIT өмірлік циклі, FR/NFR талаптары, PlantUML модельдеу, Vitest арқылы TDD, AI сенім шекаралары және SAST/SCA талдауы.',
        ja: 'Agile/RePPIT開発、FR/NFR要件定義、PlantUML設計、VitestによるTDD、AI信頼境界、SAST/SCAレビュー。',
      },
      tags: ['RePPIT', 'PlantUML', 'Vitest', 'Security'],
    },
    {
      id: 'course-os',
      code: 'CSCI 1209',
      name: {
        en: 'OS Based on Huawei openEuler',
        ru: 'Операционные системы на базе Huawei openEuler',
        kk: 'Huawei openEuler негізіндегі операциялық жүйелер',
        ja: 'オペレーティングシステム (Huawei openEuler)',
      },
      focus: {
        en: 'Linux CLI administration, systemd services, RPM/DNF packages, LVM storage, nmcli networking, firewalld, Bash scripting, and iSula containers.',
        ru: 'Администрирование Linux CLI, сервисы systemd, пакеты RPM/DNF, LVM, сеть nmcli, firewalld, Bash-скрипты и контейнеры iSula.',
        kk: 'Linux CLI әкімшілендіру, systemd қызметтері, RPM/DNF пакеттері, LVM, nmcli желісі, firewalld, Bash және iSula контейнерлері.',
        ja: 'Linux CLI管理、systemd、RPM/DNF、LVMストレージ、nmcliネットワーク、firewalld、Bashスクリプト、iSulaコンテナ。',
      },
      tags: ['openEuler', 'systemd', 'LVM', 'Bash'],
    },
    {
      id: 'course-ca',
      code: 'CSCI 3115',
      name: {
        en: 'Computer Architecture',
        ru: 'Архитектура компьютерных систем',
        kk: 'Компьютерлік жүйелер архитектурасы',
        ja: 'コンピュータアーキテクチャ',
      },
      focus: {
        en: 'Instruction Set Architectures (ISA), memory hierarchy & cache optimization, pipelining hazards, SIMD/GPU/TPU, and warehouse-scale computing.',
        ru: 'Системы команд (ISA), иерархия памяти и кэширование, конвейеризация, SIMD/GPU/TPU и центры обработки данных.',
        kk: 'Командалар жүйесі (ISA), жад иерархиясы және кэш оңтайландыру, конвейерлеу, SIMD/GPU/TPU және деректер орталықтары.',
        ja: '命令セット(ISA)、メモリ階層とキャッシュ最適化、パイプライン、SIMD/GPU/TPU、大規模計算機基盤。',
      },
      tags: ['ISA', 'Cache', 'Pipelining', 'SIMD'],
    },
    {
      id: 'course-de',
      code: 'MAT 2249',
      name: {
        en: 'Differential Equations',
        ru: 'Дифференциальные уравнения',
        kk: 'Дифференциалдық теңдеулер',
        ja: '微分方程式',
      },
      focus: {
        en: 'First- and second-order ODEs, Laplace transforms, initial value problems, and linear systems modeling.',
        ru: 'ОДУ 1-го и 2-го порядков, преобразование Лапласа, задачи Коши и моделирование линейных систем.',
        kk: '1- және 2-ретті қарапайым дифференциалдық теңдеулер, Лаплас түрлендіруі, Коши есебі және сызықтық жүйелер.',
        ja: '1階・2階常微分方程式、ラプラス変換、初期値問題、線形微分方程式系による数理モデリング。',
      },
      tags: ['ODE', 'Laplace', 'Linear Systems'],
    },
    {
      id: 'course-fee',
      code: 'CEEN 2101',
      name: {
        en: 'Foundations of Electrical Engineering 1',
        ru: 'Основы электротехники 1',
        kk: 'Электротехника негіздері 1',
        ja: '電気工学基礎 1',
      },
      focus: {
        en: 'DC/AC circuit analysis, Kirchhoff & nodal/mesh laws, Thevenin equivalents, transient RC/RL/RLC response, and phasor/filter circuits.',
        ru: 'Анализ цепей DC/AC, законы Кирхгофа, узловой/контурный методы, эквивалент Тевенина, переходные процессы RLC и фильтры.',
        kk: 'DC/AC тізбектерін талдау, Кирхгоф заңдары, түйіндік/контурлық әдістер, Тевенин эквиваленті, RLC өтпелі үдерістері және сүзгілер.',
        ja: '直流・交流回路解析、キルヒホッフの法則、テブナン等価回路、RLC過渡応答、フェーザ・RCフィルタ解析。',
      },
      tags: ['DC/AC', 'RLC', 'Phasors', 'Multisim'],
    },
    {
      id: 'course-ipp',
      code: 'PE',
      name: {
        en: 'Introduction to Petroleum Engineering',
        ru: 'Введение в нефтегазовую инженерию',
        kk: 'Мұнай-газ инженериясына кіріспе',
        ja: '石油工学入門',
      },
      focus: {
        en: 'Upstream lifecycle fundamentals, reservoir properties, and structured engineering calculations.',
        ru: 'Основы жизненного цикла добычи, свойства пластов и инженерные расчёты.',
        kk: 'Өндіру циклінің негіздері, қабат қасиеттері және инженерлік есептеулер.',
        ja: '上流工程ライフサイクルの基礎、貯留層特性、体系的な工学計算。',
      },
      tags: ['Engineering', 'Lifecycle', 'Calculations'],
    },
  ],
  projects: [
    {
      id: 'proj-tsis-bio',
      title: {
        en: '4-Language Spec-Driven Autobiography Web App (This Site)',
        ru: '4-язычный сайт-автобиография по спецификации (этот проект)',
        kk: 'Спецификацияға негізделген 4 тілді өмірбаян сайты (осы жоба)',
        ja: '4言語対応・仕様駆動型パーソナル自伝Webアプリ（本サイト）',
      },
      description: {
        en: 'Built with React, TypeScript, Tailwind CSS, and Vitest using the RePPIT workflow. Features deep-frozen multilingual data, Unicode/CJK Q&A trust boundaries, PlantUML architecture docs, and GitHub Actions CI/CD.',
        ru: 'Разработан на React, TypeScript, Tailwind CSS и Vitest по процессу RePPIT. Включает неизменяемые данные на 4 языках, защиту Q&A от prompt-инъекций, диаграммы PlantUML и CI/CD на GitHub Actions.',
        kk: 'RePPIT үдерісімен React, TypeScript, Tailwind CSS және Vitest арқылы жасалған. 4 тілдегі өзгермейтін деректер, prompt-инъекциядан қорғалған Q&A, PlantUML диаграммалары және GitHub Actions CI/CD қамтылған.',
        ja: 'RePPITプロセスに従いReact・TypeScript・Tailwind・Vitestで構築。4言語のfreeze済みデータ、信頼境界付きQ&A、PlantUML設計図、GitHub Actions CI/CDを統合しています。',
      },
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vitest', 'GitHub Actions'],
      link: 'https://github.com/Sdnaa2/se-tsis-autobiography',
    },
    {
      id: 'proj-openeuler-labs',
      title: {
        en: 'Huawei openEuler Systems Administration Lab Suite',
        ru: 'Комплекс лабораторных работ по Linux (Huawei openEuler)',
        kk: 'Huawei openEuler жүйелік әкімшілендіру зертханалары',
        ja: 'Huawei openEuler Linuxシステム管理演習群',
      },
      description: {
        en: 'Practical hands-on exercises configuring systemd services, LVM logical volumes, firewalld policies, cron/at schedulers, and Bash automation scripts on openEuler Linux.',
        ru: 'Практическая настройка сервисов systemd, томов LVM, правил firewalld, планировщиков cron/at и Bash-скриптов автоматизации в openEuler Linux.',
        kk: 'openEuler Linux жүйесінде systemd қызметтерін, LVM томдарын, firewalld ережелерін, cron/at жоспарлағыштарын және Bash скрипттерін баптау тәжірибесі.',
        ja: 'openEuler Linux上でのsystemd管理、LVM論理ボリューム構築、firewalld設定、cron/at自動実行、Bashスクリプト作成の実践。',
      },
      stack: ['openEuler', 'Linux CLI', 'LVM', 'firewalld', 'Bash'],
    },
  ],
  achievements: {
    en: [
      'Graduated from Nazarbayev Intellectual School (NIS), Kyzylorda.',
      'Admitted to KBTU School of Information Technology and Engineering (CSS).',
      'Trilingual academic & technical communication across Kazakh, Russian, and English (C1).',
      'Engineered and deployed an automated-tested, 4-language personal web application with zero production SCA vulnerabilities.',
    ],
    ru: [
      'Выпускник Назарбаев Интеллектуальной школы (НИШ), Кызылорда.',
      'Поступил в Школу информационных технологий и инженерии КБТУ (CSS).',
      'Свободная академическая и техническая коммуникация на трёх языках (казахский, русский, английский C1).',
      'Спроектировал и развернул 4-язычное веб-приложение с автотестами, CI/CD и нулём уязвимостей в production-зависимостях.',
    ],
    kk: [
      'Қызылорда қаласындағы Назарбаев Зияткерлік мектебінің (НЗМ) түлегі.',
      'ҚБТУ Ақпараттық технологиялар және инженерия мектебіне (CSS) оқуға түстім.',
      'Қазақ, орыс және ағылшын (C1) тілдерінде академиялық әрі техникалық еркін қарым-қатынас.',
      'Автотестілері, CI/CD жүйесі және нөлдік осалдығы бар 4 тілді веб-қосымшаны жобалап, жарияладым.',
    ],
    ja: [
      'ナザルバエフ知的学校（NISクズロルダ）卒業。',
      'カザフ・ブリティッシュ工科大学（KBTU）情報技術・工学部（CSS）進学。',
      'カザフ語・ロシア語・英語（C1）の3言語での学術・技術コミュニケーション能力。',
      '自動テスト・CI/CD・ゼロ脆弱性検証を備えた4言語対応Webアプリを仕様駆動で公開。',
    ],
  },
  futurePlans: {
    en: [
      'Deepen backend engineering skills with Java, Node.js, PostgreSQL, Redis, and Docker.',
      'Strengthen Linux systems administration and first-principles CS mastery.',
      'Complete KBTU CSS degree and contribute to reliable, well-tested production backend systems.',
    ],
    ru: [
      'Углубить навыки backend-разработки с Java, Node.js, PostgreSQL, Redis и Docker.',
      'Укрепить практику администрирования Linux и фундаментальное понимание Computer Science.',
      'Успешно завершить обучение в КБТУ и разрабатывать надёжные, хорошо протестированные backend-системы.',
    ],
    kk: [
      'Java, Node.js, PostgreSQL, Redis және Docker арқылы backend-әзірлеу дағдыларын тереңдету.',
      'Linux жүйелік әкімшілендіруін және Computer Science негіздерін жүйелі түрде нығайту.',
      'ҚБТУ CSS дәрежесін сәтті аяқтап, сенімді әрі сапалы тестіленген backend жүйелерін жасау.',
    ],
    ja: [
      'Java・Node.js・PostgreSQL・Redis・Dockerによるバックエンド開発力を本格的に高める。',
      'Linuxシステム管理と第一原理からのコンピュータ科学の理解をさらに深める。',
      'KBTU CSS学科を修了し、信頼性とテスト品質の高いプロダクション・バックエンド基盤の構築に貢献する。',
    ],
  },
  coreValues: {
    en: [
      'First-principles understanding over surface memorization',
      'Calm resilience and keeping a good mood under pressure',
      'Transparent engineering: verify every claim, test every boundary',
    ],
    ru: [
      'Понимание с первых принципов вместо поверхностного заучивания',
      'Спокойная устойчивость и хороший настрой под нагрузкой',
      'Прозрачная инженерия: проверяй каждое утверждение и каждую границу',
    ],
    kk: [
      'Жаттанды білімнен гөрі іргелі түсінікке сүйену',
      'Қысым кезінде де сабырлылық пен жақсы көңіл-күйді сақтау',
      'Ашық инженерия: әр тұжырымды тексер, әр шекараны сына',
    ],
    ja: [
      '表面的な暗記よりも第一原理からの本質的理解を重視する',
      'プレッシャーの中でも落ち着きと前向きな気分を保つ',
      '透明なエンジニアリング：すべての主張を検証し、境界をテストする',
    ],
  },
};

export const BIOGRAPHY_DATA: BiographyDataset = deepFreeze(RAW_BIOGRAPHY_DATA);
