import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo — Asistente IA para Franquicias",
  description: "Demo funcional del asistente con conocimiento de marca",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.31.0/dist/tabler-icons.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
