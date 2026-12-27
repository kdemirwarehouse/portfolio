# A.Kadir Demir — Portfolyo

Kişisel portfolyo sitesi. Next.js (App Router), TypeScript, Tailwind CSS ve Framer Motion ile hazırlandı. Ana sayfadaki dört proje ve proje detayları yerel içerikten üretilir. `/projeler` arşivi GitHub API üzerinden sunucuda alınır ve saatlik önbelleklenir.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi
npm run start    # derlenmiş siteyi çalıştırır
npm run lint     # ESLint
```

`.env` dosyası gerekmez; site token kullanmaz.

## İçerik nerede değiştirilir?

- `src/config/site.ts` isim, iletişim bilgileri ve teknoloji listesini içerir.
- `src/i18n/dictionaries.ts` Türkçe ve İngilizce giriş, ilgi alanları ve arayüz metinlerini içerir.
- `src/config/projects.ts` ana sayfadaki kartların sırasını ve `/projeler/[slug]` sayfalarının içeriğini belirler.
- `public/projects/` proje ekran görüntülerini içerir. Portre için `public/me-hero.jpg` ve `public/me-hero-mobile.jpg` kullanılır.

### Öne çıkan proje ekleme

`projects` dizisine benzersiz bir `slug`, GitHub depo adı, ekran görüntüsü yolu, teknolojiler ve iki dilde proje öyküsü ekleyin. Çalışan bir demo varsa `demo` alanına adresini yazın. Kart ve detay sayfası aynı kaydı kullanır. Performans sonuçlarını güncellerken değerlendirme koşullarını da belirtin.

### Arşiv

`/projeler` sayfası ilk açılışta 12 kart gösterir. Arama, yüklenen tüm depoların adını, açıklamasını ve etiketlerini tarar. Fork'lar ve profil deposu hariç tutulur. GitHub açıklamaları özgün dilinde gösterilir.

## GitHub API ve hata durumu

Projeler `https://api.github.com/users/kdemirwarehouse/repos?per_page=100&sort=updated` adresinden sunucu tarafında, `next: { revalidate: 3600 }` ile çekilir. API hata verirse veya istek limiti dolarsa sayfa çökmez; "Projeler şu an yüklenemedi" mesajı ve GitHub profiline bir bağlantı gösterilir.

## Ortam değişkenleri

`NEXT_PUBLIC_SITE_URL` (isteğe bağlı): Open Graph ve canonical adresler için site URL'si. Verilmezse `https://kdemirwarehouse.vercel.app` kullanılır. Yayın adresiniz değişince bu değeri ayarlayın ya da `src/app/layout.tsx` içindeki varsayılanı güncelleyin.
