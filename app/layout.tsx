import type { Metadata } from "next";
import { Hind_Siliguri, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "600"],
  variable: "--font-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "E-Legal — The practice platform for Bangladesh's lawyers",
  description:
    "E-Legal brings case management, hearing schedules, client fees and source-checked AI legal research into one bilingual app for lawyers in Bangladesh.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `js` is added before hydration so scroll-reveal content doesn't flash.
    <html lang="en" className={`${poppins.variable} ${hindSiliguri.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
