import type { Metadata } from "next";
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

export const metadata: Metadata = {
  // Absolute base for the link-preview image (opengraph-image.jpg).
  metadataBase: new URL("https://devansh-portfolio-hub.vercel.app"),
  title: {
    default: "Devansh Portfolio Hub",
    template: "%s | Devansh Portfolio Hub",
  },
  description:
    "Devansh Verma: co-founder of OffScript, builder of Regulr and Dineon, Codeforces Expert, and CS student at IIIT Lucknow. Works, projects, achievements, and Codeforces and LeetCode progress.",
  openGraph: {
    title: "Devansh Verma | Portfolio",
    description:
      "Co-founder of OffScript. Builder of Regulr and Dineon. Works, projects, achievements, and competitive programming progress.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
