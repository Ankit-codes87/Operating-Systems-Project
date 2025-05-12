import React from 'react';
import { motion } from 'framer-motion';
import ProcessCard from './ProcessCard';

const InputForm = ({ 
  processes, 
  preemptive, 
  setPreemptive, 
  onProcessChange, 
  numProcesses, 
  onNumProcessesChange, 
  onRunSimulation,
  darkMode
}) => {
  const handleProcessInputChange = (id, field, value) => {
    const updatedProcesses = processes.map(process => {
      if (process.id === id) {
        return { ...process, [field]: parseInt(value) || 0 };
      }
      return process;
    });
    onProcessChange(updatedProcesses);
  };

  return (
    <div>
      <h2 className={`text-2xl font-bold mb-6 text-center ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
        Configure Scheduling Parameters
      </h2>
      
      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="w-full md:w-1/2">
            <label className="block text-sm font-medium mb-2">Scheduling Type</label>
            <div className="flex gap-4">
              <motion.button
                className={`px-4 py-2 rounded-lg transition-colors ${
                  preemptive 
                    ? 'bg-blue-500 text-white' 
                    : `${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPreemptive(true)}
              >
                Preemptive
              </motion.button>
              
              <motion.button
                className={`px-4 py-2 rounded-lg transition-colors ${
                  !preemptive 
                    ? 'bg-purple-500 text-white' 
                    : `${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPreemptive(false)}
              >
                Non-Preemptive
              </motion.button>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <label htmlFor="numProcesses" className="block text-sm font-medium mb-2">
              Number of Processes
            </label>
            <input
              id="numProcesses"
              type="number"
              min="1"
              max="10"
              value={numProcesses}
              onChange={(e) => onNumProcessesChange(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Process Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {processes.map((process, index) => (
            <motion.div
              key={process.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ProcessCard
                process={process}
                onInputChange={handleProcessInputChange}
                darkMode={darkMode}
              />
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center mt-8">
        <motion.button
          className={`px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-lg`}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onRunSimulation}
        >
          Compute Scheduling
        </motion.button>
      </div>
    </div>
  );
};

export default InputForm;
