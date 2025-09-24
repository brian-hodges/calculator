import React from 'react';
import { CalculatorState } from '../types/calculator';

interface DisplayProps {
  state: CalculatorState;
}

export const Display: React.FC<DisplayProps> = ({ state }) => {
  return (
    <div className="bg-gray-900 rounded-xl p-6 mb-4 shadow-inner">
      {/* Operation Display */}
      {state.operation && state.previous && (
        <div className="text-gray-400 text-sm font-mono mb-2 text-right">
          {state.previous} {state.operation}
        </div>
      )}
      
      {/* Main Display */}
      <div className="text-white text-4xl md:text-5xl font-light text-right font-mono min-h-[60px] flex items-center justify-end overflow-hidden">
        {state.display}
      </div>
      
      {/* Memory Indicator */}
      {state.memory !== 0 && (
        <div className="text-orange-400 text-xs mt-2 flex items-center justify-end">
          <div className="w-2 h-2 bg-orange-400 rounded-full mr-2"></div>
          M: {state.memory}
        </div>
      )}
    </div>
  );
};