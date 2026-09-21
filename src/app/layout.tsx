import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kevin Pizarro Brañez — Desarrollador Frontend",
  description:
    "Portafolio de Kevin Andree Pizarro Brañez. Desarrollador Frontend especializado en React, TypeScript, Next.js y JavaScript. Ingeniero de Sistemas con experiencia en proyectos web institucionales y aplicaciones innovadoras.",
  keywords: [
    "Kevin Pizarro",
    "Desarrollador Frontend",
    "React",
    "TypeScript",
    "Next.js",
    "JavaScript",
    "Portfolio",
    "Web Developer",
    "Huancayo",
    "Perú",
  ],
  authors: [{ name: "Kevin Andree Pizarro Brañez" }],
  creator: "Kevin Andree Pizarro Brañez",
  openGraph: {
    type: "website",
    locale: "es_PE",
    title: "Kevin Pizarro Brañez — Desarrollador Frontend",
    description:
      "Desarrollador Frontend especializado en React, TypeScript y Next.js. Ingeniero de Sistemas creando experiencias web modernas y performantes.",
    siteName: "Kevin Pizarro Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Pizarro Brañez — Desarrollador Frontend",
    description:
      "Desarrollador Frontend especializado en React, TypeScript y Next.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <ThemeProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
