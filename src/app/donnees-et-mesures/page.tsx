export default function DonneesEtMesuresPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* en-tête de la page */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Données et mesures
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculs de la maquette
          </p>
        </div>

        {/* contenu principal */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Calculs de la maquette */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculs de la maquette</h2>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Masses à supporter</h3>
                <div className="space-y-2">
                  <p className="text-gray-700">Masse à supporter : <span className="font-medium">340g</span></p>
                  <p className="text-gray-700">Masse des poulies : <span className="font-medium">44,5 . 5 = 222,5 g</span></p>
                  <p className="text-gray-700">Total de la masse : <span className="font-medium">340 + 222,5 = 562,5 g</span></p>
                  <p className="text-gray-700 font-medium">P = m.g = 0,5625 . 9,81 = <span className="text-gray-900 font-bold">5,52 N</span></p>
                </div>
              </div>
            </section>

            {/* Mât vertical */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Mât vertical : calcul de flambement</h2>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-4">Section creuse de <span className="font-medium">7*7cm</span></p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Moment d&apos;inertie :</h4>
                    <p className="text-gray-700">Ι = (B⁴ - b⁴) / 12</p>
                    <p className="text-gray-700">Avec :</p>
                    <ul className="list-disc ml-6 text-gray-700">
                      <li>B = 0.07 m</li>
                      <li>b = 0.07-(2*0.004) = 0.06 m</li>
                    </ul>
                    <p className="text-gray-700">Ι = (0.07⁴ - 0.06⁴) / 12</p>
                    <p className="text-gray-700 font-medium">Ι = 9.2 . 10⁻⁸ m⁴</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Charge critique d&apos;Euler :</h4>
                    <p className="text-gray-700">Fcr = π²ΕΙ / (KL)²</p>
                    <p className="text-gray-700">Avec :</p>
                    <ul className="list-disc ml-6 text-gray-700">
                      <li>E = 300 MPa module d&apos;élasticité du carton</li>
                      <li>K = 0.7 (configuration articulée-encastré)</li>
                      <li>L = 0.8m</li>
                    </ul>
                    <p className="text-gray-700">Fcr = π² . 3.10⁸ . 9,2.10⁻⁸ / (0,7 . 0,8)²</p>
                    <p className="text-gray-900 font-bold text-lg">Fcr = 38,5 N</p>
                    <p className="text-sm text-gray-600 mt-2">La charge critique est supérieure à la charge de 5,52 N le poteau va donc supporter la charge imposée.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Mât horizontal */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Mât horizontal</h2>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-4">Section en U inversé de <span className="font-medium">7*7cm</span></p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Moment de flexion :</h4>
                    <p className="text-gray-700">M = F . L / 8</p>
                    <p className="text-gray-700">M = 5,52 . 0,532 / 8</p>
                    <p className="text-gray-700 font-medium">M = 0,367 N.m</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Moment d&apos;inertie :</h4>
                    <p className="text-gray-700 mb-2">On calcule la somme des moments :</p>
                    
                    <div className="ml-4 space-y-3">
                      <div>
                        <p className="font-medium text-gray-700">1 semelle supérieure hauteur de 4 cm et largeur de 7cm</p>
                        <p className="text-gray-700">Isemelle = bh³ / 12</p>
                        <p className="text-gray-700">Isemelle = 0,07.0,004³ / 12</p>
                        <p className="text-gray-700">Isemelle = 3,73.10⁻¹¹ m⁴</p>
                      </div>

                      <div>
                        <p className="font-medium text-gray-700">2 ailes verticales de hauteur de 7 cm et largeur de 4 cm</p>
                        <p className="text-gray-700">Iailes = 2.[h.b³/12 + A.d²]</p>
                        <p className="text-gray-700">Avec :</p>
                        <ul className="list-disc ml-6 text-gray-700">
                          <li>A = 0,004*0,07 = 2,8.10⁻⁴</li>
                          <li>d = 0.035 (distance entre centre de l&apos;aile et axe neutre)</li>
                        </ul>
                        <p className="text-gray-700">Iailes = 2.[0,07.0,004³/12 + 2,8.10⁻⁴.0,035²]</p>
                        <p className="text-gray-700">Iailes = 6,87.10⁻⁷</p>
                      </div>

                      <div>
                        <p className="text-gray-700">Itotal = Isemelle + Iailes</p>
                        <p className="text-gray-700">Itotal = 3,73.10⁻¹¹ + 6,87.10⁻⁷</p>
                        <p className="text-gray-700 font-medium">Itotal ≈ 6,87.10⁻⁷</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Contrainte de flexion :</h4>
                    <p className="text-gray-700">σ = M . C / I</p>
                    <p className="text-gray-700">Avec : C = 0,035mm</p>
                    <p className="text-gray-700">σ = 0,367 . 0,035 / 6,87.10⁻⁷</p>
                    <p className="text-gray-900 font-bold text-lg">σ = 18,7 kPa</p>
                    <p className="text-sm text-gray-600 mt-2">Très faible contrainte : la poutre en U inversé est très résistante à la flexion dans cette configuration</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Conclusion */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Conclusion</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <ul className="space-y-2 text-gray-700">
                  <li>• Le moment de flexion est 0,367 Nm</li>
                  <li>• La contrainte générée est ~18,7 kPa, soit très en dessous de la limite du carton</li>
                  <li>• La poutre en U inversé est mécaniquement très sûre pour cette charge</li>
                </ul>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}