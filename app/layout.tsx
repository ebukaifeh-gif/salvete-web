import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://salvete.xyz"),
  title: {
    default: "Salvete | Digital Concierge for Exceptional Stays",
    template: "%s | Salvete",
  },
  description: "See how Salvete helps short-let operators answer repeat guest questions, surface useful services and organise requests—then experience the interactive Aster House demo.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "Salvete",
    title: "Salvete | A better guest experience, beautifully organised",
    description: "A tailored digital concierge for short-let apartments, serviced residences and boutique stays.",
    images: [{
      url: "/salvete-preview.png",
      width: 1200,
      height: 630,
      alt: "Salvete — digital concierge for exceptional stays",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salvete | Digital Concierge for Exceptional Stays",
    description: "A tailored digital concierge for short-let apartments, serviced residences and boutique stays.",
    images: ["/salvete-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="prefetch" href="/" as="document" />
        <link rel="prefetch" href="/product" as="document" />
        <link rel="prefetch" href="/for-operators" as="document" />
        <link rel="prefetch" href="/contact" as="document" />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prerender: [{ urls: ["/", "/product", "/for-operators", "/contact"], eagerness: "moderate" }],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
