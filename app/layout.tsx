import type { Metadata } from "next";
import { socialPreviewImage } from "./social-preview";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/martian-mono/standard.css";
import "./globals.css";
import "./navigation.css";
import "./product-demo.css";

const title = "Brandon Locke | Consumer Product Manager";
const description = "Growth, experimentation and retention at CarAdvise. Try a booking recovery, explore a membership pricing test and see how drivers use rewards.";

export const metadata: Metadata = {
  metadataBase: new URL("https://brandonlocke.co"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://brandonlocke.co",
    siteName: "Brandon Locke",
    type: "website",
    images: [socialPreviewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialPreviewImage.url],
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
