export const metadata = {
  title:
    "Cozy Vibes Vault | Lounge, Restaurant & Shortlet in Lagos",
  description:
    "Premium lounge, restaurant & shortlet on Iju Road. Eat. Drink. Vibe. Stay.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}