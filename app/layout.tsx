import "./globals.css";
import Footer from "./Components/Footer";

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Ultimate Digitizing",
  description: "Professional embroidery digitizing services with fast turnaround and premium quality.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* HEADER */}
        <header className="site-header">
          <div className="header-inner">
            <h1 className="logo">Ultimate Digitizing</h1>

            <nav className="nav">
              <a href="#services">Services</a>
              <a href="#portfolio">Work</a>

              <a
                href="https://wa.me/92258062306"
                target="_blank"
                className="nav-cta"
              >
                WhatsApp
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=saadkambohofficial@gmail.com"
                className="nav-cta"
              >
                Gmail
              </a>

              <a
                href="https://www.facebook.com/saadkamboh.official"
                target="_blank"
                className="nav-cta"
              >
                Facebook
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        {/* ✅ FOOTER COMPONENT */}
        <Footer />
      </body>
    </html>
  );
}