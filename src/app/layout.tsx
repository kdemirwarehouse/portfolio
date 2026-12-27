import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { LanguageProvider } from "@/components/language-provider";
import { Spotlight } from "@/components/spotlight";
import { site } from "@/config/site";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kdemirwarehouse.vercel.app";

const description = `${site.name} — Forward Deployed Engineer. Fintech ve bankacılık için yapay zekâ, açıklanabilir modeller ve yazılım projeleri.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Portfolyo`,
    template: `%s — ${site.name}`,
  },
  description,
  keywords: [
    "A.Kadir Demir",
    "Abdulkadir Demir",
    "kdemirwarehouse",
    "Forward Deployed Engineer",
    "portfolyo",
    "yazılım geliştirici",
    "yapay zekâ",
    "makine öğrenmesi",
    "görüntü işleme",
  ],
  authors: [{ name: site.name, url: site.githubUrl }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: `${site.name} — Portfolyo`,
    title: `${site.name} — Portfolyo`,
    description,
    images: [
      {
        url: "/me-hero.jpg",
        width: 2560,
        height: 1440,
        alt: `${site.name}'in masa lambası ışığında çekilmiş portresi`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Portfolyo`,
    description,
    images: ["/me-hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="grain vignette relative flex min-h-full flex-col bg-night text-cream">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-night"
        >
          İçeriğe geç
        </a>
        <LanguageProvider>
          <MotionProvider>
            <Spotlight />
            {children}
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
