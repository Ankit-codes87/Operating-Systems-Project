import React from 'react';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`py-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-semibold mb-2">Priority CPU Scheduling Simulator</h3>
            <p className="text-sm">
              A visual demonstration of priority-based CPU scheduling algorithms for educational purposes.
            </p>
          </div>
          
          <div className="text-sm">
            <div className="mb-2">
              <h4 className="font-medium mb-1">About Priority Scheduling</h4>
              <p>
                Priority scheduling assigns each process a priority and allocates the CPU to the process with the highest priority.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-1">Key Concepts</h4>
              <ul className="list-disc list-inside">
                <li>Preemptive: Higher priority processes can interrupt running processes</li>
                <li>Non-Preemptive: Running processes complete before higher priority processes run</li>
                <li>Lower priority number indicates higher priority</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} Priority CPU Scheduling Simulator | 
            <span className="ml-1">
              Created for Operating Systems Course Demonstration
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
