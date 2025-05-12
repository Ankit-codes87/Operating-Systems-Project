import React from 'react';
import { motion } from 'framer-motion';

const ProcessCard = ({ process, onInputChange, darkMode }) => {
  const handleChange = (field, value) => {
    onInputChange(process.id, field, value);
  };

  // Generate a color based on process ID for visual distinction
  const getProcessColor = (id) => {
    const colors = [
      'from-blue-400 to-blue-600',
      'from-purple-400 to-purple-600',
      'from-green-400 to-green-600',
      'from-red-400 to-red-600',
      'from-yellow-400 to-yellow-600',
      'from-indigo-400 to-indigo-600',
      'from-pink-400 to-pink-600',
      'from-teal-400 to-teal-600',
      'from-orange-400 to-orange-600',
      'from-cyan-400 to-cyan-600'
    ];
    return colors[(id - 1) % colors.length];
  };

  return (
    <motion.div 
      className={`rounded-xl shadow-md overflow-hidden ${
        darkMode ? 'bg-gray-700' : 'bg-white'
      }`}
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
    >
      <div className={`h-2 bg-gradient-to-r ${getProcessColor(process.id)}`}></div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-bold ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Process {process.id}
          </h3>
          
          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
            darkMode ? 'bg-gray-800' : 'bg-gray-100'
          }`}>
            <span className={`text-sm font-medium ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              P{process.id}
            </span>
          </span>
        </div>
        
        <div className="space-y-3">
          <div>
            <label 
              htmlFor={`arrival-${process.id}`} 
              className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Arrival Time
            </label>
            <input
              id={`arrival-${process.id}`}
              type="number"
              min="0"
              value={process.arrivalTime}
              onChange={(e) => handleChange('arrivalTime', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-800 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200`}
            />
          </div>
          
          <div>
            <label 
              htmlFor={`burst-${process.id}`} 
              className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Burst Time
            </label>
            <input
              id={`burst-${process.id}`}
              type="number"
              min="1"
              value={process.burstTime}
              onChange={(e) => handleChange('burstTime', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-800 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200`}
            />
          </div>
          
          <div>
            <label 
              htmlFor={`priority-${process.id}`} 
              className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Priority (Lower = Higher Priority)
            </label>
            <input
              id={`priority-${process.id}`}
              type="number"
              min="1"
              value={process.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-800 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProcessCard;
