'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// ici je crée la navigation principale du site
// mise en place de la navigation fes différentes sections
export default function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/blog', label: 'Blog' },
    { href: '/a-propos', label: 'À propos de la grue' },
    { href: '/equipe', label: 'Équipe & rôles' },
    { href: '/donnees', label: 'Données & mesures' },
  ]

  return (
    <nav className="bg-white shadow-lg border-b-2 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* nom du projet */}
            <Link href="/" className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-black">
                🏗️ projet grue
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

          {/* menu mobile */}
          <div className="md:hidden flex items-center">
            <button className="text-black hover:text-yellow-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}