import type { Metadata, Viewport } from "next/dist/lib/metadata/types/metadata-interface.js";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BRIDGE | Clinical decision support for breast imaging",
  description:
    "BRIDGE helps clinicians review potential calcifications, inspect highlighted regions of interest, and export annotated findings.",
  applicationName: "BRIDGE",
  keywords: [
    "breast imaging",
    "mammography",
    "clinical decision support",
    "region of interest",
    "BI-RADS",
  ],
  openGraph: {
    title: "BRIDGE | A clearer breast imaging workflow",
    description:
      "Review potential calcifications, inspect regions of interest, and document findings in one focused workflow.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f4",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
