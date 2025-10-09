'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// navbar avec mise en place de la navigation fes différentes sections
export default function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/blog', label: 'Blog' },
    { href: '/a-propos', label: 'À propos de la grue' },
    { href: '/equipe', label: 'Équipe et rôles' },
    { href: '/donnees-et-mesures', label: 'Données et mesures' },
  ]

  return (
    <nav className="bg-white shadow-lg border-b-2 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* nom du projet */}
            <Link href="/" className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-black">
                Projet Séminaire d&apos;Intégration
              </h1>
            </Link>
          </div>

          {/* menu de navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'bg-yellow-400 text-black font-bold'
                    : 'text-black hover:text-black hover:bg-yellow-200'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}