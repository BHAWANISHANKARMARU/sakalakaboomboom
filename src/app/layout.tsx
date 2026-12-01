import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_Devanagari, Nunito } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { ThemeProvider, themeInitScript } from "@/lib/theme";
import Navbar from "@/components/Navbar";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", weight: ["400", "500", "600", "700", "800"] });
const jb = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb" });

export const metadata: Metadata = {
  title: "C++ Seekho — Learn C++ in English, Hindi & Hinglish",
  description:
    "Learn C++ from zero to advanced and C++ for Data Structures, in super easy English, Hindi and Hinglish. Read, practice and solve tasks with a built-in compiler.",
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
            <Navbar />
            <main>{children}</main>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
