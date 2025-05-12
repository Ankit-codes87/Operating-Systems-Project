import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const GanttChart = ({ ganttData, darkMode }) => {
  const chartRef = useRef(null);
  const [tooltipInfo, setTooltipInfo] = useState(null);
  
  // Generate a color based on process ID for visual distinction
  const getProcessColor = (processId) => {
    if (processId === 'idle') {
      return darkMode ? '#4B5563' : '#E5E7EB'; // Gray for idle time
    }
    
    const colors = [
      '#3B82F6', // blue
      '#8B5CF6', // purple
      '#10B981', // green
      '#EF4444', // red
      '#F59E0B', // yellow
      '#6366F1', // indigo
      '#EC4899', // pink
      '#14B8A6', // teal
      '#F97316', // orange
      '#06B6D4'  // cyan
    ];
    
    return colors[(parseInt(processId) - 1) % colors.length];
  };
  
  const handleMouseEnter = (item, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltipInfo({
      processId: item.processId,
      startTime: item.startTime,
      endTime: item.endTime,
      duration: item.duration,
      x: rect.left + rect.width / 2,
      y: rect.top
    });
  };
  
  const handleMouseLeave = () => {
    setTooltipInfo(null);
  };
  
  // Function to export the Gantt chart as an image
  const exportAsImage = () => {
    if (!chartRef.current) return;
    
    // Hide tooltip before capturing
    setTooltipInfo(null);
    
    // Use html2canvas or similar library to capture the chart
    // For simplicity, we'll just alert the user that this feature would be implemented
    alert('This would export the Gantt chart as an image in a real implementation.');
  };
  
  // Calculate the total time span for scaling
  const totalTimeSpan = ganttData.length > 0 
    ? ganttData[ganttData.length - 1].endTime 
    : 0;
  
  // Calculate the width of each time unit (in pixels)
  const timeUnitWidth = 40; // pixels per time unit
  
  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-4">
        <h3 className={`text-xl font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
          Gantt Chart
        </h3>
        
       
      </div>
      
      <div 
        ref={chartRef}
        className={`overflow-x-auto pb-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-inner`}
      >
        <div 
          className="relative" 
          style={{ 
            minWidth: '100%', 
            width: `${Math.max(totalTimeSpan * timeUnitWidth, 300)}px` 
          }}
        >
          {/* Gantt bars */}
          <div className="flex h-16 mt-4">
            {ganttData.map((item, index) => (
              <motion.div
                key={index}
                className="relative h-full flex items-center justify-center text-white font-medium"
                style={{
                  width: `${item.duration * timeUnitWidth}px`,
                  backgroundColor: getProcessColor(item.processId),
                  marginRight: '1px'
                }}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onMouseEnter={(e) => handleMouseEnter(item, e)}
                onMouseLeave={handleMouseLeave}
              >
                {item.processId === 'idle' ? 'Idle' : `P${item.processId}`}
              </motion.div>
            ))}
          </div>
          
          {/* Time markers */}
          <div className="flex border-t border-gray-300 dark:border-gray-600 mt-2 pt-1">
            {Array.from({ length: totalTimeSpan + 1 }).map((_, i) => (
              <div 
                key={i} 
                className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                style={{ 
                  width: `${timeUnitWidth}px`, 
                  textAlign: 'center',
                  borderLeft: i > 0 ? `1px solid ${darkMode ? '#4B5563' : '#E5E7EB'}` : 'none'
                }}
              >
                {i}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Tooltip */}
      {tooltipInfo && (
        <div 
          className={`absolute z-10 p-2 rounded-md shadow-lg text-sm ${
            darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
          }`}
          style={{
            left: `${tooltipInfo.x}px`,
            top: `${tooltipInfo.y - 70}px`,
            transform: 'translateX(-50%)',
            border: `1px solid ${darkMode ? '#4B5563' : '#E5E7EB'}`
          }}
        >
          <div className="font-bold">
            {tooltipInfo.processId === 'idle' ? 'Idle Time' : `Process ${tooltipInfo.processId}`}
          </div>
          <div>Start: {tooltipInfo.startTime}</div>
          <div>End: {tooltipInfo.endTime}</div>
          <div>Duration: {tooltipInfo.duration}</div>
          
          {/* Arrow pointing down */}
          <div 
            className={`absolute w-3 h-3 rotate-45 ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
            style={{
              left: '50%',
              bottom: '-6px',
              marginLeft: '-6px',
              borderRight: `1px solid ${darkMode ? '#4B5563' : '#E5E7EB'}`,
              borderBottom: `1px solid ${darkMode ? '#4B5563' : '#E5E7EB'}`
            }}
          ></div>
        </div>
      )}
      
      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3">
        <div className="text-sm font-medium">Legend:</div>
        {ganttData
          .filter((item, index, self) => 
            self.findIndex(t => t.processId === item.processId) === index
          )
          .map((item) => (
            <div key={item.processId} className="flex items-center">
              <div 
                className="w-4 h-4 mr-1 rounded-sm"
                style={{ backgroundColor: getProcessColor(item.processId) }}
              ></div>
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {item.processId === 'idle' ? 'Idle' : `Process ${item.processId}`}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
};

export default GanttChart;
