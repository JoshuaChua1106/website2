import type { Metadata } from "next";
import { Inter, Instrument_Serif, Roboto_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
}
);

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const roboto = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});


const editorial = localFont({
  src: [
    { path: "../public/fonts/PPEditorialNew-Ultralight.otf", weight: "200", style: "normal" },
    { path: "../public/fonts/PPEditorialNew-UltralightItalic.otf", weight: "200", style: "italic" },
    { path: "../public/fonts/PPEditorialNew-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/PPEditorialNew-Italic.otf", weight: "400", style: "italic" },
    { path: "../public/fonts/PPEditorialNew-Ultrabold.otf", weight: "800", style: "normal" },
    { path: "../public/fonts/PPEditorialNew-UltraboldItalic.otf", weight: "800", style: "italic" },
  ],
  variable: "--font-editorial",
  adjustFontFallback: "Times New Roman",
});

const montreal = localFont({
  src: [
    { path: "../public/fonts/PPNeueMontreal-Thin.otf", weight: "100", style: "normal" },
    { path: "../public/fonts/PPNeueMontreal-Book.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/PPNeueMontreal-Italic.otf", weight: "400", style: "italic" },
    { path: "../public/fonts/PPNeueMontreal-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/PPNeueMontreal-SemiBolditalic.otf", weight: "600", style: "italic" },
    { path: "../public/fonts/PPNeueMontreal-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-montreal",
});

export const metadata: Metadata = {
  title: "Joshua Chua",
  description: "My personal website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${editorial.variable} ${montreal.variable} ${roboto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
