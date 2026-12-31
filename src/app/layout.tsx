import type { Metadata } from "next";
import { Inter, Noto_Serif_Display, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600"],
});
const notoSerifDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["800"],
});

export const metadata: Metadata = {
  title: "Tomi Campbell | Senior Product Designer",
  description: "Senior product designer who owns problems end to end, across fintech, public media and healthcare scheduling. Case studies with the research, the trade-offs and a project that did not ship.",
};

import Link from "next/link";
import Header from "@/components/Header";
import Providers from "@/components/Providers";
import { Magnetic } from "@/components/motion/Pointer";
import { WordsRise } from "@/components/motion/Reveal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} ${notoSerifDisplay.variable} font-sans antialiased bg-black text-white`}>
        <Providers>
        {/* Navigation Header */}
        <Header />

        {children}

        {/* Footer */}
        <footer id="contact" className="bg-black border-t border-white/10 py-24 px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <WordsRise
              text="Let's solve real world problems with design together."
              className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 max-w-2xl leading-tight"
            />
            <Magnetic strength={0.15} className="mb-16">
            <a 
              href="mailto:campbelltomike@gmail.com" 
              className="text-2xl md:text-3xl text-white/80 hover:text-[#FF6B00] border-b border-white/30 hover:border-[#FF6B00] transition-all pb-1"
            >
              campbelltomike@gmail.com
            </a>
            </Magnetic>
            
            <div className="w-full flex flex-col md:flex-row justify-between items-center text-white/50 text-sm border-t border-white/10 pt-12">
              <p>Copyright © Tomike Campbell, 2026</p>
              <div className="flex space-x-6 mt-6 md:mt-0">
                <a 
                  href="https://www.linkedin.com/in/tomikecampbell/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-[#FF6B00] transition-colors uppercase tracking-widest"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </footer>
        </Providers>
      </body>
    </html>
  );
}
