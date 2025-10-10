export default function AProposPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* en-tête de la page */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            À propos de Gaïa
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre grue à énergie humaine
          </p>
        </div>

        {/* contenu principal */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="prose prose-lg max-w-none">
            
            {/* présentation de Gaïa */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Gaïa</h2>
              <p className="text-gray-700 leading-relaxed mb-6 text-justify">
                Notre grue porte le nom de Gaïa, déesse primordiale de la mythologie grecque personnifiant la Terre.
                Ce choix symbolise notre engagement pour l&apos;environnement et notre volonté de créer des solutions
                mécaniques respectueuses de la planète.
              </p>
            </section>

            {/* le projet */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Le projet</h2>
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Dans le cadre du séminaire d&apos;intégration CESI, nous avons conçu un engin de levage
                  fonctionnant exclusivement à l&apos;énergie humaine. Gaïa répond à un besoin précis :
                  lever une charge de 300 kg à 4 mètres de hauteur et la déplacer sur 3 mètres.
                </p>
              </div>
            </section>

            {/* philosophie */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre approche</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-yellow-400 pl-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Frugalité énergétique</h3>
                  <p className="text-gray-700">
                    Utilisation exclusive de l&apos;énergie humaine, sans recours aux énergies fossiles.
                  </p>
                </div>
                
                <div className="border-l-4 border-black pl-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Simplicité</h3>
                  <p className="text-gray-700">
                    Conception simple permettant un transport, montage et démontage facilités.
                  </p>
                </div>
                
                <div className="border-l-4 border-yellow-400 pl-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Ergonomie</h3>
                  <p className="text-gray-700">
                    Réduction de la pénibilité grâce à un système de poulies et une manivelle.
                  </p>
                </div>
              </div>
            </section>

            {/* caractéristiques */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Caractéristiques techniques</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Charge maximale :</span>
                      <span className="text-gray-900">300 kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Hauteur de levage :</span>
                      <span className="text-gray-900">4 m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Distance de déplacement :</span>
                      <span className="text-gray-900">3 m</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Type :</span>
                      <span className="text-gray-900">Grue portique</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Système :</span>
                      <span className="text-gray-900">Poulies multiples</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Actionnement :</span>
                      <span className="text-gray-900">Manivelle manuelle</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* vision */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre vision</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Gaïa démontre qu&apos;il est possible de mécaniser efficacement sans consommer d&apos;énergie fossile.
                  Notre projet s&apos;inscrit dans une démarche d&apos;innovation frugale et durable, offrant une alternative
                  crédible aux systèmes énergivores pour les petits chantiers et zones isolées.
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}