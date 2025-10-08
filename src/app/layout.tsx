import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Image from 'next/image'
import LogoOneCESI from '../../public/LogoOneCESI.jpg';

// Configuration de la police Geist Sans
// Cette police sera utilisée pour le texte principal du site
const geistSans = Geist({
  variable: "--font-geist-sans", // Définit une variable CSS pour utiliser cette police
  subsets: ["latin"], // Charge uniquement les caractères latins pour optimiser les performances
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} antialiased bg-white`}
      >
        {/* composant navbar */}
        <Navigation />
        
        {/* le main (contenu principal) */}
        <main className="min-h-screen">
          {children }
        </main>
        
        {/* footer */}
        <footer className="bg-black text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p> <Image alt="Logo du CESI" src={LogoOneCESI} width={100} height={50} /> </p>
            <p> &copy; {new Date().getFullYear()} Projet Grue groupe 1- Tous droits réservés</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

