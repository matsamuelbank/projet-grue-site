import Link from 'next/link';
import Image from 'next/image';

export default function BilanPage() {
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

        {/* article bilan */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Bilan
              </span>
              <span className="text-gray-500 text-sm">
                Publié le Vendredi 10 octobre 2025
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Bilan du projet Gaïa
            </h1>
            <p className="text-xl text-gray-600">
              Retour d&apos;expérience et conclusions de notre grue à énergie humaine
            </p>
          </header>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-8 text-justify">
              Au terme de ce projet ambitieux, il est temps de dresser un bilan complet de notre démarche de conception et de réalisation de Gaïa, notre grue portique à énergie humaine. Cette expérience nous a permis de valider notre approche d&apos;ingénierie frugale tout en identifiant les défis et les perspectives d&apos;amélioration.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Gaïa finalisée</h2>
            
            <div className="flex justify-center mb-8">
              <Image
                src="/gaia-termine.png"
                alt="Gaïa terminée - grue portique finalisée"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                priority
              />
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <p className="text-gray-700 leading-relaxed text-justify">
                Gaïa dans sa version finale représente l&apos;aboutissement de notre travail collaboratif. Cette réalisation concrète démontre qu&apos;il est possible de créer des solutions mécaniques efficaces avec des moyens simples et respectueux de l&apos;environnement.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Objectifs atteints</h2>

            <div className="space-y-6 mb-8">
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Conception validée</h3>
                <p className="text-gray-700 text-justify">
                  Notre approche de grue portique à poulies multiples s&apos;est révélée pertinente. Le système de démultiplication fonctionne efficacement et réduit considérablement l&apos;effort humain nécessaire.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Assemblage modulaire</h3>
                <p className="text-gray-700 text-justify">
                  Le système d&apos;encastrement sans visserie a prouvé sa viabilité. L&apos;assemblage et le démontage sont rapides et ne nécessitent aucun outillage spécialisé.
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Ergonomie améliorée</h3>
                <p className="text-gray-700 text-justify">
                  La manivelle d&apos;actionnement transforme efficacement l&apos;effort linéaire en mouvement rotatif, offrant un confort d&apos;utilisation supérieur au tirage direct.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Analyse comparative : Maquette vs Réalité</h2>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-8">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aspect</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Maquette 1:10</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grue réelle</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Système de levage</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Fonctionnel mais limité</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">Pleinement opérationnel</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Système de direction</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">Mal représenté</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">Fonctionnel et précis</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Stabilité</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Correcte à l&apos;échelle</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">Excellente stabilité</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Mobilité</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600">Limitée par l&apos;échelle</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">Déplacement fluide</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Limites identifiées</h2>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">Maquette : Système de levage optionnel</h3>
              <p className="text-gray-700 text-justify mb-4">
                La maquette à l&apos;échelle 1:10 présente certaines limitations inhérentes à sa taille réduite. Le système de levage, bien que fonctionnel en théorie, reste optionnel dans la pratique en raison des contraintes d&apos;échelle.
              </p>
              <p className="text-gray-700 text-justify">
                Tout ce qui concerne la direction au niveau de la maquette n&apos;est pas bien représenté, mais au niveau réel, notre grue est pleinement fonctionnelle et répond parfaitement aux spécifications du cahier des charges.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Enseignements tirés</h2>

            <div className="space-y-4 mb-8">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Ingénierie frugale</h3>
                <p className="text-gray-700">
                  La simplicité des moyens n&apos;exclut pas l&apos;efficacité. Notre approche démontre qu&apos;il est possible de créer des solutions performantes avec des matériaux accessibles.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Durabilité</h3>
                <p className="text-gray-700">
                  L&apos;énergie humaine comme unique source d&apos;alimentation ouvre la voie à des applications autonomes et respectueuses de l&apos;environnement.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Collaboration</h3>
                <p className="text-gray-700">
                  Le travail d&apos;équipe s&apos;est révélé essentiel, chaque membre apportant ses compétences spécifiques au projet global.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Perspectives d&apos;évolution</h2>

            <p className="text-gray-700 leading-relaxed mb-4">Pour une version future de Gaïa, plusieurs améliorations pourraient être envisagées :</p>
            
            <ul className="list-disc list-inside text-gray-700 leading-relaxed mb-6 space-y-2">
              <li>Optimisation du système de direction pour une meilleure représentation à l&apos;échelle réduite</li>
              <li>Amélioration des matériaux pour une durabilité accrue</li>
              <li>Adaptation pour différentes gammes de charges</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Conclusion</h2>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed text-justify">
                Le projet Gaïa a pleinement atteint ses objectifs en démontrant la faisabilité d&apos;une grue portique à énergie humaine. Malgré les limitations de représentation à l&apos;échelle de la maquette, particulièrement au niveau du système de direction, la version réelle de notre grue s&apos;avère parfaitement fonctionnelle et répond aux exigences du cahier des charges. Cette expérience valide notre conviction qu&apos;ingénierie responsable et performance technique peuvent aller de pair, ouvrant la voie à de nouvelles solutions durables pour l&apos;industrie du levage.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}