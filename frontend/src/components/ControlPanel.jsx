import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Settings2, RefreshCw } from 'lucide-react';

export default function ControlPanel({ 
  onGenerate, 
  onSort, 
  playback, 
  isAnalyzing,
  selectedAlgo,
  setSelectedAlgo,
  stableRequired,
  setStableRequired
}) {
  const [arraySize, setArraySize] = useState(50);
  const [dataType, setDataType] = useState('RANDOM'); // RANDOM, NEARLY_SORTED, MANY_DUPLICATES

  const handleGenerate = () => {
    onGenerate(arraySize, dataType);
  };

  return (
    <div className="bg-dark-800 p-6 rounded-2xl border border-dark-700 shadow-xl flex flex-col gap-6">
      
      {/* Array Generation Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-primary" /> Data Configuration
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="flex justify-between text-sm text-gray-400 mb-1">
              <span>Array Size</span>
              <span>{arraySize} Elements</span>
            </label>
            <input 
              type="range" 
              min="10" 
              max="200" 
              value={arraySize}
              onChange={(e) => setArraySize(Number(e.target.value))}
              disabled={playback.isPlaying || isAnalyzing || (playback.steps.length > 1 && !playback.isFinished)}
              className="w-full accent-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select 
              className="bg-dark-900 border border-dark-700 text-sm rounded-lg p-2 text-white outline-none focus:border-primary"
              value={dataType}
              onChange={(e) => setDataType(e.target.value)}
              disabled={playback.isPlaying || isAnalyzing || (playback.steps.length > 1 && !playback.isFinished)}
            >
              <option value="RANDOM">Random Data</option>
              <option value="NEARLY_SORTED">Nearly Sorted</option>
              <option value="MANY_DUPLICATES">Many Duplicates</option>
              <option value="REVERSED">Reversed</option>
            </select>
            <button 
              onClick={handleGenerate}
              disabled={playback.isPlaying || isAnalyzing}
              className="bg-dark-700 hover:bg-dark-600 text-white text-sm font-medium rounded-lg p-2 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className="w-4 h-4" /> Generate
            </button>
          </div>
        </div>
      </div>

      <div className="h-px bg-dark-700 w-full" />

      {/* Algorithm Selection Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-accent" /> Algorithm Selection
        </h2>
        
        <div className="space-y-4">
          <select 
            className="w-full bg-dark-900 border border-dark-700 text-sm rounded-lg p-2.5 text-white outline-none focus:border-accent"
            value={selectedAlgo}
            onChange={(e) => setSelectedAlgo(e.target.value)}
            disabled={playback.isPlaying || isAnalyzing}
          >
            <option value="AUTO">✨ Auto (Adaptive Engine) ✨</option>
            <option value="BUBBLE_SORT">Bubble Sort</option>
            <option value="SELECTION_SORT">Selection Sort</option>
            <option value="INSERTION_SORT">Insertion Sort</option>
            <option value="MERGE_SORT">Merge Sort</option>
            <option value="QUICK_SORT">Quick Sort</option>
            <option value="QUICK_SORT_3WAY">3-Way Quick Sort</option>
            <option value="HEAP_SORT">Heap Sort</option>
            <option value="COUNTING_SORT">Counting Sort</option>
            <option value="RADIX_SORT">Radix Sort</option>
          </select>

          <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
            <input 
              type="checkbox" 
              checked={stableRequired}
              onChange={(e) => setStableRequired(e.target.checked)}
              disabled={playback.isPlaying || isAnalyzing}
              className="w-4 h-4 rounded accent-accent bg-dark-900 border-dark-700"
            />
            Require Stable Sort
          </label>

          <button 
            onClick={onSort}
            disabled={playback.isPlaying || isAnalyzing || (playback.steps.length > 1 && !playback.isFinished)}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-blue-500 hover:to-purple-500 text-white font-bold py-2.5 rounded-lg shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:grayscale"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze & Sort'}
          </button>
        </div>
      </div>

      <div className="h-px bg-dark-700 w-full" />

      {/* Playback Controls */}
      <div>
        <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Playback</h2>
        
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={playback.stepBackward}
            disabled={playback.currentStepIndex === 0 || isAnalyzing}
            className="p-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-white disabled:opacity-30 transition"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          
          {playback.isPlaying ? (
            <button 
              onClick={playback.pause}
              className="p-3 bg-red-500 hover:bg-red-400 rounded-full text-white shadow-lg shadow-red-500/20 transition"
            >
              <Pause className="w-6 h-6 fill-current" />
            </button>
          ) : (
            <button 
              onClick={playback.play}
              disabled={playback.steps.length === 0 || playback.isFinished || isAnalyzing}
              className="p-3 bg-green-500 hover:bg-green-400 rounded-full text-white shadow-lg shadow-green-500/20 disabled:opacity-30 disabled:shadow-none transition"
            >
              <Play className="w-6 h-6 fill-current ml-1" />
            </button>
          )}

          <button 
            onClick={playback.stepForward}
            disabled={playback.currentStepIndex >= playback.steps.length - 1 || isAnalyzing}
            className="p-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-white disabled:opacity-30 transition"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        <div>
          <label className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Speed</span>
            <span>{playback.speed}x</span>
          </label>
          <input 
            type="range" 
            min="1" 
            max="100" 
            value={playback.speed}
            onChange={(e) => playback.setSpeed(Number(e.target.value))}
            className="w-full accent-green-500"
          />
        </div>
        
        <div className="mt-4">
           <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-100 ease-linear"
                style={{ width: `${playback.progress}%` }}
              />
           </div>
           <p className="text-center text-xs text-gray-500 mt-1">
             Step {playback.currentStepIndex} of {Math.max(0, playback.steps.length - 1)}
           </p>
        </div>

      </div>

    </div>
  );
}
