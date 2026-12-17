import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./v3.css";
import JsonLd from "@/components/JsonLd";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

// Still used by the blog, tools and samples pages; the home page uses none.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://karan-sud-portfolio.vercel.app";
const description =
  "I build the content and the engines that grow it, for early stage brands and busy founders. Case studies, the tools I build, and how to book a call.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Karan Sud, content and growth engines for early stage brands",
  description,
  keywords: [
    "Karan Sud",
    "growth marketing",
    "content marketing",
    "social media marketing",
    "community building",
  ],
  authors: [{ name: "Karan Sud" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Karan Sud, content and growth engines for early stage brands",
    description,
    siteName: "Karan Sud",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Sud, content and growth engines for early stage brands",
    description,
    creator: "@KaranSudSocial",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

const imageFallback =
  "document.addEventListener('error',function(e){var i=e.target;if(!i||i.tagName!=='IMG')return;" +
  "var s=i.currentSrc||i.src||'';var m=s.match(/\\/_i\\/w\\d+q\\d+(\\/[^?#]*)\\.avif/);" +
  "if(m){i.removeAttribute('srcset');i.removeAttribute('sizes');i.src=decodeURI(m[1]);return}" +
  "if(s.indexOf('/_next/image')<0)return;" +
  "var u=new URL(s,location.href).searchParams.get('url');if(!u)return;" +
  "i.removeAttribute('srcset');i.removeAttribute('sizes');i.src=u},true)";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Entrance animations only hide content once script is known to run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Safety net: if Vercel's image optimizer refuses a request (the Hobby plan returns 402 once the
            monthly transformation quota is spent), load the original file from public/ instead of showing
            alt text. Does nothing while the optimizer works. */}
        <script dangerouslySetInnerHTML={{ __html: imageFallback }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
