import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cozy Vibes Vault | Lounge, Restaurant & Shortlet in Lagos | Iju Road",
  description: "Lagos ultimate lifestyle destination! Premium lounge & bar, delicious restaurant, comfortable shortlet rooms. Iju Road beside Heritage Center. Call 0803 624 5880",
  keywords: "lounge Lagos, restaurant Ifako-Ijaiye, shortlet Lagos, Cozy Vibes Vault, Iju Road lounge",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
