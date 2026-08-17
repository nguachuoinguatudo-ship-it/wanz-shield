import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WANZ SHIELD - Enterprise Security API & Cloudflare-Grade Gateway",
  description: "Next-gen Anti-Bot, Anti-DDoS, Rate Limiting & Challenge Edge API powered by WANZ. Ready for Vercel Deployment.",
  keywords: ["Wanz Shield", "Security API", "Cloudflare alternative", "Anti DDoS", "Anti Bot", "Rate Limiting", "Captcha API", "Vercel Security"],
  authors: [{ name: "WANZ" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#040711] text-gray-100 antialiased selection:bg-[#00f0ff] selection:text-black">
        {children}
      </body>
    </html>
  );
}
