import Link from 'next/link';

export default function CalculsPage() {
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

        {/* article calculs */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                Calculs
              </span>
              <span className="text-gray-500 text-sm">
                Publié le Vendredi 10 octobre 2025
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-yellow-400 pb-2">Calculs pour la maquette (échelle 1:10)</h1>
          </header>
          
          <div className="prose prose-lg max-w-none">
            {/* calculs pour la maquette */}
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Hypothèses de calculs</h3>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <ul className="space-y-2 text-gray-700">
                  <li>• g = 9,81 m/s²</li>
                  <li>• Masse à supporter : 340g</li>
                  <li>• Masse des poulies : 44,5 . 5 = 222,5 g</li>
                  <li>• Total de la masse : 340 + 222,5 = 562,5 g</li>
                  <li>• Coefficient de frottement μ<sub>r</sub> = 0,02</li>
                  <li>• Nombre de roues = 8</li>
                </ul>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calculs de forces</h3>
              
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    Tout d&apos;abord, nous calculons le poids de la charge afin d&apos;en déduire la force nécessaire pour soulever la charge.
                  </p>
                  
                  <div className="space-y-3">
                    <p className="text-gray-700">P = m.g = 0,5625 . 9,81 = <span className="font-bold">5,52 N</span></p>
                    <p className="text-gray-700">T<sub>poulie</sub> = 5,52 / 5 = <span className="font-bold">1,104 N</span></p>
                    <p className="text-gray-700">Ainsi, m<sub>act</sub> = T<sub>poulie</sub> / g = 1,104 / 9,81 = <span className="font-bold">0,112 kg</span></p>
                    <p className="text-sm text-gray-600 mt-2">Il faut donc soulever une masse de 0,112 kg afin de relever la charge.</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    Ensuite, nous calculons la force nécessaire pour pouvoir pousser notre engin de levage :
                  </p>
                  
                  <div className="space-y-3">
                    <p className="text-gray-700">m<sub>totale</sub> = m<sub>charge</sub> + m<sub>poulies</sub> + m<sub>structure</sub></p>
                    <p className="text-gray-700">m<sub>totale</sub> = 340 + 222,5 + 100 = 662,5 g = 0,6625 kg</p>
                    <p className="text-gray-700">Donc, F<sub>totale</sub> = m<sub>totale</sub>.g = 0,6625 x 9,81 = <span className="font-bold">6,5 N</span></p>
                    <p className="text-gray-700">Or, il y a 8 roues donc : 6,5 / 8 = <span className="font-bold">0,8 N par roue</span></p>
                    <p className="text-sm text-gray-600 mt-2">C&apos;est-à-dire 0,08 kg par roue.</p>
                    <p className="text-sm text-gray-600">Il faut donc pousser 0,08 kg au total pour déplacer notre moyen de levage.</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2">Chaque roue peut supporter jusqu&apos;à :</p>
                  <p className="text-gray-700">m<sub>totale</sub> / nb<sub>roues</sub> = 0,6625 / 8 = <span className="font-bold">0,08 kg</span></p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Mât vertical : calcul de flambement</h3>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="font-medium mb-4">Section creuse de 7*7cm</p>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-medium">Moment d&apos;inertie :</p>
                    <p>I = (B⁴ - b⁴) / 12</p>
                    <p>Avec :</p>
                    <ul className="list-disc ml-6">
                      <li>B = 0.07 m</li>
                      <li>b = 0.07 - (2 x 0.004) = 0.06 m</li>
                    </ul>
                    <p>I = (0.07⁴ - 0.06⁴) / 12</p>
                    <p className="font-medium">I = 9.2 . 10⁻⁸ m⁴</p>
                  </div>

                  <div>
                    <p className="font-medium">Charge critique d&apos;Euler :</p>
                    <p>F<sub>cr</sub> = π²EI / (KL)²</p>
                    <p>Avec :</p>
                    <ul className="list-disc ml-6">
                      <li>E = 300 MPa module d&apos;élasticité du carton</li>
                      <li>K = 0.7 (configuration articulée-encastré)</li>
                      <li>L = 0.8m</li>
                    </ul>
                    <p>F<sub>cr</sub> = π² . 3.10⁸ . 9,2.10⁻⁸ / (0,7 . 0,8)²</p>
                    <p className="font-bold">F<sub>cr</sub> = 38,5 N</p>
                    <p className="text-sm font-medium">La charge critique est supérieure à la charge de 5,52 N le poteau va donc supporter la charge imposée.</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mât horizontal</h3>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="font-medium mb-4">Section en U inversé de 7*7cm</p>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-medium">Moment de flexion :</p>
                    <p>M = F . L / 8</p>
                    <p>M = 5,52 . 0,532 / 8</p>
                    <p className="font-medium">M = 0,367 N.m</p>
                  </div>

                  <div>
                    <p className="font-medium">Moment d&apos;inertie :</p>
                    <p className="text-sm mb-2">On calcule la somme des moments :</p>
                    
                    <div className="ml-4 space-y-3">
                      <div>
                        <p className="font-medium">→ 1 semelle supérieure hauteur de 4 cm et largeur de 7cm</p>
                        <p>I<sub>semelle</sub> = bh³ / 12</p>
                        <p>I<sub>semelle</sub> = 0,07.0,004³ / 12</p>
                        <p>I<sub>semelle</sub> = 3,73.10⁻¹¹ m⁴</p>
                      </div>

                      <div>
                        <p className="font-medium">→ 2 ailes verticales de hauteur de 7 cm et largeur de 4 cm</p>
                        <p>I<sub>ailes</sub> = 2.[h.b³/12 + A.d²]</p>
                        <p>Avec :</p>
                        <ul className="list-disc ml-6">
                          <li>A = 0,004*0,07 = 2,8.10⁻⁴</li>
                          <li>d = 0.035 (distance entre centre de l&apos;aile et axe neutre)</li>
                        </ul>
                        <p>I<sub>ailes</sub> = 2.[0,07.0,004³/12 + 2,8.10⁻⁴.0,035²]</p>
                        <p>I<sub>ailes</sub> = 6,87.10⁻⁷</p>
                      </div>

                      <div>
                        <p>I<sub>total</sub> = I<sub>semelle</sub> + I<sub>ailes</sub></p>
                        <p>I<sub>total</sub> = 3,73.10⁻¹¹ + 6,87.10⁻⁷</p>
                        <p>I<sub>total</sub> ≈ 6,87.10⁻⁷</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="font-medium">Contrainte de flexion :</p>
                    <p>σ = M . C / I</p>
                    <p>Avec : C = 0,035mm</p>
                    <p>σ = 0,367 . 0,035 / 6,87.10⁻⁷</p>
                    <p className="font-bold">σ = 18,7 kPa</p>
                    <p className="text-sm font-medium">Très faible contrainte : la poutre en U inversé est très résistante à la flexion dans cette configuration</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Conclusion</h3>
              <div className="bg-gray-50 p-6 rounded-lg">
                <ul className="list-disc pl-6 space-y-2">
                  <li>Le moment de flexion est 0,367 Nm</li>
                  <li>La contrainte générée est ~18,7 kPa, soit très en dessous de la limite du carton</li>
                  <li>La poutre en U inversé est mécaniquement très sûre pour cette charge</li>
                </ul>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}