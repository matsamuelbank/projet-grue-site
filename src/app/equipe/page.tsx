import Image from 'next/image';

export default function EquipePage() {
  // tableau contenant des objets membre de l'équipe
  const teamMembers = [
    {
      id: 1,
      name: "ABI CHAKRA JEAN-MARIO",
      role: "Role",
      description: "description role",
      photo: "ABI-CHAKRA-JEAN-MARIO.png"
    },
    {
      id: 2,
      name: "KHADRAOUI ADIB",
      role: "Role",
      description: "description role",
      photo: "KHADRAOUI-ADIB.png"
    },
    {
      id: 3,
      name: "LEBLOND CHARLOTTE",
      role: "Role : Gestionaire et développeur du site",
      description: "Mise en place de la gestion du temps et des ressource et développement du site",
      photo: "LEBLOND-CHARLOTTE.png"
    },
    {
      id: 4,
      name: "BANKOUEZI SAMUEL",
      role: "Role",
      description: "description role",
      photo: "img-inconnu.jpg"
    },
    {
      id: 5,
      name: "MOHAMED MOKRANE ",
      role: "Role",
      description: "description role",
      photo: "Mohamed-Mokrane.png"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* en-tête de la page */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Notre équipe pour le projet du séminaire d&apos;intégration
          </h1>
        </div>

        {/* cards des membres de l'équipe */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* image */}
              <div className="aspect-square overflow-hidden">
                <Image
                  src={`/${member.photo}`}
                  alt={`photo de ${member.name}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* informations*/}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-yellow-600 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}