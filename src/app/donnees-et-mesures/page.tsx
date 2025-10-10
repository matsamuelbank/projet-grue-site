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
            
            {/* Hypothèses de calculs */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Hypothèses de calculs</h2>
              
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paramètre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valeur</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unité</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Accélération gravitationnelle (g)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">9,81</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m/s²</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Hauteur de levage (maquette 1:10)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">0,4</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Déplacement (maquette)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">0,3</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Masse à supporter</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">340</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">g</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Masse des poulies (44,5 x 5)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">222,5</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">g</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Total de la masse</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">562,5</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">g</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Coefficient de frottement (μr)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">0,02</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Nombre de roues</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">8</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Calculs de forces */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Résultats des calculs</h2>
              
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Calcul</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Formule</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Résultat</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Poids de la charge</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">P = m.g = 0,5625 x 9,81</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">5,52 N</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Tension poulie</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Tpoulie = 5,52 / 5</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">1,104 N</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Masse à soulever</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">mact = 1,104 / 9,81</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">0,112 kg</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Force totale</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Ftotale = 0,6625 x 9,81</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">6,5 N</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Force par roue</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">6,5 / 8</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">0,8 N</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Charge par roue</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">0,6625 / 8</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">0,08 kg</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Calculs structurels */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculs structurels</h2>
              
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Élément</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paramètre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valeur</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unité</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" rowSpan={4}>Mât vertical<br/><span className="text-xs text-gray-500">(Section creuse 7x7cm)</span></td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">B (dimension extérieure)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">0,07</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">b (dimension intérieure)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">0,06</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Moment d&apos;inertie (I)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">9,2 . 10⁻⁸</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m⁴</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Charge critique (Fcr)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-yellow-600">38,5</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">N</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" rowSpan={4}>Mât horizontal<br/><span className="text-xs text-gray-500">(Section U inversé 7x7cm)</span></td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Moment de flexion (M)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">0,367</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">N.m</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Moment d&apos;inertie semelle</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">3,73 . 10⁻¹¹</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m⁴</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Moment d&apos;inertie ailes</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">6,87 . 10⁻⁷</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">m⁴</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Contrainte de flexion (σ)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-yellow-600">18,7</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">kPa</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Conclusion */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Conclusion</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Le moment de flexion est 0,367 Nm</li>
                  <li>La contrainte générée est ~18,7 kPa, soit très en dessous de la limite du carton</li>
                  <li>La poutre en U inversé est mécaniquement très sûre pour cette charge</li>
                </ul>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}