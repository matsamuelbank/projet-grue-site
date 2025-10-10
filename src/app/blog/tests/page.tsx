import Link from 'next/link';

export default function TestsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* boutton de retour */}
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

        {/* article des tests */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Tests
              </span>
              <span className="text-gray-500 text-sm">
                Publié le Vendredi 10 octobre 2025
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Tests et validation de Gaïa
            </h1>
            <p className="text-xl text-gray-600">
              Tests de fonctionnement et validation des performances de notre grue
            </p>
          </header>
          
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Vidéo de démonstration</h2>
            <p className="text-gray-600 mb-8">
              Découvrez en vidéo les tests de fonctionnement et la validation des performances de notre grue Gaïa.
            </p>

            
            {/* Composant vidéo responsive */}
            <div className="relative w-full mb-8">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden shadow-lg">
                <video
                  className="w-full h-full object-cover"
                  controls
                  preload="metadata"
                  poster="/gaia-termine.png"
                >
                  <source src="/video-du-test.mp4" type="video/quicktime" />
                  <source src="/video-du-test.mp4" type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tests de charge</h3>
                <p className="text-gray-600">
                  Validation de la capacité de levage.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tests de stabilité</h3>
                <p className="text-gray-600">
                  Vérification de la stabilité de la structure lors des mouvements de charge.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tests d&apos;endurance</h3>
                <p className="text-gray-600">
                  Évaluation de la résistance de la grue lors d&apos;utilisations prolongées.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}