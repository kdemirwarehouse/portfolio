import type { Lang } from "@/i18n/dictionaries";

type Story = {
  category: string;
  title: string;
  summary: string;
  alt: string;
  problem: string;
  solution: string;
  outcome: string;
};

export type Project = {
  slug: string;
  repo: string;
  image: string;
  demo?: string;
  technologies: string[];
  story: Record<Lang, Story>;
};

export const projects: Project[] = [
  {
    slug: "aegisgraph",
    repo: "aegisgraph",
    image: "/projects/aegisgraph.png",
    demo: "https://huggingface.co/spaces/kdemirwarehouse/aegisgraph",
    technologies: ["FastAPI", "LightGBM", "SHAP", "NetworkX"],
    story: {
      tr: {
        category: "Bankacılık · XAI",
        title: "AegisGraph",
        summary: "Şüpheli banka işlemlerini tespit eden ve her alarmın gerekçesini analiste gösteren bir dolandırıcılık tespit sistemi.",
        alt: "AegisGraph panelinde işlem akışı ve risk alarmları",
        problem: "Bir işlemi tek başına incelemek, aynı cihazı kullanan hesaplar arasındaki ilişkiyi gözden kaçırabiliyor. Analistin hem bu bağlantıları hem de işlemin neden işaretlendiğini görmesi gerekiyor.",
        solution: "12 kuralı bir risk modeliyle birleştirdim. NetworkX ile hesaplar arasındaki bağlantıları çıkardım. Analist, tetiklenen kuralları ve SHAP ile her özelliğin model skoruna katkısını inceleyebiliyor.",
        outcome: "Zamana göre ayrılan 13.600 işlemlik test kümesinde 140 dolandırıcılık vakası vardı. 0,70 eşikte kurallar tek başına vakaların %50’sini, hibrit sistem %89,3’ünü yakaladı. Hibrit sistemin ürettiği alarmların %80,1’i doğruydu.",
      },
      en: {
        category: "Banking · XAI",
        title: "AegisGraph",
        summary: "A fraud detection system that flags suspicious banking transactions and shows analysts what triggered each alert.",
        alt: "Transaction stream and risk alerts on the AegisGraph dashboard",
        problem: "Reviewing one transaction at a time can hide connections between accounts sharing a device. Analysts need to see those links and understand why a payment was flagged.",
        solution: "I combined 12 rules with a risk model and used NetworkX to trace links between accounts. Analysts can inspect the rules that fired and see how each feature contributed to the score using SHAP.",
        outcome: "The time-based test split contained 140 fraud cases among 13,600 transactions. At a threshold of 0.70, the rules caught 50% of cases. The hybrid system caught 89.3% with 80.1% precision.",
      },
    },
  },
  {
    slug: "banking-fraud-rag",
    repo: "banking-fraud-rag",
    image: "/projects/banking-fraud-rag.png",
    technologies: ["LangChain", "Qdrant", "FastAPI", "Ollama"],
    story: {
      tr: {
        category: "Bankacılık · RAG",
        title: "Banking Fraud RAG",
        summary: "Banka dolandırıcılığıyla ilgili soruları 20 resmi yayına dayanarak cevaplayan ve her cümlenin kaynağını, tarihini gösteren soru-cevap sistemi.",
        alt: "Banking Fraud RAG arayüzünde kaynak numaralı cevap, tarihli belgeler ve parça skorları",
        problem: "Dolandırıcılıkla ilgili resmi bilgiler BDDK, TCMB, MASAK ve TBB’nin ayrı belgelerine dağılmış durumda. Dil modelleri ise bilmedikleri konuda da emin bir dille yazabiliyor. Bu alanda yanlış cevap, cevapsız kalmaktan daha zararlı.",
        solution: "AegisGraph şüpheli işlemleri yakalıyor; bu projede ise resmi belgelerden soru cevaplayan bir sistem kurdum. Anlam ve kelime aramasını birleştirip sonuçları yeniden sıralıyorum. Yerelde çalışan dil modeli yalnızca bulunan parçalara dayanıyor, geçerli kaynak gösteremezse sistem “Bilmiyorum” diyor.",
        outcome: "Sistemi 60 test sorusuyla ölçtüm. Cevabı belgelerde olan 36 sorunun 34’ünü doğru parçayı kaynak göstererek cevapladı, cevabı olmayan 24 sorunun 23’ünde “Bilmiyorum” dedi. Yine de geçerli kaynak gösterip eksik veya yanlış cevap verebiliyor; soruları da henüz bir alan uzmanı doğrulamadı.",
      },
      en: {
        category: "Banking · RAG",
        title: "Banking Fraud RAG",
        summary: "A question answering system for banking fraud that relies on 20 official Turkish publications and shows the source and date behind every sentence.",
        alt: "Answer with numbered citations, dated documents and passage scores in Banking Fraud RAG",
        problem: "Official guidance on fraud is scattered across documents from Turkish regulators, the central bank and the banks association. Language models can sound confident even when they don’t know. In this field, a wrong answer does more harm than no answer.",
        solution: "AegisGraph flags suspicious transactions. Here I built a system that answers questions from official documents instead. It combines semantic and keyword search, then reranks the results. A local language model may only use those passages, and the system says “I don’t know” when it can’t cite a valid source.",
        outcome: "I measured it on 60 test questions. It cited the right passage for 34 of the 36 questions the documents answer, and said “I don’t know” to 23 of the 24 they don’t. An answer can still be incomplete or wrong despite a valid citation, and no domain expert has checked the questions yet.",
      },
    },
  },
  {
    slug: "smart-locker",
    repo: "smart-locker-ml-project",
    image: "/projects/smart-locker.png",
    technologies: ["Python", "FastAPI", "SQLite"],
    story: {
      tr: {
        category: "Teslimat · Talep tahmini",
        title: "Smart Locker",
        summary: "Yurt ve ofislerde paketlere uygun dolap gözünü atayan ve görevlilere yoğun saatleri önceden gösteren teslimat uygulaması.",
        alt: "Smart Locker görevli ekranında dolap gözleri ve yoğunluk tahmini",
        problem: "Danışmada biriken paketleri elle takip etmek zaman alıyor. Mesai dışında gelen alıcılar paketlerine ulaşamıyor, görevliler ise dolabın ne zaman dolacağını kestiremiyor.",
        solution: "Kurye, alıcı ve görevli için ayrı akışlar tasarladım. Sistem pakete uygun en küçük boş gözü seçiyor. Alıcı altı haneli kodla paketi teslim alırken görevli doluluğu ve geciken paketleri izliyor.",
        outcome: "Simülasyonda yedi günlük geçmiş biriktiğinde panel, sonraki 24 saatin en yoğun üç saatini gösteriyor. Tahmin hatasını son yedi günlük veride basit ortalama yöntemiyle karşılaştırıyorum.",
      },
      en: {
        category: "Delivery · Forecasting",
        title: "Smart Locker",
        summary: "A parcel locker app for dorms and offices that assigns compartments by size and forecasts peak hours for staff.",
        alt: "Locker occupancy and demand forecasts on the operator screen",
        problem: "Reception staff have to track parcels by hand. Residents miss pickups after hours and staff have little warning when the lockers are about to fill up.",
        solution: "I designed separate flows for couriers, recipients and staff. The system picks the smallest available compartment that fits. Recipients collect parcels using a six-digit code while staff monitor occupancy and overdue pickups.",
        outcome: "After seven days of simulated history, the dashboard highlights the three busiest hours expected in the next 24 hours. I compare forecast errors against a simple average on the last seven days of data.",
      },
    },
  },
  {
    slug: "mardin-audio-guide",
    repo: "mardin-audio-guide",
    image: "/projects/mardin.png",
    demo: "https://mardin-audio-guide.vercel.app",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "OpenStreetMap"],
    story: {
      tr: {
        category: "Kültür · Mobil web",
        title: "Mardin Sesli Rehber",
        summary: "Mardin’in tarihi yapılarını QR kodla veya haritadan keşfetmeyi ve hikâyelerini çevrimdışı dinlemeyi sağlayan iki dilli rehber.",
        alt: "Mardin Sesli Rehber’de tarihi yapıların üç boyutlu şehir görünümü",
        problem: "Tarihi bir yapının önünde duran ziyaretçi, yapının adını bilmeden hikâyesine ulaşmak istiyor. Dar sokaklarda internet bağlantısı her zaman yeterli olmayabiliyor.",
        solution: "Her yapı için tek bir sayfa hazırladım. Ziyaretçi QR kodu okutarak ya da haritadaki işarete dokunarak bu sayfayı açabiliyor. Metni ve ses kaydını birlikte telefona kaydedebiliyor.",
        outcome: "Ziyaretçiler kaydettikleri anlatımları bağlantı olmadan da açabiliyor. Türkçe içeriğe İngilizce çeviri eşlik ediyor. Yöneticiler tüm yapıların QR etiketlerini tek bir PDF olarak yazdırabiliyor.",
      },
      en: {
        category: "Heritage · Mobile web",
        title: "Mardin Audio Guide",
        summary: "A bilingual guide to Mardin’s historic buildings with QR codes, an interactive map and offline listening.",
        alt: "Historic landmarks in the 3D city view of Mardin Audio Guide",
        problem: "A visitor standing in front of a building may not know its name. Mobile reception can also be unreliable along the narrow streets.",
        solution: "I gave each building a page that visitors can open from a QR code or a map pin. They can save the text and recording together on their phone.",
        outcome: "Saved stories remain available offline. The guide includes Turkish content and an English translation. Administrators can print all QR labels from a single PDF.",
      },
    },
  },
  {
    slug: "object-tracking",
    repo: "object-track-first",
    image: "/projects/tracking.png",
    technologies: ["Python", "YOLOv11", "ByteTrack", "OpenCV"],
    story: {
      tr: {
        category: "Bilgisayarlı görü",
        title: "Nesne Takibi",
        summary: "Videodaki nesneleri kareler boyunca takip ederek sanal bir çizgiden geçenleri sınıflarına göre sayan görüntü işleme projesi.",
        alt: "Kavşak görüntüsünde takip kutuları ve nesne kimlikleri",
        problem: "Bir nesne videonun onlarca karesinde görünebilir. Her karedeki tespitleri toplamak aynı nesneyi tekrar tekrar saymaya yol açar.",
        solution: "YOLOv11 ile nesneleri tespit edip ByteTrack ile kareler arasında eşleştirdim. Her nesnenin kimliğini ve izlediği yolu kullanarak sanal çizgiyi geçip geçmediğini kontrol ediyorum.",
        outcome: "İşlenmiş videoda hareket izleri, sınıf bazında sayılar ve anlık kare hızı birlikte görülebiliyor. Çıktıyı kaydedip çizgi geçişlerini sonradan incelemek mümkün.",
      },
      en: {
        category: "Computer vision",
        title: "Object Tracking",
        summary: "A computer vision pipeline that follows objects across video frames and counts line crossings by class.",
        alt: "Intersection with object tracking boxes and IDs",
        problem: "An object can appear in dozens of frames. Adding up detections across frames counts the same object repeatedly.",
        solution: "I used YOLOv11 for detection and ByteTrack to associate detections across frames. Each track has an ID and a path that I use to check whether the object crossed a virtual line.",
        outcome: "The processed video displays motion trails, counts by class and live frame rate. The annotated output can be saved to review crossings later.",
      },
    },
  },
];
