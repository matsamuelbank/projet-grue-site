import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Ici j'ai mis à jour les métadonnées pour refléter le vrai projet
// C'est important pour le SEO et l'affichage dans les onglets
export const metadata: Metadata = {
  title: "Projet Grue - Documentation et Blog",
  description: "Documentation complète du projet de construction d'une grue : conception, matériaux, calculs, assemblage, tests et bilan.",
  keywords: "grue, construction, ingénierie, mécanique, projet étudiant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        {/* J'ai ajouté la navigation en haut de toutes les pages */}
        <Navigation />
        
        {/* Le contenu principal avec un peu d'espacement */}
        <main className="min-h-screen">
          {children}
        </main>
        
        {/* Footer simple */}
        <footer className="bg-black text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 Projet Grue - Tous droits réservés</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
