import React from 'react';
import { Activity, Clock, Zap, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MetricsPanel({ result, isAnalyzing }) {
  
  if (isAnalyzing) {
    return (
      <div className="bg-dark-800 p-6 rounded-2xl border border-dark-700 shadow-xl h-full flex items-center justify-center">
         <div className="text-center">
            <Activity className="w-10 h-10 text-primary animate-pulse mx-auto mb-4" />
            <p className="text-gray-400 font-medium">Analyzing Array & Running Logic...</p>
         </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-dark-800 p-6 rounded-2xl border border-dark-700 shadow-xl h-full flex flex-col justify-center items-center text-center">
         <Cpu className="w-12 h-12 text-gray-600 mb-4" />
         <h3 className="text-lg font-medium text-gray-300">Awaiting Data</h3>
         <p className="text-sm text-gray-500 max-w-xs mt-2">
           Generate an array and click Analyze to let the Decision Engine choose the optimal algorithm.
         </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={result.algorithmUsed}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="bg-dark-800 p-6 rounded-2xl border border-dark-700 shadow-xl flex flex-col h-full"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xs font-bold text-accent uppercase tracking-wider mb-1">Selected Algorithm</h2>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              {result.algorithmUsed.replace(/_/g, ' ')}
            </h1>
          </div>
        </div>

        <div className="bg-dark-900 rounded-xl p-4 border border-dark-700 mb-6">
          <h3 className="text-sm font-semibold text-gray-300 mb-2">Why was this chosen?</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            {result.explanation}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-auto">
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-700 flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-semibold mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Time Complexity
            </span>
            <span className="text-lg font-mono text-primary font-bold mt-auto">
              {result.timeComplexity}
            </span>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-700 flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-semibold mb-1 flex items-center gap-1">
              <Activity className="w-3 h-3" /> Space Complexity
            </span>
            <span className="text-lg font-mono text-accent font-bold mt-auto">
              {result.spaceComplexity}
            </span>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-700 col-span-2 flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-semibold mb-1 flex items-center gap-1">
              Total Steps to Sort
            </span>
            <span className="text-2xl font-mono text-white font-bold mt-auto">
              {result.steps.length - 1}
            </span>
          </div>
        </div>

      </motion.div>
    </AnimatePresence>
  );
}
