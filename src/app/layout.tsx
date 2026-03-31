import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EVE OS — Your brand. Running itself.",
  description:
    "EVE OS is an autonomous AI agent team that runs your personal brand — content, outreach, analytics, and product — while you focus on creating.",
  keywords: ["AI agents", "personal brand", "automation", "content creation", "EVE OS"],
  authors: [{ name: "Theo Graeser", url: "https://x.com/theograeser" }],
  openGraph: {
    title: "EVE OS — Your brand. Running itself.",
    description:
      "An autonomous AI agent team that runs your personal brand while you focus on creating.",
    url: "https://eveos.dev",
    siteName: "EVE OS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EVE OS — Your brand. Running itself.",
    description:
      "An autonomous AI agent team that runs your personal brand while you focus on creating.",
    creator: "@eveosdev",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
