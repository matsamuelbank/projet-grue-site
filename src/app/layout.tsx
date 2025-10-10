import { Geist } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Image from 'next/image'
import LogoOneCESI from '../../public/LogoOneCESI.jpg';
import { GoogleAnalytics } from '@next/third-parties/google'
import Script from 'next/script'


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
      <head>
        
        <Script
          type="text/javascript"
          src="https://cdn.consentmanager.net/delivery/autoblocking/be1e3468b25cf.js"
          data-cmp-ab="1"
          data-cmp-host="b.delivery.consentmanager.net"
          data-cmp-cdn="cdn.consentmanager.net"
          data-cmp-codesrc="16"
          strategy="beforeInteractive"
        />
      </head>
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
            <p> &copy; {new Date().getFullYear()} CESI - Séminaire d&apos;Intégration FISA ETU A3 - Projet Grue groupe 1 Tous droits réservés</p>
          </div>
        </footer>
        <GoogleAnalytics gaId="G-7V9XB98SE0" />
      </body>
    </html>
  );
}

