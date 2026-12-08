import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import ClientLayout from "@/components/layout/ClientLayout";
import "@/styles/globals.scss";
import type { Metadata, Viewport } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://adaptiveworks.net";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adnan Said · Adaptive Works",
    template: "%s · Adaptive Works",
  },
  description:
    "Adnan Said builds websites and web apps for businesses, then runs the infrastructure underneath them. DevOps engineer and founder of Adaptive Workflow Consultancy, Birmingham, UK.",
  openGraph: {
    title: "Adnan Said · Adaptive Works",
    description: "Websites and apps, built and run by a DevOps engineer.",
    url: SITE_URL,
    siteName: "Adaptive Works",
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0f2440" },
  ],
};

// Applies the saved or system theme before first paint to avoid a flash.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark-mode")}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
