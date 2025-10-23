import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';

export const metadata = {
  title: "My Website",
  description: "Simple clean webpage using Next.js",
};

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <h2 className="logo">MySite</h2>
          <div className="nav-links">
            <Link href="/" style={linkStyle}>Home</Link> |{"  "}
            <Link href="/Product" style={linkStyle}>Product</Link> |{"  "}
            <Link href="/Service" style={linkStyle}>Services</Link> |{"  "}
            <Link href="/Contact" style={linkStyle}>Contact</Link> |{"  "}
            <Link href="/User" style={linkStyle}>Users</Link>
          </div>
      </nav>
      <main className="content">{children}</main>

        <footer className="footer">© 2025 MySite | All Rights Reserved</footer>
      </body>
    </html>
  );
}
