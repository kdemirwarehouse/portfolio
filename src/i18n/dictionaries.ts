export type Lang = "tr" | "en";

const tr = {
  skipLink: "İçeriğe geç",
  langLabel: "Dil",
  nav: {
    aria: "Bölümler",
    projects: "Projeler",
    about: "Hakkımda",
    contact: "İletişim",
  },
  hero: {
    photoAlt:
      "A.Kadir Demir'in karanlık bir odada masa lambasının sıcak ışığı altında çekilmiş portresi",
    intro: "Fintech ve bankacılık sistemlerine odaklanıyorum. Sahada ekiplerle birlikte sorunu tanımlıyor, yapay zekâ ve yazılım mühendisliğini bir araya getirerek ilk prototipten üretime kadar çözümü geliştiriyorum.",
    cta: "Projeleri gör",
    github: "GitHub",
    scroll: "Kaydır",
    scrollLabel: "Aşağı kaydır: Projeler bölümüne git",
  },
  projects: {
    kicker: "00 — Projeler",
    problem: "Sorun",
    solution: "Yaklaşımım",
    outcome: "Sonuç",
    expand: "Tam boyutta aç",
    details: "Projeyi incele",
    titleLine1: "Lambanın altındaki",
    titleItalic: "işler.",
    description:
      "GitHub'daki herkese açık depolarım doğrudan API üzerinden çekilir. Fork'lar hariç, en son güncellenenler önce.",
    errorTitle: "Projeler şu an yüklenemedi.",
    errorHint:
      "Biraz sonra tekrar dene ya da doğrudan GitHub profilime göz at.",
    errorReasons: {
      rateLimit: "GitHub API istek limiti aşıldı.",
      http: "GitHub API {status} döndürdü.",
      network: "GitHub'a ulaşılamadı.",
      unexpected: "Beklenmeyen API yanıtı.",
    },
    errorCta: "github.com/kdemirwarehouse ↗",
  },
  explorer: {
    filtersAria: "Dile göre filtrele",
    all: "Tümü",
    searchLabel: "Proje ara",
    searchPlaceholder: "Proje, açıklama ya da etiket ara…",
    count: "{count} proje",
    countOne: "1 proje",
    featured: "Öne çıkanlar",
    allProjects: "Tüm projeler",
    more: "Daha fazla göster",
    projectsOnly: "Projeler",
    emptyTitle: "Aramanla eşleşen bir proje yok.",
    emptyHint: "Farklı bir kelime dene ya da filtreyi “Tümü” yap.",
    clear: "Filtreleri temizle",
  },
  card: {
    featured: "Öne çıkan",
    noDescription: "Bu proje için henüz bir açıklama eklenmemiş.",
    starsOne: "1 yıldız",
    starsMany: "{count} yıldız",
    topicsAria: "Konu etiketleri",
    github: "GitHub",
    githubAria: "{name} GitHub deposunu yeni sekmede aç",
    liveDemo: "Canlı demo",
    demoAria: "{name} canlı demosunu yeni sekmede aç",
  },
  about: {
    kicker: "01 — Hakkımda",
    titleLine1: "Kod, ışık ve",
    titleItalic: "merak.",
    intro:
      "Bir banka işlemi neden şüpheli görünüyor? Bir modelin bu karara nasıl vardığını, onu inceleyen kişinin anlayabilmesi benim için önemli. Bu yüzden açıklanabilir yapay zekâ (XAI) üzerine çalışıyorum. Bilgisayarlı görü, öneri sistemleri ve RAG ile desteklenen dil modelleri de ilgi alanlarım arasında.",
    interests: ["Kaggle", "Açık kaynak", "RAG / LLM"],
    technologiesHeading: "Kullandığım teknolojiler",
    technologiesAria: "Teknoloji listesi",
  },
  contact: {
    kicker: "02 — İletişim",
    titleLine1: "Bir proje ya da",
    titleItalic: "sohbet için",
    titleLine3: "buradayım.",
  },
  footer: {
    tagline: "Masa lambası ışığında, Next.js ile",
    github: "GitHub ↗",
    linkedin: "LinkedIn ↗",
  },
  time: {
    justNow: "az önce",
    locale: "tr",
  },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  skipLink: "Skip to content",
  langLabel: "Language",
  nav: {
    aria: "Sections",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  hero: {
    photoAlt:
      "Portrait of A.Kadir Demir in a dark room, lit by the warm glow of a desk lamp",
    intro: "I focus on fintech and banking systems. I work alongside teams to understand what gets in their way, then combine AI and software engineering to take a solution from prototype to production.",
    cta: "See projects",
    github: "GitHub",
    scroll: "Scroll",
    scrollLabel: "Scroll down to the Projects section",
  },
  projects: {
    kicker: "00 — Projects",
    problem: "Problem",
    solution: "My approach",
    outcome: "Outcome",
    expand: "Open full size",
    details: "View project",
    titleLine1: "Work under",
    titleItalic: "the lamplight.",
    description:
      "My public GitHub repositories are pulled straight from the API. Forks excluded, most recently updated first.",
    errorTitle: "Projects couldn't be loaded right now.",
    errorHint: "Try again in a moment, or browse my GitHub profile directly.",
    errorReasons: {
      rateLimit: "GitHub API rate limit exceeded.",
      http: "GitHub API returned {status}.",
      network: "Could not reach GitHub.",
      unexpected: "Unexpected API response.",
    },
    errorCta: "github.com/kdemirwarehouse ↗",
  },
  explorer: {
    filtersAria: "Filter by language",
    all: "All",
    searchLabel: "Search projects",
    searchPlaceholder: "Search by project, description or topic…",
    count: "{count} projects",
    countOne: "1 project",
    featured: "Featured",
    allProjects: "All projects",
    more: "Show more",
    projectsOnly: "Projects",
    emptyTitle: "No project matches your search.",
    emptyHint: "Try another word or switch the filter back to “All”.",
    clear: "Clear filters",
  },
  card: {
    featured: "Featured",
    noDescription: "No description has been added for this project yet.",
    starsOne: "1 star",
    starsMany: "{count} stars",
    topicsAria: "Topic tags",
    github: "GitHub",
    githubAria: "Open {name} repository on GitHub in a new tab",
    liveDemo: "Live demo",
    demoAria: "Open live demo of {name} in a new tab",
  },
  about: {
    kicker: "01 — About",
    titleLine1: "Code, light and",
    titleItalic: "curiosity.",
    intro:
      "What makes a bank transaction look suspicious? I want the person reviewing it to understand how a model reached that conclusion. That’s why I work on explainable AI (XAI). I’m also interested in computer vision, recommendation systems and language models with retrieval-augmented generation.",
    interests: ["Kaggle", "Open source", "RAG / LLM"],
    technologiesHeading: "Tools I work with",
    technologiesAria: "Technology list",
  },
  contact: {
    kicker: "02 — Contact",
    titleLine1: "Got a project or",
    titleItalic: "a conversation?",
    titleLine3: "I'm here.",
  },
  footer: {
    tagline: "Built with Next.js under lamplight",
    github: "GitHub ↗",
    linkedin: "LinkedIn ↗",
  },
  time: {
    justNow: "just now",
    locale: "en",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { tr, en };

export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`,
  );
}
