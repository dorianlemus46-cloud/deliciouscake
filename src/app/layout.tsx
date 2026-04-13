import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Delicious Cake — Pasteles personalizados en Michoacán",
  description:
    "Pasteles de fondant 100% personalizados, mesas de postres, cupcakes y más. Para bodas, XV años, cumpleaños y toda celebración. Envío a domicilio en Michoacán.",
  openGraph: {
    title: "Delicious Cake — Pasteles personalizados en Michoacán",
    description:
      "Pasteles de fondant 100% personalizados, mesas de postres, cupcakes y más. Para bodas, XV años y toda celebración.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
