import Link from 'next/link';

export default function BlogPage() {
  // liste des articles du blog
  const articles = [
    {
      id: 'materiaux',
      title: 'Matériaux à disposition pour la construction de Gaïa',
      excerpt: 'Inventaire et analyse du matériel disponible : cordes, pics, poulies et cartons.',
      date: 'Mercredi 08 octobre 2025',
      category: 'Matériaux',
      available: true
    },
    {
      id: 'conception',
      title: 'Conception de Gaïa',
      excerpt: 'Étude de la conception et des plans de notre grue Gaïa.',
      date: 'Jeudi 09 octobre 2025',
      category: 'Conception',
      available: true
    },
    {
      id: 'calculs',
      title: 'Calculs de résistance et stabilité',
      excerpt: 'Calculs techniques pour assurer la sécurité et l\'efficacité.',
      date: 'Jeudi 09 octobre 2025',
      category: 'Calculs',
      available: true
    },
    {
      id: 'assemblage',
      title: 'Assemblage de Gaïa',
      excerpt: 'Étapes de montage et assemblage de notre grue Gaïa.',
      date: 'Vendredi 10 octobre 2025',
      category: 'Assemblage',
      available: true
    },
    {
      id: 'tests',
      title: 'Tests et validation',
      excerpt: 'Tests de fonctionnement et validation des performances.',
      date: 'Vendredi 10 octobre 2025',
      category: 'Tests',
      available: true
    },
    {
      id: 'bilan',
      title: 'Bilan du projet Gaïa',
      excerpt: 'Retour d\'expérience et conclusions du projet Gaïa.',
      date: 'Vendredi 10 octobre 2025',
      category: 'Bilan',
      available: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* en-tête de la page */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Blog du Projet Gaïa
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Suivez l&apos;avancement de notre projet Gaïa, grue à énergie humaine.
          </p>
        </div>

        {/* liste des articles */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-semibold">
                    {article.category}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {article.date}
                  </span>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h2>
                
                <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                  {article.excerpt}
                </p>
                
                <Link
                  href={`/blog/${article.id}`}
                  className="inline-flex items-center bg-black text-white hover:text-yellow-400 font-medium px-4 py-2 rounded mt-auto"
                >
                  Lire l&apos;article
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}