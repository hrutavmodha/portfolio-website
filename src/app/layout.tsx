import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";
import { PERSONAL_INFO } from "@/data/projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "Hrutav Modha | Final-Year Diploma Student";
const SITE_DESCRIPTION =
  "Personal portfolio of Hrutav Modha, a Final-Year Diploma Student from India exploring compilers, web runtimes, backend systems, and full-stack platforms.";
const PREVIEW_IMAGE = {
  url: PERSONAL_INFO.avatarUrl,
  width: 512,
  height: 512,
  alt: PERSONAL_INFO.name,
} as const;

function resolveSiteUrl(): URL | undefined {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : undefined) ||
    (process.env.VERCEL_URL?.trim()
      ? `https://${process.env.VERCEL_URL.trim()}`
      : undefined);

  if (!configured) {
    return undefined;
  }

  try {
    return new URL(configured);
  } catch {
    return undefined;
  }
}

const siteUrl = resolveSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0F14",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Hrutav Modha",
    "Software Developer",
    "DriftJS",
    "Bytecode Virtual Machine",
    "Smex Store",
    "Par Score Calculator",
    "Web Runtime",
    "TypeScript",
  ],
  authors: [{ name: "Hrutav Modha", url: "https://github.com/hrutavmodha" }],
  openGraph: {
    title: SITE_TITLE,
    description:
      "Final-Year Diploma Student from India exploring compilers, web runtimes, backend systems, and full-stack platforms.",
    ...(siteUrl ? { url: siteUrl.toString() } : {}),
    siteName: "Hrutav Modha Portfolio",
    type: "website",
    images: [PREVIEW_IMAGE],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description:
      "Final-Year Diploma Student from India exploring compilers, web runtimes, backend systems, and full-stack platforms.",
    images: [PREVIEW_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0B0F14] text-[#E6EDF3] flex flex-col font-sans selection:bg-[#7DD3FC]/30 selection:text-[#E0F2FE]">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
