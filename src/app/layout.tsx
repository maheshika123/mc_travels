import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import { Work_Sans, Abril_Fatface, Grape_Nuts, Dancing_Script } from "next/font/google";

const workSans = Work_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const abrilFatface = Abril_Fatface({ subsets: ["latin"], weight: ["400"], variable: "--font-abril" });
const grapeNuts = Grape_Nuts({ subsets: ["latin"], weight: ["400"], variable: "--font-grape-nuts" });
const dancingScript = Dancing_Script({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dancing" });

export const metadata: Metadata = {
  title: "Travel & Tours",
  description: "Your ultimate travel destination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${workSans.className} ${abrilFatface.variable} ${grapeNuts.variable} ${dancingScript.variable}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

