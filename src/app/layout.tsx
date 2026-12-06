import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { profile } from "@/data/profile";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const description = "Kevin Pizarro, desarrollador Frontend Junior en Huancayo, Perú. React, Next.js y TypeScript aplicados a proyectos reales del sector educativo.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: { default: "Kevin Pizarro | Desarrollador Frontend Junior", template: "%s | Kevin Pizarro" },
  description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: { type: "website", locale: "es_PE", title: "Kevin Pizarro | Desarrollador Frontend Junior", description, siteName: "Kevin Pizarro" },
  twitter: { card: "summary_large_image", title: "Kevin Pizarro | Desarrollador Frontend Junior", description },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f5f2fa" }, { media: "(prefers-color-scheme: dark)", color: "#100d17" }] };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})();` }} /></head><body className={`${inter.variable} ${spaceGrotesk.variable}`}><a href="#main" className="skip-link">Saltar al contenido</a><ThemeProvider>{children}</ThemeProvider></body></html>;
}
