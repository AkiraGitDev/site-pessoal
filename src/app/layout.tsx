import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Raleway } from "next/font/google";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Fontes das marcas na linha do tempo (experience.tsx); ficam abaixo da dobra. */
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], preload: false });
const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  title: "Thiago Akira | Engenheiro de Software",
  description:
    "Engenheiro de Software focado em mobile com React Native & TypeScript. São Luís, MA.",
  openGraph: {
    title: "Thiago Akira | Engenheiro de Software",
    description:
      "Engenheiro de Software focado em mobile com React Native & TypeScript.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${mono.variable} ${inter.variable} ${raleway.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
