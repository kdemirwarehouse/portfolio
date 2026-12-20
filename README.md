# A.Kadir Demir — Portfolyo

Kişisel portfolyo sitesi. Next.js (App Router), TypeScript, Tailwind CSS ve Framer Motion ile hazırlandı. GitHub projeleri sunucu tarafında GitHub API'den çekilir ve saatlik önbelleklenir.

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

Tüm kişisel bilgiler `src/config/site.ts` içindedir:

- `name`, `email`, `githubUsername`: isim, e-posta ve GitHub hesabı.
- `email`: iletişim bölümündeki e-posta (şu an yer tutucu: `eposta@ornek.com`).
- `interests`, `technologies`: Hakkımda bölümündeki ilgi alanları ve teknoloji listesi.

### Öne çıkan projeler

`src/config/site.ts` içindeki `featuredRepos` dizisine GitHub'daki **tam repo adlarını** yazın. Dizideki sıra korunur ve bu repolar projeler bölümünün en üstünde daha büyük kartlarla gösterilir:

```ts
featuredRepos: ["aegisgraph", "smart-locker-ml-project", "mardin-audio-guide"],
```

Repo adı yanlış yazılırsa o repo öne çıkanlarda görünmez, normal listeye düşer. Fork'lar ve `kdemirwarehouse` profil reposu her zaman dışarıda bırakılır.

## GitHub API ve hata durumu

Projeler `https://api.github.com/users/kdemirwarehouse/repos?per_page=100&sort=updated` adresinden sunucu tarafında, `next: { revalidate: 3600 }` ile çekilir. API hata verirse veya istek limiti dolarsa sayfa çökmez; "Projeler şu an yüklenemedi" mesajı ve GitHub profiline bir bağlantı gösterilir.

## Yapı

```
src/
  app/            layout (fontlar, metadata, OG), page, globals.css, icon
  components/     hero, projeler, filtreli liste, kartlar, hakkımda, iletişim, footer
  config/site.ts  isim, e-posta, teknolojiler, öne çıkan projeler\n  i18n/           TR/EN sözlükleri\n  components/     language-provider (dil durumu ve değiştirici)
  lib/github.ts   GitHub veri katmanı ve göreli tarih biçimlendirme
  lib/languages.ts dil renkleri
public/me.jpg     hero ve Open Graph fotoğrafı
```

## Ortam değişkenleri

`NEXT_PUBLIC_SITE_URL` (isteğe bağlı): Open Graph ve canonical adresler için site URL'si. Verilmezse `https://kdemirwarehouse.vercel.app` kullanılır. Yayın adresiniz değişince bu değeri ayarlayın ya da `src/app/layout.tsx` içindeki varsayılanı güncelleyin.
