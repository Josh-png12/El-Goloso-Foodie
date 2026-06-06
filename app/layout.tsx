import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Goloso Foodie — Food Blogger · Riohacha, La Guajira",
  description:
    "Influencer gastronómico en Riohacha y La Guajira. Publicidad para negocios de comida. 21.2K seguidores, 248K views/mes. ¡Que Meke!",
  openGraph: {
    title: "El Goloso Foodie",
    description: "Publicidad gastronómica en Riohacha y La Guajira",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Nunito:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
