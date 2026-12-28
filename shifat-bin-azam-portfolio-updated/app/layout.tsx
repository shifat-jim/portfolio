import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jims-portfolio-shifat-portfolio-ver.vercel.app"),
  title: "Shifat Bin Azam | Software Developer & AI Research",
  description: "Shifat Bin Azam — Computer Science and Engineering graduate from United International University, building software and exploring applied AI research.",
  openGraph: {
    title: "Shifat Bin Azam | Software Developer & AI Research",
    description: "Building thoughtful software and exploring efficient AI systems.",
    url: "https://jims-portfolio-shifat-portfolio-ver.vercel.app",
    siteName: "Shifat Bin Azam Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Shifat Bin Azam | Software Developer",
    description: "Software development, applied AI and research."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
