import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// The app's own faces, used only inside the Product section's preview, which
// sits below the fold: not preloaded, so they don't compete with Poppins.
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-app",
  display: "swap",
  preload: false,
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-app-serif",
  display: "swap",
  preload: false,
});

const title = "eLegal UK — The practice platform for UK law firms";
const description =
  "Matters, billing and compliance in one place for UK law firms, with AI legal research drafted from official legislation and cited to the section.";

// Shared links show a card (title, description and app/opengraph-image.tsx).
// Set NEXT_PUBLIC_SITE_URL to the live address so the card's image URL is absolute.
export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title,
  description,
  openGraph: { title, description, siteName: "eLegal UK", locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${poppins.variable} ${plusJakarta.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
