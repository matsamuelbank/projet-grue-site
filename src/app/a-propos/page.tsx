export default function AProposPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* en-tête de la page */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            à propos de la grue
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            cette page contiendra toutes les informations sur notre projet de construction de grue
          </p>
        </div>

       
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <p className="text-gray-500 text-lg">
            contenu Vendredi 10 octobre 2025...
          </p>
        </div>
      </div>
    </div>
  )
}