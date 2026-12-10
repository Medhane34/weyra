import type { Metadata } from "next";
import { Archivo, Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import { Intro } from "@/components/layout/Intro";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Weyra Group — Engineering, Financing & Agro-Industry in East Africa",
  description:
    "Weyra Engineering & General Trading Ltd is a Grade I East African group delivering construction, project financing, agro-industry and bulk commodity supply across Ethiopia, Uganda and South Sudan.",
  metadataBase: new URL("https://weyra.com"),
  openGraph: {
    title: "Weyra Group — Engineering, Financing & Agro-Industry in East Africa",
    description:
      "A diversified East African group: engineering and construction, project financing, large-scale agro-industry and bulk supply.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${plexMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-limestone font-sans text-ink">
        {/* Runs before the intro paints, so a return visit never sees it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('weyra-intro-seen')){document.documentElement.dataset.intro='skip'}}catch(e){}",
          }}
        />
        <Providers>
          <Intro />
          {children}
        </Providers>
      </body>
    </html>
  );
}
