import React, { useState, useEffect } from 'react';
import { Display } from './Display';
import { Button } from './Button';
import { History } from './History';
import { useCalculator } from '../hooks/useCalculator';
import { Calculator as CalculatorIcon } from 'lucide-react';

export const Calculator: React.FC = () => {
  const {
    state,
    inputNumber,
    inputOperation,
    calculate,
    clear,
    performFunction,
    memoryOperation,
  } = useCalculator();
  
  const [showHistory, setShowHistory] = useState(false);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { key } = event;
      
      if (key >= '0' && key <= '9') {
        inputNumber(key);
      } else if (key === '.') {
        inputNumber(key);
      } else if (key === '+') {
        inputOperation('+');
      } else if (key === '-') {
        inputOperation('-');
      } else if (key === '*') {
        inputOperation('×');
      } else if (key === '/') {
        event.preventDefault();
        inputOperation('÷');
      } else if (key === '%') {
        inputOperation('%');
      } else if (key === 'Enter' || key === '=') {
        calculate();
      } else if (key === 'Escape') {
        clear('all');
      } else if (key === 'Backspace') {
        clear('entry');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputNumber, inputOperation, calculate, clear]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-2">
            <CalculatorIcon className="w-8 h-8 text-orange-500 mr-2" />
            <h1 className="text-3xl font-bold text-white">Calculator</h1>
          </div>
          <p className="text-gray-400">Professional Calculator with Advanced Functions</p>
        </div>

        {/* Calculator Body */}
        <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
          <Display state={state} />
          
          {/* Memory Row */}
          <div className="grid grid-cols-5 gap-3 mb-4">
            <Button type="function" onClick={() => memoryOperation('MC')}>MC</Button>
            <Button type="function" onClick={() => memoryOperation('MR')}>MR</Button>
            <Button type="function" onClick={() => memoryOperation('M+')}>M+</Button>
            <Button type="function" onClick={() => memoryOperation('M-')}>M-</Button>
            <Button type="function" onClick={() => memoryOperation('MS')}>MS</Button>
          </div>

          {/* Function Row */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            <Button type="function" onClick={() => performFunction('√')}>√</Button>
            <Button type="function" onClick={() => performFunction('x²')}>x²</Button>
            <Button type="function" onClick={() => performFunction('1/x')}>1/x</Button>
            <Button type="clear" onClick={() => clear('all')}>C</Button>
          </div>

          {/* Scientific Functions Row */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            <Button type="function" onClick={() => performFunction('sin')}>sin</Button>
            <Button type="function" onClick={() => performFunction('cos')}>cos</Button>
            <Button type="function" onClick={() => performFunction('tan')}>tan</Button>
            <Button type="clear" onClick={() => clear('entry')}>CE</Button>
          </div>

          {/* Numbers and Operations */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            <Button onClick={() => inputNumber('7')}>7</Button>
            <Button onClick={() => inputNumber('8')}>8</Button>
            <Button onClick={() => inputNumber('9')}>9</Button>
            <Button type="operator" onClick={() => inputOperation('÷')}>÷</Button>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-4">
            <Button onClick={() => inputNumber('4')}>4</Button>
            <Button onClick={() => inputNumber('5')}>5</Button>
            <Button onClick={() => inputNumber('6')}>6</Button>
            <Button type="operator" onClick={() => inputOperation('×')}>×</Button>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-4">
            <Button onClick={() => inputNumber('1')}>1</Button>
            <Button onClick={() => inputNumber('2')}>2</Button>
            <Button onClick={() => inputNumber('3')}>3</Button>
            <Button type="operator" onClick={() => inputOperation('-')}>-</Button>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-4">
            <Button onClick={() => inputNumber('0')}>0</Button>
            <Button onClick={() => inputNumber('.')}>.</Button>
            <Button type="function" onClick={() => performFunction('+/-')}>+/-</Button>
            <Button type="operator" onClick={() => inputOperation('+')}>+</Button>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <Button type="function" onClick={() => performFunction('log')}>log</Button>
            <Button type="function" onClick={() => performFunction('ln')}>ln</Button>
            <Button type="operator" onClick={() => inputOperation('%')}>%</Button>
            <Button type="equals" onClick={calculate}>=</Button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">Press keys on your keyboard for quick input</p>
        </div>
      </div>

      <History
        state={state}
        isOpen={showHistory}
        onToggle={() => setShowHistory(!showHistory)}
      />
    </div>
  );
};