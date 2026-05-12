import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Loader from "./components/Loader";

export const metadata: Metadata = {
  metadataBase: new URL("https://nationalinteriors.com"),
  title: "National Interiors | Premium Interior & UPVC Solutions",
  description: "Elevate your space with National Interiors. Expert UPVC windows, doors, modular kitchens, and custom interior design solutions since 2016. Located in Kattumannarkoil, Tamil Nadu.",
  keywords: ["National Interiors", "UPVC Windows Kattumannarkoil", "Interior Designer Tamil Nadu", "Modular Kitchen", "UPVC Doors", "Aluminium Doors", "Toughened Glass Works"],
  openGraph: {
    title: "National Interiors | Premium Interior Design",
    description: "Designing Elegant Spaces With Precision & Style Since 2016.",
    images: ["/images/hero.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Loader />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
