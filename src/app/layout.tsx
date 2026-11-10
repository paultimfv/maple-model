import type { Metadata } from "next";
import { Schibsted_Grotesk, Geist_Mono } from "next/font/google";
import Ask from "@/components/ask";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-body" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "SYRUP model",
  description: "Interactive SYRUP valuation model with inputs from onchain data",
};

// applied before paint so a saved theme never flashes the other one; ?theme=light|dark forces one (handy for screenshots)
const themeScript = `try{var t=new URLSearchParams(location.search).get("theme")||localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="bg-page text-ink antialiased">
        {children}
        <footer className="mx-auto mt-16 max-w-6xl border-t-2 border-ink px-4 py-6 text-[12px] text-muted">
          Paul Timofeev. Inputs from <a className="underline" href="https://github.com/paultimfv/maple-pipeline">maple-pipeline</a>, refreshed daily. Dashboard: <a className="underline" href="https://maple-robinhood.vercel.app">maple-robinhood.vercel.app</a>. Not investment advice.
        </footer>
        <Ask site="maple-model" title="the SYRUP model" suggestions={["What are the model's starting assumptions?", "What P/S multiple does the model start with?", "How are buybacks calculated?"]} />
      </body>
    </html>
  );
}
