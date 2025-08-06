import React from 'react';
import { motion } from 'framer-motion';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
  performanceRate: number;
  interventionsCompleted: number;
}

const teamData: TeamMember[] = [
  {
    id: 1,
    name: 'Sophie Martin',
    role: 'Chef d\'équipe',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    performanceRate: 98,
    interventionsCompleted: 45,
  },
  {
    id: 2,
    name: 'Thomas Leroy',
    role: 'Agent de nettoyage',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    performanceRate: 92,
    interventionsCompleted: 38,
  },
  {
    id: 3,
    name: 'Emilie Dubois',
    role: 'Agent de nettoyage',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    performanceRate: 95,
    interventionsCompleted: 42,
  },
];

const TeamPerformance: React.FC = () => {
  const getPerformanceChartData = (performanceRate: number) => {
    return {
      datasets: [
        {
          data: [performanceRate, 100 - performanceRate],
          backgroundColor: [
            performanceRate > 90 ? '#10B981' : performanceRate > 75 ? '#F59E0B' : '#EF4444',
            '#F3F4F6',
          ],
          borderWidth: 0,
          cutout: '80%',
        },
      ],
      labels: ['Complété', 'Restant'],
    };
  };

  const chartOptions = {
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    maintainAspectRatio: false,
    responsive: true,
    elements: {
      arc: {
        borderWidth: 0,
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Performance des équipes</h3>
      </div>
      
      <div className="space-y-6">
        {teamData.map((member, index) => (
          <motion.div
            key={member.id}
            className="flex items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div className="mr-4">
              <img
                src={member.avatar}
                alt={member.name}
                className="h-12 w-12 rounded-full object-cover border-2 border-white shadow"
              />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
                <div className="text-sm mt-1 sm:mt-0">
                  <span className="font-medium">{member.interventionsCompleted}</span>{' '}
                  <span className="text-gray-500">interventions</span>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="flex-1">
                  <div className="h-2 bg-gray-200 rounded-full">
                    <motion.div
                      className={`h-full rounded-full ${
                        member.performanceRate > 90
                          ? 'bg-green-500'
                          : member.performanceRate > 75
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${member.performanceRate}%` }}
                      initial={{ width: '0%' }}
                      animate={{ width: `${member.performanceRate}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                    />
                  </div>
                </div>
                <div className="ml-4 w-10 text-sm font-medium text-gray-700">
                  {member.performanceRate}%
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Performance globale</h4>
              <p className="text-sm text-gray-500">Moyenne de toutes les équipes</p>
            </div>
            <div className="relative h-16 w-16">
              <Doughnut 
                data={getPerformanceChartData(
                  Math.round(
                    teamData.reduce((acc, member) => acc + member.performanceRate, 0) / teamData.length
                  )
                )}
                options={chartOptions as any} 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold">
                  {Math.round(
                    teamData.reduce((acc, member) => acc + member.performanceRate, 0) / teamData.length
                  )}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPerformance;
