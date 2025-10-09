import Link from 'next/link';
import Image from 'next/image';

export default function ConceptionPage() {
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

        {/* article conception */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Conception
              </span>
              <span className="text-gray-500 text-sm">
                Publié le Vendredi 10 octobre 2025
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Conception de la grue
            </h1>
            <p className="text-xl text-gray-600">
              Étude de la conception et des plans de notre grue
            </p>
          </header>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              Dans un contexte mondial où la réduction de l&apos;empreinte énergétique et environnementale devient une priorité, notre projet s&apos;inscrit dans une démarche d&apos;innovation frugale et durable. L&apos;objectif du séminaire d&apos;intégration est de concevoir un engin de levage fonctionnant exclusivement à l&apos;énergie humaine, capable de soulever une charge de 300 kg à 4 mètres de hauteur et de la déplacer sur 3 mètres, tout en restant simple, démontable, et accessible.
            </p>
            
            <p className="text-gray-700 leading-relaxed mb-8">
              Cette approche répond directement au besoin de solutions mécaniques autonomes, utilisables sur des petits chantiers, des zones isolées, ou des projets d&apos;autoconstruction où l&apos;accès à l&apos;énergie fossile ou électrique est limité.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Choix du concept de grue</h2>
            
            <div className="flex justify-center mb-8">
              <Image
                src="/bigcarl-l.webp"
                alt="Grue image de la grue construite"
                width={400}
                height={300}
                className="rounded-lg shadow-lg"
                priority
              />
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              Après plusieurs réflexions et esquisses, notre groupe a choisi de concevoir une grue portique à poulies multiples, actionnée manuellement par un système de pédalier relié à un tambour d&apos;enroulement. Ce choix s&apos;explique par plusieurs arguments à la fois techniques, ergonomiques et environnementaux :
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6">Efficacité mécanique et simplicité de conception :</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              L&apos;emploi d&apos;un système de poulies fixes et mobiles permet de répartir la charge et de réduire l&apos;effort humain nécessaire au levage. Ce principe ancien mais toujours performant garantit un rapport de démultiplication élevé sans nécessiter de composants électroniques ni de motorisation.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6">Ergonomie et confort d&apos;utilisation :</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              L&apos;ajout d&apos;un pédalier plutôt qu&apos;une manivelle classique permet de mobiliser la force des jambes, plus puissantes et endurantes que les bras. L&apos;effort demandé à l&apos;utilisateur reste ainsi faible, tout en maintenant un rendement mécanique satisfaisant. Ce dispositif s&apos;inscrit dans une logique de réduction de la pénibilité, un point essentiel du cahier des charges.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6">Modularité et transportabilité :</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              La grue a été pensée comme un portique démontable, monté à partir de plaques de carton encastrées (pour la maquette) et d&apos;une structure facilement transportable sur le terrain. Cette modularité répond au besoin d&apos;intervention sur des terrains peu accessibles et simplifie le stockage et le montage.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6">Stabilité et mobilité combinées :</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              L&apos;ensemble repose sur une base roulante à 8 roues, assurant la translation horizontale de la charge sur 3 mètres tout en conservant une bonne stabilité grâce à une large assise et, si nécessaire, à l&apos;ajout de haubans ou contrepoids. La conception prend en compte le risque de basculement et l&apos;équilibre des moments, afin de garantir la sécurité de l&apos;utilisateur.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6">Démarche écologique et frugale :</h3>
            <p className="text-gray-700 leading-relaxed mb-8">
              En remplaçant les moteurs thermiques ou électriques par la seule énergie musculaire, ce concept démontre qu&apos;il est possible de mécaniser efficacement sans consommer d&apos;énergie fossile. Le choix des matériaux, du fonctionnement et de la mise en œuvre illustre l&apos;esprit du projet : &quot;faire mieux avec moins&quot;.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-8">Objectif du projet</h2>
            
            <p className="text-gray-700 leading-relaxed mb-4">L&apos;objectif final est double :</p>
            
            <ul className="list-disc list-inside text-gray-700 leading-relaxed mb-6 space-y-2">
              <li>Concevoir, modéliser et réaliser une maquette à échelle 1:10, permettant de valider la cinématique du système (levage, translation, stabilité).</li>
              <li>Démontrer la faisabilité d&apos;un engin de levage à énergie humaine respectant les contraintes du cahier des charges : effort humain raisonnable, mobilité, stabilité, et simplicité d&apos;assemblage.</li>
            </ul>

            <p className="text-gray-700 leading-relaxed">
              À travers ce projet, nous souhaitons montrer que l&apos;ingéniosité mécanique peut offrir des alternatives crédibles aux systèmes énergivores actuels, tout en favorisant l&apos;autonomie, la durabilité et la sécurité sur les petits chantiers.
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}