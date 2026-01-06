// src/app/layout.tsx
import "./globals.css";
import "./styles/Navbar.css";
import "./styles/Footer.css";
import "./styles/Hero.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "AlgoPlayground",
  description: "Algorithm Visualizer App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white min-h-screen flex flex-col">
        {/* NAVBAR */}
        <Navbar />

        {/* MAIN CONTENT */}
        <main className="flex-1">{children}</main>

        {/* FOOTER */}
        <Footer />
      </body>
    </html>
  );
}
