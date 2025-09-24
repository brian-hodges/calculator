import React from 'react';
import { CalculatorState } from '../types/calculator';
import { History as HistoryIcon, X } from 'lucide-react';

interface HistoryProps {
  state: CalculatorState;
  isOpen: boolean;
  onToggle: () => void;
}

export const History: React.FC<HistoryProps> = ({ state, isOpen, onToggle }) => {
  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-4 right-4 p-3 bg-gray-800 hover:bg-gray-700 text-white rounded-full shadow-lg transition-all duration-200 z-10"
      >
        <HistoryIcon size={20} />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full max-h-96 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-xl font-semibold">History</h3>
          <button
            onClick={onToggle}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-64 space-y-2">
          {state.history.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No calculations yet</p>
          ) : (
            state.history.slice().reverse().map((calculation, index) => (
              <div
                key={index}
                className="bg-gray-700 p-3 rounded-lg text-white font-mono text-sm"
              >
                {calculation}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};