import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_Devanagari, Nunito } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { ThemeProvider, themeInitScript } from "@/lib/theme";
import { siteName, siteUrl } from "@/lib/site";
import Navbar from "@/components/Navbar";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", weight: ["400", "500", "600", "700", "800"] });
const jb = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Free Online C++ and Python Courses`,
    template: `%s | ${siteName}`,
  },
  openGraph: { siteName, type: "website" },
  description:
    "Learn C++, Python and AI/ML in English, Hindi and Hinglish. Practice with runnable examples, quizzes and coding tasks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${nunito.variable} ${deva.variable} ${jb.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <LangProvider>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: siteName, url: siteUrl }).replace(/</g, "\\u003c"),
              }}
            />
            <Navbar />
            <main>{children}</main>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
