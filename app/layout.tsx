import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["opsz"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Spice and Balance Nutrition | Virtual Dietitian in North Carolina",
    template: "%s | Spice and Balance Nutrition",
  },
  description:
    "Personalized, culturally aware virtual nutrition counseling across North Carolina with Ashka Shah, MPH, RD, LDN. Insurance accepted: Aetna, BCBS, UnitedHealthcare.",
  openGraph: { title: "Spice and Balance Nutrition", description: "Spice up your nutrition journey today!", type: "website", locale: "en_US", siteName: "Spice and Balance Nutrition", url: SITE_URL },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
