import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "./components/navbar";
import FooterLinks from "./components/footer";
import { AosProvider } from './components/AosProvider';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ornotnet | Internet Service Provider",
  description: "Nikmati internet cepat dan stabil dari OrnotNet. Kami adalah provider internet fiber optik terbaik untuk streaming, gaming, dan bekerja dari rumah. ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
          <AosProvider>
            <div className="flex min-h-screen w-full flex-col">

              <Navbar />

              {children}

              <footer className="w-full bg-white dark:bg-black border-t dark:border-zinc-800 px-8 py-12">
                <FooterLinks />
              </footer>
            </div>
          </AosProvider>
        </div>
      </body>
    </html>
  );
}