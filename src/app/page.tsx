import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start max-w-4xl">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-bold mb-6 text-black">
            Projet Gaïa - Séminaire d&apos;Intégration
          </h1>
          <p className="text-lg text-black mb-8 leading-relaxed text-justify">
            Dans le cadre du séminaire d&apos;intégration FISA ETU A3, nous concevons un engin de levage
            fonctionnant à l&apos;énergie humaine. L&apos;objectif est de créer une solution écologique capable
            de lever 300 kg à 4 mètres de hauteur, répondant aux enjeux environnementaux actuels.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 items-center">
          <div className="flex-1">
            <Image
              src="/gaia-termine.png"
              alt="Gaïa - Notre grue à énergie humaine"
              width={400}
              height={300}
              className="rounded-lg shadow-lg"
              priority
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Innovation & Écologie
            </h2>
            <p className="text-black mb-6 text-justify">
              Ce projet allie ingénierie mécanique et conscience environnementale pour
              développer des solutions de levage durables et accessibles.
            </p>
            <div className="flex gap-4 items-center flex-col sm:flex-row">
              <a
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-yellow-400 text-white gap-2 hover:bg-black font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
                href="/blog"
              >
                Découvrir le projet
              </a>
              <a
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-black text-white gap-2 hover:bg-yellow-400 font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto"
                href="/equipe"
              >
                Notre équipe
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
