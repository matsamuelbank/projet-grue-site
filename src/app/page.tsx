import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-black">
          Projet Gaïa - Séminaire d&apos;Intégration
        </h1>
        
        <p className="text-lg text-black mb-8">
          Dans le cadre du séminaire d&apos;intégration FISA ETU A3, nous concevons un engin de levage
          fonctionnant à l&apos;énergie humaine. L&apos;objectif est de créer une solution écologique capable
          de lever 300 kg à 4 mètres de hauteur.
        </p>

        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="flex-1">
            <Image
              src="/gaia-termine.png"
              alt="Gaïa - Notre grue à énergie humaine"
              width={400}
              height={300}
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Innovation & Écologie
            </h2>
            <p className="text-black mb-6">
              Ce projet allie ingénierie mécanique et conscience environnementale pour
              développer des solutions de levage durables et accessibles.
            </p>
            
            <div className="space-y-3">
              <a
                href="/blog"
                className="block bg-yellow-400 text-black font-medium py-3 px-6 rounded text-center hover:bg-yellow-500"
              >
                Découvrir le projet
              </a>
              <a
                href="/equipe"
                className="block bg-black text-white font-medium py-3 px-6 rounded text-center hover:bg-gray-800"
              >
                Notre équipe
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
