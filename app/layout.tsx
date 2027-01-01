import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/site";
import { themes } from "@/lib/themes";
import "./globals.css";

const themeBootScript = `(function(){try{var themes=${JSON.stringify(
  Object.fromEntries(
    Object.entries(themes).map(([key, theme]) => [key, theme.colors]),
  ),
)};var types=${JSON.stringify(
  Object.fromEntries(
    Object.entries(themes).map(([key, theme]) => [key, theme.type]),
  ),
)};var key=localStorage.getItem("theme")||"dark";var colors=themes[key]||themes.dark;var root=document.documentElement;for(var property in colors){root.style.setProperty(property,colors[property]);}root.dataset.theme=types[key]||"dark";}catch(e){}})();`;

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  metadataBase: new URL(site.url),
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
