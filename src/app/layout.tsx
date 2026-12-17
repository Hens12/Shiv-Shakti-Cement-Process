import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shiv Shakti Precast | Premium Precast Concrete Solutions",
  description: "Manufacturer of premium precast compound walls, drainage covers, fencing poles, door frames, and precast rooms. Design your compound wall in 3D.",
  keywords: "precast concrete, compound wall, drainage cover, fencing pole, door frame, precast room, 3D configurator",
  openGraph: {
    title: "Shiv Shakti Precast | Precast Concrete Solutions Built for Strength & Style",
    description: "Design your compound wall in 3D. Premium precast concrete products manufactured for durability and style.",
    type: "website",
    images: ["/images/logo.png"],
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
