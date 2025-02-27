import type { Metadata } from "next";
import { Fira_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairsEffect from "@/components/StairsEffect";

const firaMono = Fira_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-firaMono",
});

export const metadata: Metadata = {
  title: "Sylus Abel",
  description: "Personal website of Sylus Abel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${firaMono.className} antialiased`}>
        <Header />
        <StairsEffect />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
