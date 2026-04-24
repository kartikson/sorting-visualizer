import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function Visualizer2D({ currentStep }) {
  if (!currentStep || !currentStep.array) {
    return (
      <div className="flex h-64 items-center justify-center bg-dark-800 rounded-xl border border-dark-700 shadow-inner mt-4">
        <p className="text-gray-400">2D Matrix View</p>
      </div>
    );
  }

  const { array, comparing, swapping, sorted } = currentStep;
  const n = array.length;
  const cols = Math.ceil(Math.sqrt(n));
  const rows = Math.ceil(n / cols);
  const maxVal = Math.max(...array, 1);

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    gap: '4px',
  };

  return (
    <div className="mt-4 p-4 bg-dark-800 rounded-xl border border-dark-700 shadow-inner overflow-hidden">
      <h3 className="text-sm text-gray-400 mb-2 font-semibold">2D Matrix Representation</h3>
      <div style={gridStyle} className="w-full max-w-2xl mx-auto">
        {array.map((value, idx) => {
          let bgColor = 'bg-dark-700';
          let borderColor = 'border-dark-600';
          
          if (sorted.includes(idx)) {
            bgColor = 'bg-green-500/20';
            borderColor = 'border-green-500';
          } else if (swapping.includes(idx)) {
            bgColor = 'bg-red-500/40';
            borderColor = 'border-red-500';
          } else if (comparing.includes(idx)) {
            bgColor = 'bg-yellow-400/40';
            borderColor = 'border-yellow-400';
          } else {
            // Heatmap style coloring for default state based on value
            const intensity = 0.2 + (value / maxVal) * 0.8; // 0.2 to 1.0
            bgColor = `rgba(59, 130, 246, ${intensity})`; // Blue primary color
            borderColor = 'border-primary/50';
          }

          return (
            <motion.div
              key={idx}
              layout
              className={`aspect-square flex items-center justify-center rounded-md border text-xs font-medium text-white shadow-sm transition-colors`}
              style={{ backgroundColor: bgColor.startsWith('rgba') ? bgColor : undefined }}
              initial={false}
            >
              <div className={`w-full h-full flex items-center justify-center ${bgColor.startsWith('rgba') ? '' : bgColor} ${borderColor}`}>
                {n <= 100 && value}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
