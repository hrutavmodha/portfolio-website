import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
  themeColor: "#000000",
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
    ...(siteUrl
      ? {
          images: [
            {
              url: "/assets/avatar.jpg",
              width: 400,
              height: 400,
              alt: "Hrutav Modha",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description:
      "Final-Year Diploma Student from India exploring compilers, web runtimes, backend systems, and full-stack platforms.",
    ...(siteUrl ? { images: ["/assets/avatar.jpg"] } : {}),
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
      <body className="min-h-screen bg-[#000000] text-[#f8fafc] flex flex-col font-sans selection:bg-amber-400/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
