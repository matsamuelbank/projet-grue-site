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

        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Matériaux
              </span>
              <span className="text-gray-500 text-sm">
                Publié le mercredi 08 octobre 2025
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Matériaux à disposition pour la construction de Gaïa
            </h1>
            <p className="text-xl text-gray-600 text-justify">
              Inventaire et analyse du matériel disponible pour la construction de notre grue Gaïa
            </p>
          </header>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6 text-justify">
              Dans le cadre de notre projet de construction de Gaïa, nous avons fait l&apos;inventaire
              du matériel mis à notre disposition. Cette étape est cruciale pour la conception et
              la planification de notre grue à énergie humaine.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Inventaire du matériel disponible
            </h2>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Corde</h3>
                    <p className="text-gray-600">Une corde nylon de 6 m (type Paracord)</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Pics</h3>
                    <p className="text-gray-600">20 pics à brochette</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Poulies</h3>
                    <p className="text-gray-600">5 poulies de 15 mm de diamètre</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Cartons</h3>
                    <p className="text-gray-600">2 cartons (113 x 75 cm) pour la structure</p>
                  </div>
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Analyse des matériaux
            </h2>
            
            <p className="text-gray-700 mb-6 text-justify">
              Ces matériaux nous offrent plusieurs possibilités pour la conception de Gaïa.
              Chaque élément a un rôle spécifique dans la structure finale de notre grue :
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Corde de 6 mètres</h3>
                <p className="text-gray-700 text-justify">
                  La corde servira principalement pour le système de levage.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">20 pics</h3>
                <p className="text-gray-700">
                  Les pics serviront d&apos;axes et de points de fixation.
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">5 poulies</h3>
                <p className="text-gray-700 text-justify">
                  Nos 5 poulies nous permettront de créer un système de démultiplication efficace pour réduire l&apos;effort 
                  de levage.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">2 cartons</h3>
                <p className="text-gray-700 text-justify">
                  Les deux cartons sont utilisés pour construire la structure de Gaïa.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}