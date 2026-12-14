import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.person} — ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Designer 3D, UI/UX et frontend Next.js pour startups. Modélisation, VFX, interfaces et web 3D — de l'idée au produit. Basé à Cotonou.",
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    title: `${site.person} — ${site.title}`,
    description:
      "3D, UI/UX et développement web pour startups. De l'idée au produit.",
    images: [{ url: "/brand/logo.png", alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.person} — ${site.title}`,
    description: "3D · UI/UX · Next.js pour startups",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">{children}</body>
    </html>
  );
}
