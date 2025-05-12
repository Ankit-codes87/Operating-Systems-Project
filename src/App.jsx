import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import InputForm from './components/InputForm';
import GanttChart from './components/GanttChart';
import OutputTable from './components/OutputTable';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [processes, setProcesses] = useState([
    { id: 1, arrivalTime: 0, burstTime: 6, priority: 2 },
    { id: 2, arrivalTime: 1, burstTime: 4, priority: 1 },
    { id: 3, arrivalTime: 2, burstTime: 8, priority: 3 }
  ]);
  const [preemptive, setPreemptive] = useState(true);
  const [results, setResults] = useState(null);
  const [numProcesses, setNumProcesses] = useState(3);

  // Load saved data from localStorage on initial render
  useEffect(() => {
    const savedProcesses = localStorage.getItem('savedProcesses');
    const savedPreemptive = localStorage.getItem('savedPreemptive');
    
    if (savedProcesses) {
      const parsedProcesses = JSON.parse(savedProcesses);
      setProcesses(parsedProcesses);
      setNumProcesses(parsedProcesses.length);
    }
    
    if (savedPreemptive) {
      setPreemptive(JSON.parse(savedPreemptive));
    }
  }, []);

  // Save data to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('savedProcesses', JSON.stringify(processes));
    localStorage.setItem('savedPreemptive', JSON.stringify(preemptive));
  }, [processes, preemptive]);

  const handleProcessChange = (updatedProcesses) => {
    setProcesses(updatedProcesses);
  };

  const handleNumProcessesChange = (num) => {
    const newNum = parseInt(num);
    setNumProcesses(newNum);
    
    // Adjust processes array based on new number
    if (newNum > processes.length) {
      // Add new processes
      const newProcesses = [...processes];
      for (let i = processes.length + 1; i <= newNum; i++) {
        newProcesses.push({
          id: i,
          arrivalTime: 0,
          burstTime: 1,
          priority: 1
        });
      }
      setProcesses(newProcesses);
    } else if (newNum < processes.length) {
      // Remove excess processes
      setProcesses(processes.slice(0, newNum));
    }
  };

  const handleRunSimulation = () => {
    const simulationResults = simulatePriorityScheduling([...processes], preemptive);
    setResults(simulationResults);
  };

  const simulatePriorityScheduling = (procs, isPreemptive) => {
    // Create a copy of processes to avoid mutating state directly
    const processesCopy = procs.map(p => ({ ...p, remainingTime: p.burstTime }));
    let currentTime = 0;
    let completed = 0;
    const ganttChart = [];
    const readyQueue = [];
    const completedProcesses = [];
    let lastRunningProcess = null;

    // Find the earliest arrival time
    const earliestArrival = Math.min(...processesCopy.map(p => p.arrivalTime));
    currentTime = earliestArrival;

    while (completed < processesCopy.length) {
      // Add arriving processes to ready queue
      processesCopy.forEach(p => {
        if (p.arrivalTime <= currentTime && !readyQueue.includes(p) && p.remainingTime > 0 && !completedProcesses.some(cp => cp.id === p.id)) {
          readyQueue.push(p);
        }
      });

      if (readyQueue.length === 0) {
        // No process available, advance time to next arrival
        const nextArrival = processesCopy
          .filter(p => p.arrivalTime > currentTime && p.remainingTime > 0)
          .reduce((min, p) => Math.min(min, p.arrivalTime), Infinity);
        
        if (nextArrival === Infinity) {
          // No more processes will arrive, we're done
          break;
        }
        
        // If there's idle time, add it to the Gantt chart
        if (nextArrival > currentTime) {
          ganttChart.push({
            processId: 'idle',
            startTime: currentTime,
            endTime: nextArrival,
            duration: nextArrival - currentTime
          });
        }
        
        currentTime = nextArrival;
        continue;
      }

      // Sort by priority (lower number = higher priority)
      readyQueue.sort((a, b) => {
        if (a.priority === b.priority) {
          // If priorities are equal, sort by arrival time
          return a.arrivalTime - b.arrivalTime;
        }
        return a.priority - b.priority;
      });
      
      const currentProcess = readyQueue[0];

      if (isPreemptive) {
        // Check if we need to create a new Gantt chart entry or extend the previous one
        if (lastRunningProcess !== currentProcess.id) {
          // New process is running, create new Gantt entry
          ganttChart.push({
            processId: currentProcess.id,
            startTime: currentTime,
            endTime: currentTime + 1,
            duration: 1
          });
          lastRunningProcess = currentProcess.id;
        } else {
          // Same process continues, extend the last Gantt entry
          const lastEntry = ganttChart[ganttChart.length - 1];
          lastEntry.endTime += 1;
          lastEntry.duration += 1;
        }

        // Execute for 1 time unit
        currentTime++;
        currentProcess.remainingTime--;

        if (currentProcess.remainingTime === 0) {
          // Process completed
          const completedProcess = {
            ...currentProcess,
            completionTime: currentTime,
            turnaroundTime: currentTime - currentProcess.arrivalTime,
            waitingTime: (currentTime - currentProcess.arrivalTime) - currentProcess.burstTime
          };
          completedProcesses.push(completedProcess);
          completed++;
          
          // Remove from ready queue
          const index = readyQueue.findIndex(p => p.id === currentProcess.id);
          if (index !== -1) {
            readyQueue.splice(index, 1);
          }
          
          lastRunningProcess = null; // Reset for next process
        }
      } else {
        // Non-preemptive - execute entire burst time
        ganttChart.push({
          processId: currentProcess.id,
          startTime: currentTime,
          endTime: currentTime + currentProcess.remainingTime,
          duration: currentProcess.remainingTime
        });

        currentTime += currentProcess.remainingTime;
        currentProcess.remainingTime = 0;

        const completedProcess = {
          ...currentProcess,
          completionTime: currentTime,
          turnaroundTime: currentTime - currentProcess.arrivalTime,
          waitingTime: (currentTime - currentProcess.arrivalTime) - currentProcess.burstTime
        };
        completedProcesses.push(completedProcess);
        completed++;
        
        // Remove from ready queue
        const index = readyQueue.findIndex(p => p.id === currentProcess.id);
        if (index !== -1) {
          readyQueue.splice(index, 1);
        }
      }
    }

    // Sort completed processes by ID for consistent display
    completedProcesses.sort((a, b) => a.id - b.id);

    // Calculate metrics
    const avgTurnaround = completedProcesses.reduce((sum, p) => sum + p.turnaroundTime, 0) / completedProcesses.length;
    const avgWaiting = completedProcesses.reduce((sum, p) => sum + p.waitingTime, 0) / completedProcesses.length;
    const throughput = completedProcesses.length / currentTime;

    return {
      processes: completedProcesses,
      ganttChart,
      metrics: {
        avgTurnaround,
        avgWaiting,
        throughput
      }
    };
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8">
        <div className="absolute top-4 right-4">
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Header />
        </motion.div>
        
        <motion.div 
          className={`mt-8 p-6 rounded-xl shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <InputForm 
            processes={processes}
            preemptive={preemptive}
            setPreemptive={setPreemptive}
            onProcessChange={handleProcessChange}
            numProcesses={numProcesses}
            onNumProcessesChange={handleNumProcessesChange}
            onRunSimulation={handleRunSimulation}
            darkMode={darkMode}
          />
        </motion.div>
        
        {results && (
          <>
            <motion.div 
              className={`mt-8 p-6 rounded-xl shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-4 text-center">
                <span className={`${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Scheduling Results</span>
              </h2>
              
              <div className="mb-8">
                <GanttChart 
                  ganttData={results.ganttChart} 
                  darkMode={darkMode} 
                />
              </div>
              
              <OutputTable 
                results={results} 
                darkMode={darkMode} 
              />
            </motion.div>
          </>
        )}
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12"
        >
          <Footer darkMode={darkMode} />
        </motion.div>
      </div>
    </div>
  );
}

export default App;
