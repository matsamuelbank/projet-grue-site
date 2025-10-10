import Link from 'next/link';
import Image from 'next/image';

export default function AssemblagePage() {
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

        {/* article assemblage */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Assemblage
              </span>
              <span className="text-gray-500 text-sm">
                Publié le Vendredi 10 octobre 2025
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Assemblage de la structure
            </h1>
            <p className="text-xl text-gray-600">
              Étapes de montage et assemblage de la grue portique
            </p>
          </header>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-8 text-justify">
              L&apos;assemblage de Gaïa, notre grue portique à énergie humaine, représente l&apos;aboutissement concret de notre travail de conception. Cette phase cruciale nous a permis de transformer nos plans en réalité et de valider la faisabilité de notre approche frugale et durable. L&apos;assemblage a été conçu dans l&apos;esprit de simplicité qui guide tout notre projet.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Matériaux et outils utilisés</h2>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Cartons structurels</h3>
                    <p className="text-gray-600">2 cartons (113 x 75 cm) pour la structure portique</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Pics d&apos;assemblage</h3>
                    <p className="text-gray-600">20 pics à brochette pour les liaisons</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Système de levage</h3>
                    <p className="text-gray-600">5 poulies de 15 mm et corde nylon de 6 m</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                  <div>
                    <h3 className="font-semibold text-gray-900">Outils simples</h3>
                    <p className="text-gray-600">Cutter, règle, crayon - aucun outillage spécialisé</p>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Étapes de montage détaillées</h2>
            
            <p className="text-gray-700 leading-relaxed mb-6 text-justify">
              Avant l&apos;assemblage final collaboratif, voici les différentes étapes de montage de notre maquette Gaïa, illustrées par des images détaillées de chaque composant et phase d&apos;assemblage.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <Image
                  src="/pied-grue.png"
                  alt="Pied de la grue - base de support"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-gray-900 mb-2">Base de support</h3>
                <p className="text-sm text-gray-600">Structure de base découpée dans le carton avec encoches d&apos;assemblage</p>
              </div>
              
              <div className="text-center">
                <Image
                  src="/systeme-roue1.png"
                  alt="Système de roues pour la mobilité"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-gray-900 mb-2">Système de roues</h3>
                <p className="text-sm text-gray-600">Mécanisme de roulement permettant le déplacement de la charge</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <Image
                  src="/deux-bases-portiques-assemblage-roues.png"
                  alt="Assemblage des deux bases portiques avec roues"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-gray-900 mb-2">Assemblage des bases</h3>
                <p className="text-sm text-gray-600">Jonction des deux bases portiques avec intégration du système roulant</p>
              </div>

              <div className="text-center">
                <Image
                  src="/poutre-grue-3.png"
                  alt="Poutre principale de la grue"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-gray-900 mb-2">Poutre principale</h3>
                <p className="text-sm text-gray-600">Élément horizontal supportant le système de poulies</p>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Assemblage collaboratif</h2>
            
            <div className="flex justify-center mb-8">
              <Image
                src="/image-assemblage.png"
                alt="Équipe en train d'assembler la grue Gaïa"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                priority
              />
            </div>

            <div className="flex justify-center mb-8">
              <Image
                src="/grue-test-montage.png"
                alt="Équipe en train d'assembler la grue Gaïa"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                priority
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6 text-justify">
              L&apos;assemblage de Gaïa s&apos;est déroulé dans un esprit collaboratif, chaque membre de l&apos;équipe apportant ses compétences. Cette approche collective nous a permis d&apos;optimiser le processus et de valider l&apos;ergonomie de montage. L&apos;objectif était de démontrer qu&apos;une structure efficace peut être assemblée avec des moyens simples et accessibles.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Processus d&apos;assemblage</h2>

            <div className="space-y-6 mb-8">
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Préparation et découpe</h3>
                <p className="text-gray-700 text-justify">
                  Les cartons sont découpés selon les gabarits préalablement définis. Les encoches d&apos;assemblage sont réalisées avec précision pour garantir un emboîtement parfait des éléments structurels.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Montage de la base mobile</h3>
                <p className="text-gray-700 text-justify">
                  La plateforme roulante est assemblée en premier, constituant la fondation stable de Gaïa. Les roues sont positionnées pour optimiser la répartition des charges et faciliter les déplacements.
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Érection du portique</h3>
                <p className="text-gray-700 text-justify">
                  Les montants verticaux sont assemblés par encastrement, sans colle ni visserie. Cette technique ancestrale garantit une structure démontable tout en conservant une rigidité suffisante pour les charges prévues.
                </p>
              </div>
              
              <div className="border-l-4 border-black pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Installation du système de poulies</h3>
                <p className="text-gray-700 text-justify">
                  Les 5 poulies sont positionnées selon notre schéma de mouflage optimisé. Les pics à brochette servent d&apos;axes de rotation, démontrant qu&apos;efficacité rime avec simplicité.
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-400 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Mise en place de la manivelle</h3>
                <p className="text-gray-700 text-justify">
                  La manivelle d&apos;actionnement est fixée sur l&apos;axe principal. Ce système transforme l&apos;effort linéaire en mouvement rotatif, améliorant considérablement l&apos;ergonomie d&apos;utilisation.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Gaïa assemblée</h2>
            
            <div className="flex justify-center mb-8">
              <Image
                src="/portique-3d-grue.png"
                alt="Maquette 3D de Gaïa assemblée"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
                priority
              />
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}