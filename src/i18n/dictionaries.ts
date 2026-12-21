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
    cta: "Projeleri gör",
    github: "GitHub",
    scroll: "Kaydır",
    scrollLabel: "Aşağı kaydır: Hakkımda bölümüne git",
  },
  projects: {
    kicker: "00 — Projeler",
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
    countWithLang: "{count} proje · {lang}",
    featured: "Öne çıkanlar",
    allProjects: "Tüm projeler",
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
      "Karmaşık problemleri gerçek kullanıcının yanında çözmeyi seviyorum: ihtiyacı yerinde anlamak, hızlı bir prototip kurmak ve onu üretimde güvenle çalışan bir sisteme dönüştürmek. Yapay zekâ, görüntü işleme ve yazılım mimarisi bu işte kullandığım araçlar.",
    interests: [
      "Yapay Zekâ / Makine Öğrenmesi",
      "Görüntü İşleme",
      "Yazılım Mimarisi",
    ],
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
    cta: "See projects",
    github: "GitHub",
    scroll: "Scroll",
    scrollLabel: "Scroll down to the About section",
  },
  projects: {
    kicker: "00 — Projects",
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
    countWithLang: "{count} projects · {lang}",
    featured: "Featured",
    allProjects: "All projects",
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
      "I like solving messy, real-world problems next to the people who live with them: understanding the need on site, shipping a working prototype fast, and turning it into a system that holds up in production. AI, computer vision and software architecture are the tools I reach for.",
    interests: ["AI / Machine Learning", "Computer Vision", "Software Architecture"],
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
