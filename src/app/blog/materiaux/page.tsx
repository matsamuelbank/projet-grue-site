import Link from 'next/link';

export default function MateriauxPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
        <Link 
            href="/blog"
            className="inline-flex items-center text-black hover:text-yellow-400 font-medium"
          >
            <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Retour au blog
          </Link>
        </div>

        {/* article sur les matériaux */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Matériaux
              </span>
              <span className="text-gray-500 text-sm">
                Publié le Vendredi 10 octobre 2025
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Matériaux à disposition pour la construction de la grue
            </h1>
            <p className="text-xl text-gray-600">
              Inventaire et analyse du matériel disponible pour notre projet de construction
            </p>
          </header>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6">
              Dans le cadre de notre projet de construction d&apos;une grue, nous avons fait l&apos;inventaire 
              du matériel mis à notre disposition. Cette étape est cruciale pour la conception et 
              la planification de notre structure.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Inventaire du matériel disponible
            </h2>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Corde</h3>
                    <p className="text-gray-600">6 mètres de longueur</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Pics</h3>
                    <p className="text-gray-600">20 unités disponibles</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Poulies</h3>
                    <p className="text-gray-600">5 unités pour le système de levage</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Cartons plats</h3>
                    <p className="text-gray-600">2 unités pour la base ou les supports</p>
                  </div>
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Analyse des matériaux
            </h2>
            
            <p className="text-gray-700 mb-6">
              Ces matériaux nous offrent plusieurs possibilités pour la conception de notre grue. 
              Chaque élément a un rôle spécifique dans la structure finale :
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Corde de 6 mètres</h3>
                <p className="text-gray-700">
                  La corde servira principalement pour le système de levage.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">20 pics</h3>
                <p className="text-gray-700">
                    
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">5 poulies</h3>
                <p className="text-gray-700">
                  Ici, nos 5 poulies nous permettront de créer un système de démultiplication efficace pour réduire l&apos;effort 
                  de levage.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">2 cartons plats</h3>
                <p className="text-gray-700">
                  Les deux cartons sont utilisés pour construire la grue.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}