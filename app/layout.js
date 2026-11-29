import { Plus_Jakarta_Sans, IBM_Plex_Mono, Caveat } from "next/font/google";
import { getSEOTags } from "@/libs/seo";
import ClientLayout from "@/components/LayoutClient";
import config from "@/config";
import "./globals.css";

const displaySans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-open-runde",
  display: "swap",
});

const systemMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mac-mono",
  display: "swap",
});

const handwrittenNote = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-handwritten",
  display: "swap",
});

export const viewport = {
  themeColor: "#779bc1",
  width: "device-width",
  initialScale: 1,
};

export const metadata = getSEOTags();

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      data-theme={config.colors.theme}
      className={`${displaySans.variable} ${systemMono.variable} ${handwrittenNote.variable}`}
    >
      <body className="font-sans antialiased bg-[#ffffff] text-[#070709] selection:bg-[#d7e6f5] selection:text-[#070709]">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
