import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Caveat, Inter } from "next/font/google";
import localFont from "next/font/local";

import { PRODUCT_NAME } from "@/lib/brand";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

// General Sans is not on Google Fonts, so it is self-hosted from app/fonts.
// Every heading on the page is the 600 weight, so that is the only file.
const generalSans = localFont({
  src: "./fonts/GeneralSans-Semibold.woff2",
  weight: "600",
  style: "normal",
  variable: "--font-general-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PRODUCT_NAME} - Client portal`,
  description: `Send clients one link. ${PRODUCT_NAME} collects files, forms and answers, and reminds them about what's missing. No passwords. Free 14-day trial.`,
};

// Google Analytics 4 measurement ID. It is public by design (it is in the page
// source whenever analytics runs), so it lives here rather than in a build
// variable the host has to remember. Only production builds load it, so
// `pnpm dev` sends nothing to the real property.
const GOOGLE_ANALYTICS_ID = "G-MEE8NZ3GF2";
const ANALYTICS_ENABLED = process.env.NODE_ENV === "production";

// Says in the browser console whether this build has Google Analytics, so a
// deployed site can be checked from DevTools without reading the page source.
const ANALYTICS_STATUS_SCRIPT = ANALYTICS_ENABLED
  ? `console.info(${JSON.stringify(`[${PRODUCT_NAME}] Google Analytics is on: ${GOOGLE_ANALYTICS_ID}`)});`
  : `console.info(${JSON.stringify(`[${PRODUCT_NAME}] Google Analytics is off in development.`)});`;

// No auth provider here: sign-in and sign-up live entirely in the provider app.
// suppressHydrationWarning: the theme script sets `data-theme` on <html>
// before React hydrates. It is a plain inline <script> rather than next/script
// because Next queues even `beforeInteractive` inline scripts behind its async
// runtime, which is too late to stop an explicit Light/Dark choice flashing the
// other theme on load.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${caveat.variable} ${generalSans.variable} h-full scroll-smooth antialiased`}
    >
      <head>
      <meta name="google-site-verification" content="uvnxPZYjjALCQ8ALaRHLP5bPp-0QaTqizol71uWvOEg" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: ANALYTICS_STATUS_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
      {ANALYTICS_ENABLED ? <GoogleAnalytics gaId={GOOGLE_ANALYTICS_ID} /> : null}
    </html>
  );
}
