import React from 'react';
import { motion } from 'framer-motion';

export default function Visualizer1D({ currentStep }) {
  if (!currentStep || !currentStep.array) {
    return (
      <div className="flex h-64 items-center justify-center bg-dark-800 rounded-xl border border-dark-700 shadow-inner">
        <p className="text-gray-400">Generate an array to see visualization</p>
      </div>
    );
  }

  const { array, comparing, swapping, sorted } = currentStep;
  
  // Find max value for scaling heights
  const maxVal = Math.max(...array, 1);

  return (
    <div className="flex h-64 items-end justify-center gap-1 bg-dark-800 p-4 rounded-xl border border-dark-700 shadow-inner overflow-hidden">
      {array.map((value, idx) => {
        let bgColor = 'bg-primary';
        if (sorted.includes(idx)) bgColor = 'bg-green-500';
        else if (swapping.includes(idx)) bgColor = 'bg-red-500';
        else if (comparing.includes(idx)) bgColor = 'bg-yellow-400';

        const heightPercentage = (value / maxVal) * 100;

        return (
          <motion.div
            key={idx}
            layout
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`w-full rounded-t-sm ${bgColor}`}
            style={{ height: `${heightPercentage}%`, minHeight: '4px' }}
            title={`Value: ${value}`}
          />
        );
      })}
    </div>
  );
}
