import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Intervention {
  id: number;
  client: string;
  address: string;
  date: Date;
  status: 'pending' | 'confirmed' | 'cancelled';
  team: string;
  duration: number;
}

const interventions: Intervention[] = [
  {
    id: 1,
    client: 'Dupont Résidences',
    address: '15 Rue de la Paix, Paris',
    date: new Date(2025, 7, 7, 10, 0),
    status: 'confirmed',
    team: 'Équipe A',
    duration: 2,
  },
  {
    id: 2,
    client: 'Martins Locations',
    address: '8 Avenue Foch, Lyon',
    date: new Date(2025, 7, 7, 14, 30),
    status: 'pending',
    team: 'Équipe B',
    duration: 1.5,
  },
  {
    id: 3,
    client: 'Apparts Premium',
    address: '23 Boulevard des Alpes, Annecy',
    date: new Date(2025, 7, 8, 9, 0),
    status: 'confirmed',
    team: 'Équipe A',
    duration: 3,
  },
  {
    id: 4,
    client: 'Silva Locations',
    address: '42 Rue Victor Hugo, Bordeaux',
    date: new Date(2025, 7, 8, 15, 0),
    status: 'pending',
    team: 'Équipe C',
    duration: 2,
  },
  {
    id: 5,
    client: 'Legrand Appartements',
    address: '12 Rue Gambetta, Lille',
    date: new Date(2025, 7, 9, 11, 0),
    status: 'confirmed',
    team: 'Équipe B',
    duration: 2.5,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'confirmed':
      return 'Confirmé';
    case 'pending':
      return 'En attente';
    case 'cancelled':
      return 'Annulé';
    default:
      return 'Inconnu';
  }
};

const UpcomingInterventions: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-700">Prochaines interventions</h3>
        <button className="text-sm font-medium text-[#007BFF] hover:text-[#0056b3] transition-colors flex items-center">
          Voir tout
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-4">
        {interventions.map((intervention, index) => (
          <motion.div
            key={intervention.id}
            className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-all"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-2 md:mb-0">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-lg bg-[#007BFF]/10 text-[#007BFF] flex items-center justify-center mr-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{intervention.client}</h4>
                    <p className="text-sm text-gray-500">{intervention.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 mt-3 md:mt-0">
                <div className="flex items-center text-sm text-gray-600 mr-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>
                    {format(intervention.date, "d MMM, HH'h'mm", { locale: fr })}
                  </span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mr-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>{intervention.team}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mr-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{intervention.duration}h</span>
                </div>
                
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(intervention.status)}`}>
                  {getStatusLabel(intervention.status)}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingInterventions;
