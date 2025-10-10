import Image from 'next/image';

export default function EquipePage() {
  const teamMembers = [
    {
      id: 1,
      name: "ABI CHAKRA JEAN-MARIO",
      role: "Réalisation des calculs et assemblage",
      description: "Calcul des données et montage de la grue",
      photo: "ABI-CHAKRA-JEAN-MARIO.png"
    },
    {
      id: 2,
      name: "KHADRAOUI ADIB",
      role: "Réalisation des calculs et assemblage",
      description: "Calcul des données et montage de la grue",
      photo: "KHADRAOUI-ADIB.png"
    },
    {
      id: 3,
      name: "LEBLOND CHARLOTTE",
      role: "Conception de la grue et assemblage",
      description: "Conception de la grue, maquetage et assemblage",
      photo: "LEBLOND-CHARLOTTE.png"
    },
    {
      id: 4,
      name: "BANKOUEZI SAMUEL",
      role: "Supervision technique et coordination",
      description: "Conception du blog et hébergement",
      photo: "img-inconnu.jpg"
    },
    {
      id: 5,
      name: "MOHAMED MOKRANE",
      role: "Conception de la grue et assemblage",
      description: "Conception de la grue, maquetage et assemblage",
      photo: "Mohamed-Mokrane.png"
    }
  ];
  

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Notre équipe pour le projet Gaïa
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <Image
                  src={`/${member.photo}`}
                  alt={`photo de ${member.name}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-yellow-600 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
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