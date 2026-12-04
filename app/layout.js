import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { FRIEND } from "@/lib/content";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: `Happy Birthday, ${FRIEND}`,
  description: `The case for ${FRIEND}: a small birthday surprise for a future advocate, presented by a friend who rests the case.`,
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

// Hides intro elements before first paint (no flash), with a safety net:
// if GSAP hasn't started within 4s, everything is shown as plain content.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js-ready');setTimeout(function(){if(!d.classList.contains('gsap-live'))d.classList.remove('js-ready')},4000)})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
