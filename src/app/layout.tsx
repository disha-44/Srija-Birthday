import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import { birthdayConfig } from "@/config/birthday.config";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali-display",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali-body",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `শুভ জন্মদিন ${birthdayConfig.herName} 🌼 | ${birthdayConfig.birthdayDate}`,
  description: `${birthdayConfig.herName}-এর জন্মদিন উপলক্ষে হলুদ গোলাপ ও রোদ্দুরের মতো ভালোবাসায় সাজানো একটি বিশেষ উপহার।`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFDF6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${notoSansBengali.variable} ${notoSerifBengali.variable}`}
    >
      <body className="antialiased selection:bg-[#FFF0B8] selection:text-[#332712]">
        {children}
      </body>
    </html>
  );
}
