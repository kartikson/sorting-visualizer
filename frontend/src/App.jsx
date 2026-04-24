import React, { useState, useEffect } from 'react';
import { useSortingPlayback } from './hooks/useSortingPlayback';
import ControlPanel from './components/ControlPanel';
import MetricsPanel from './components/MetricsPanel';
import Visualizer1D from './components/Visualizer1D';
import Visualizer2D from './components/Visualizer2D';
import { BrainCircuit } from 'lucide-react';

function App() {
  const playback = useSortingPlayback();
  const [array, setArray] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  
  const [selectedAlgo, setSelectedAlgo] = useState('AUTO');
  const [stableRequired, setStableRequired] = useState(false);

  // Initial array generation
  useEffect(() => {
    generateArray(50, 'RANDOM');
  }, []);

  const generateArray = (size, type) => {
    const newArr = [];
    if (type === 'RANDOM') {
      for (let i = 0; i < size; i++) newArr.push(Math.floor(Math.random() * 100) + 1);
    } else if (type === 'NEARLY_SORTED') {
      for (let i = 0; i < size; i++) newArr.push(i + 1);
      // Swap a few elements
      for (let i = 0; i < size / 10; i++) {
        const idx1 = Math.floor(Math.random() * size);
        const idx2 = Math.floor(Math.random() * size);
        [newArr[idx1], newArr[idx2]] = [newArr[idx2], newArr[idx1]];
      }
    } else if (type === 'MANY_DUPLICATES') {
      const choices = [10, 20, 30, 40, 50];
      for (let i = 0; i < size; i++) {
        newArr.push(choices[Math.floor(Math.random() * choices.length)]);
      }
    } else if (type === 'REVERSED') {
      for (let i = 0; i < size; i++) newArr.push(size - i);
    }
    
    setArray(newArr);
    playback.reset();
    setResult(null);
    playback.loadSteps([{ array: newArr, comparing: [], swapping: [], sorted: [] }]);
  };

  const handleSort = async () => {
    setIsAnalyzing(true);
    playback.reset();
    try {
      const response = await fetch('http://localhost:8081/api/sort/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          array,
          selectedAlgorithm: selectedAlgo === 'AUTO' ? null : selectedAlgo,
          stableRequired
        })
      });
      
      const data = await response.json();
      setResult(data);
      playback.loadSteps(data.steps);
      playback.play();
    } catch (error) {
      console.error("Error analyzing sort:", error);
      alert("Failed to connect to the backend. Ensure the Spring Boot server is running on port 8081.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-white p-6 md:p-8 font-sans selection:bg-accent selection:text-white pb-24">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex items-center gap-4 border-b border-dark-700 pb-6 mb-8">
          <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl shadow-lg shadow-primary/20">
            <BrainCircuit className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Adaptive Algorithm Decision Maker</h1>
            <p className="text-gray-400 mt-1">Intelligently selects the optimal sorting algorithm based on data characteristics.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-1 space-y-6">
            <ControlPanel 
              onGenerate={generateArray}
              onSort={handleSort}
              playback={playback}
              isAnalyzing={isAnalyzing}
              selectedAlgo={selectedAlgo}
              setSelectedAlgo={setSelectedAlgo}
              stableRequired={stableRequired}
              setStableRequired={setStableRequired}
            />
            
            <div className="hidden lg:block h-64">
              <MetricsPanel result={result} isAnalyzing={isAnalyzing} />
            </div>
          </div>

          {/* Right Column: Visualizer */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-dark-800 p-6 rounded-2xl border border-dark-700 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Live Visualization</h2>
                <div className="flex gap-4 text-xs font-medium text-gray-400">
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-primary rounded-sm"></div> Default</div>
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-400 rounded-sm"></div> Compare</div>
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-sm"></div> Swap</div>
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-sm"></div> Sorted</div>
                </div>
              </div>
              
              <Visualizer1D currentStep={playback.currentStep} />
              <Visualizer2D currentStep={playback.currentStep} />
            </div>
            
            <div className="block lg:hidden">
              <MetricsPanel result={result} isAnalyzing={isAnalyzing} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
