import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { content } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { identity, contact } = content;

export const metadata: Metadata = {
  title: `${identity.name} — ${identity.title}`,
  description: identity.headline,
  metadataBase: new URL("https://aryandaga.dev"),
  openGraph: {
    title: `${identity.name} — ${identity.title}`,
    description: identity.headline,
    type: "website",
  },
  authors: [{ name: identity.name, url: contact.github }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
