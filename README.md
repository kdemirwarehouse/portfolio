<h1 align="center">A.Kadir Demir</h1>

<p align="center">
  <strong>Forward Deployed Engineer</strong><br>
  Fintech · Bankacılık · Açıklanabilir yapay zekâ
</p>

<p align="center">
  <a href="https://kdemirwarehouse.vercel.app"><strong>kdemirwarehouse.vercel.app ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://kdemirwarehouse.vercel.app/projeler">Proje arşivi</a>
  &nbsp; · &nbsp;
  <a href="https://kdemirwarehouse.vercel.app/#iletisim">İletişim</a>
</p>

<a href="https://kdemirwarehouse.vercel.app">
  <img src="docs/intro.gif" width="100%" alt="Kamera masa lambasından Kadir’e kayıyor, ardından portfolyonun giriş ekranı görünüyor.">
</a>

## Lambanın altındaki işler

Bir banka işlemi neden şüpheli görünür? Bir teslimat dolabı en çok hangi saatlerde kullanılır? Bu portfolyoda, sahada karşılaşılan soruları nasıl yazılım projelerine dönüştürdüğümü anlatıyorum. Her projenin Türkçe ve İngilizce sayfasında problemi, teknik kararlarımı ve sonucu bulabilirsin.

| Proje | Ne yapıyor? | Teknolojiler |
| --- | --- | --- |
| [AegisGraph](https://kdemirwarehouse.vercel.app/projeler/aegisgraph) | Şüpheli banka işlemlerini işaretliyor ve her alarmın gerekçesini analiste gösteriyor. | LightGBM, SHAP, NetworkX |
| [Smart Locker](https://kdemirwarehouse.vercel.app/projeler/smart-locker) | Paketlere uygun dolap gözünü seçiyor ve yoğun saatleri tahmin ediyor. | Python, FastAPI, SQLite |
| [Mardin Sesli Rehber](https://kdemirwarehouse.vercel.app/projeler/mardin-audio-guide) | Mardin’in tarihi yapılarını keşfetmeyi ve hikâyelerini çevrimdışı dinlemeyi sağlıyor. | Next.js, TypeScript, PostgreSQL |
| [Nesne Takibi](https://kdemirwarehouse.vercel.app/projeler/object-tracking) | Videodaki nesneleri takip ediyor ve çizgiden geçenleri sınıflarına göre sayıyor. | YOLOv11, ByteTrack, OpenCV |

## Kendi ortamında çalıştır

Siteyi [doğrudan tarayıcıda açabilir](https://kdemirwarehouse.vercel.app) veya aşağıdaki komutlarla bilgisayarında çalıştırabilirsin. **Node.js 20.9 veya üzeri** ve npm yeterli. API anahtarı ya da `.env` dosyası gerekmiyor.

```bash
git clone https://github.com/kdemirwarehouse/portfolio.git
cd portfolio
npm ci
npm run dev
```

Tarayıcıda [localhost:3000](http://localhost:3000) adresini aç. İlk derlemede yazı tiplerinin yüklenmesi için internet bağlantısı gerekir.

Kendi Vercel hesabında bir kopya oluşturmak için aşağıdaki düğmeyi kullanabilirsin.

[![Vercel ile yayınla](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkdemirwarehouse%2Fportfolio)

<details>
<summary><strong>İçeriği düzenleme ve yayınlama</strong></summary>

Site Next.js App Router, TypeScript, Tailwind CSS ve Framer Motion ile hazırlandı.

| İçerik | Dosya |
| --- | --- |
| İsim, iletişim ve teknolojiler | [site.ts](src/config/site.ts) |
| Türkçe ve İngilizce metinler | [dictionaries.ts](src/i18n/dictionaries.ts) |
| Öne çıkan projeler, sıralama ve detay sayfaları | [projects.ts](src/config/projects.ts) |
| Proje ekran görüntüleri | [public/projects](public/projects) |
| GitHub arşivinin veri kaynağı | [github.ts](src/lib/github.ts) |
| Renkler, film greni ve portre maskesi | [globals.css](src/app/globals.css) |

Yeni bir proje eklemek için `projects` dizisinde benzersiz bir `slug` belirle. Depo adını, ekran görüntüsünü, teknolojileri ve iki dilde proje metinlerini ekle. Ana sayfa kartı ve detay sayfası aynı kayıttan oluşturulur.

Arşiv, GitHub API üzerinden en son güncellenen 100 depoyu alır. Fork’ları ve profil deposunu filtreler. Sonuçları bir saat önbellekte tutar ve 12’şer kart halinde gösterir. GitHub’a ulaşılamadığında öne çıkan projeler ve detay sayfaları erişilebilir kalır.

Üretim sürümünü yerelde kontrol etmek için geliştirme sunucusunu durdurup şu komutları çalıştır.

```bash
npm run lint
npm run build
npm start
```

Kendi adresinde yayınlarken `NEXT_PUBLIC_SITE_URL` değerini derlemeden önce tam HTTPS adresinle ayarla. Site bu adresi arama motorları ve sosyal medya önizlemeleri için kullanır.

</details>
