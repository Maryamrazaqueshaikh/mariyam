import { Space_Grotesk, Manrope } from "next/font/google";
import Link from 'next/link';
import "./globals.css";
import styles from "./layout.module.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "MARIYAM SHAIKH | Brutalist Digital Portfolio",
  description: "Senior Product Designer & Developer architecting digital experiences through raw honesty and editorial precision. Specialized in brutalist interfaces.",
  keywords: ["Mariyam Shaikh", "Portfolio", "UI/UX Designer", "Brutalist Web Design", "Next.js", "React"],
  authors: [{ name: "Mariyam Shaikh" }],
  openGraph: {
    title: "MARIYAM SHAIKH | Neo-Brutalist Digital Portfolio",
    description: "Architecting digital experiences through raw honesty and editorial precision.",
    url: "https://mariyamshaikh.com",
    siteName: "Mariyam Shaikh",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mariyam Shaikh | Digital Designer",
    description: "Architecting digital experiences through raw honesty and editorial precision.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable}`}>
      <body>
        <nav className={styles.navbar}>
          <div className={styles.navBrand}>MARIYAM SHAIKH</div>
          <div className={styles.navLinks}>
            <Link href="/projects">PROJECTS</Link>
            <Link href="/experience">EXPERIENCE</Link>
            <Link href="/">ABOUT</Link>
            <Link href="/contact" className={styles.activeLink}>CONTACT</Link>
          </div>
          <Link href="/contact" className="button-primary">LET'S CHAT</Link>
        </nav>

        {children}

        <footer className={styles.footer}>
          <div className={styles.footerBrand}>MARIYAM SHAIKH</div>
          <div className={styles.footerCopy}>© 2024 MARIYAM SHAIKH — BUILT WITH GRIT</div>
          <div className={styles.footerLinks}>
            <Link href="#">LINKEDIN</Link>
            <Link href="#">GITHUB</Link>
            <Link href="#">TWITTER</Link>
            <Link href="#">DRIBBBLE</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
