import React from 'react';
import { motion } from 'framer-motion';

const OutputTable = ({ results, darkMode }) => {
  if (!results || !results.processes || results.processes.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
        Process Metrics
      </h3>
      
      <div className="overflow-x-auto">
        <table className={`min-w-full divide-y divide-gray-200 ${darkMode ? 'divide-gray-700' : ''}`}>
          <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-50'}>
            <tr>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Process
              </th>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Arrival Time
              </th>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Burst Time
              </th>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Priority
              </th>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Completion Time
              </th>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Turnaround Time
              </th>
              <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300 uppercase tracking-wider' : 'text-gray-500 uppercase tracking-wider'}`}>
                Waiting Time
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
            {results.processes.map((process, index) => (
              <motion.tr 
                key={process.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={darkMode ? 'bg-gray-800' : 'bg-white'}
              >
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  P{process.id}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {process.arrivalTime}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {process.burstTime}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {process.priority}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {process.completionTime}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {process.turnaroundTime}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {process.waitingTime}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div 
          className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} shadow`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h4 className={`text-lg font-medium mb-2 ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            Average Turnaround Time
          </h4>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>
            {results.metrics.avgTurnaround.toFixed(2)}
          </p>
          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-blue-600'}`}>
            Time from arrival to completion
          </p>
        </motion.div>
        
        <motion.div 
          className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-purple-50'} shadow`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <h4 className={`text-lg font-medium mb-2 ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>
            Average Waiting Time
          </h4>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>
            {results.metrics.avgWaiting.toFixed(2)}
          </p>
          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-purple-600'}`}>
            Time spent waiting in ready queue
          </p>
        </motion.div>
        
        <motion.div 
          className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-green-50'} shadow`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <h4 className={`text-lg font-medium mb-2 ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
            Throughput
          </h4>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>
            {results.metrics.throughput.toFixed(2)}
          </p>
          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-green-600'}`}>
            Processes completed per unit time
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default OutputTable;
