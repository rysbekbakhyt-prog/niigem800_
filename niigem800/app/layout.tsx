import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Niigem800 — Нийгэм судлал ЭЕШ дайындық платформасы",
  description:
    "Моңғолиядағы Нийгэм судлал пәнінен ЭЕШ емтиханына дайындалуға арналған заманауи онлайн білім беру платформасы. Баян-Өлгий аймағы.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kk" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
