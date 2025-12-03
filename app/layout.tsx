import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { HashScroll } from "@/components/HashScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andrew Diab · Portfolio",
  description:
    "Embedded and mobile software engineer building privacy-conscious, reliable experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="viewport">
          <HashScroll />
          <header className="site-top" id="top">
            <div className="site-top__inner">
              <Link className="site-top__brand" href="/">
                Andrew Diab
              </Link>
              <nav aria-label="Primary navigation">
                <ul className="site-top__nav">
                  <li>
                    <Link href="/#projects">Projects</Link>
                  </li>
                  <li>
                    <Link href="/#contact">Contact</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </header>
          {children}
          <footer className="site-foot" id="contact">
            <div className="site-foot__inner">
              <h2>Let's Connect</h2>
              <p>Open to new collaborations and embedded engagements.</p>
              <a
                className="site-foot__link"
                href="mailto:andrewsamdiab@gmail.com"
              >
                andrewsamdiab@gmail.com
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
