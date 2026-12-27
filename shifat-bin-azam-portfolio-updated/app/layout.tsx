import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shifat Bin Azam | Software Developer",
  description: "Portfolio of Shifat Bin Azam — CSE undergraduate, software developer, and AI research enthusiast.",
  // Update metadataBase after your Vercel deployment with your final public domain.
  openGraph: {
    title: "Shifat Bin Azam | Software Developer",
    description: "Building thoughtful software and exploring efficient AI systems.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
