import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <header className="text-center">
      <motion.h1 
        className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Priority CPU Scheduling Algorithm
      </motion.h1>
      
      <motion.p 
        className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Visualize how priority-based CPU scheduling works with preemptive and non-preemptive options.
      </motion.p>
      
      <motion.div 
        className="mt-6 flex justify-center space-x-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <span className="text-blue-800 dark:text-blue-200 font-medium">Preemptive</span>
          <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
            Higher priority processes can interrupt running processes
          </p>
        </div>
        
        <div className="px-4 py-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
          <span className="text-purple-800 dark:text-purple-200 font-medium">Non-Preemptive</span>
          <p className="text-xs text-purple-600 dark:text-purple-300 mt-1">
            Running processes complete before higher priority processes run
          </p>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
