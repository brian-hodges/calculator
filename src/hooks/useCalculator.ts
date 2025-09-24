import { useState, useCallback } from 'react';
import { CalculatorState } from '../types/calculator';

const initialState: CalculatorState = {
  display: '0',
  previous: '',
  operation: null,
  waitingForNumber: false,
  memory: 0,
  history: [],
};

export const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>(initialState);

  const addToHistory = useCallback((calculation: string) => {
    setState(prev => ({
      ...prev,
      history: [...prev.history.slice(-9), calculation].slice(0, 10)
    }));
  }, []);

  const inputNumber = useCallback((num: string) => {
    setState(prev => {
      if (prev.waitingForNumber || prev.display === '0') {
        return {
          ...prev,
          display: num,
          waitingForNumber: false,
        };
      }
      
      if (prev.display.includes('.') && num === '.') return prev;
      
      return {
        ...prev,
        display: prev.display + num,
      };
    });
  }, []);

  const inputOperation = useCallback((nextOperation: string) => {
    setState(prev => {
      if (prev.previous === '' || prev.waitingForNumber) {
        return {
          ...prev,
          operation: nextOperation,
          previous: prev.display,
          waitingForNumber: true,
        };
      }

      const prevNum = parseFloat(prev.previous);
      const currentNum = parseFloat(prev.display);
      let result = prevNum;

      switch (prev.operation) {
        case '+':
          result = prevNum + currentNum;
          break;
        case '-':
          result = prevNum - currentNum;
          break;
        case '×':
          result = prevNum * currentNum;
          break;
        case '÷':
          result = currentNum !== 0 ? prevNum / currentNum : prevNum;
          break;
        case '%':
          result = prevNum % currentNum;
          break;
        default:
          result = currentNum;
      }

      const calculation = `${prev.previous} ${prev.operation} ${prev.display} = ${result}`;
      addToHistory(calculation);

      return {
        ...prev,
        display: String(result),
        previous: String(result),
        operation: nextOperation,
        waitingForNumber: true,
      };
    });
  }, [addToHistory]);

  const calculate = useCallback(() => {
    setState(prev => {
      if (prev.operation && prev.previous && !prev.waitingForNumber) {
        const prevNum = parseFloat(prev.previous);
        const currentNum = parseFloat(prev.display);
        let result = 0;

        switch (prev.operation) {
          case '+':
            result = prevNum + currentNum;
            break;
          case '-':
            result = prevNum - currentNum;
            break;
          case '×':
            result = prevNum * currentNum;
            break;
          case '÷':
            result = currentNum !== 0 ? prevNum / currentNum : prevNum;
            break;
          case '%':
            result = prevNum % currentNum;
            break;
          default:
            return prev;
        }

        const calculation = `${prev.previous} ${prev.operation} ${prev.display} = ${result}`;
        addToHistory(calculation);

        return {
          ...prev,
          display: String(result),
          previous: '',
          operation: null,
          waitingForNumber: true,
        };
      }
      return prev;
    });
  }, [addToHistory]);

  const clear = useCallback((type: 'all' | 'entry') => {
    setState(prev => {
      if (type === 'all') {
        return { ...initialState, memory: prev.memory, history: prev.history };
      }
      return { ...prev, display: '0' };
    });
  }, []);

  const performFunction = useCallback((fn: string) => {
    setState(prev => {
      const current = parseFloat(prev.display);
      let result = current;

      switch (fn) {
        case '√':
          result = Math.sqrt(current);
          break;
        case 'x²':
          result = current * current;
          break;
        case '1/x':
          result = current !== 0 ? 1 / current : 0;
          break;
        case '+/-':
          result = -current;
          break;
        case 'sin':
          result = Math.sin(current * Math.PI / 180);
          break;
        case 'cos':
          result = Math.cos(current * Math.PI / 180);
          break;
        case 'tan':
          result = Math.tan(current * Math.PI / 180);
          break;
        case 'log':
          result = Math.log10(current);
          break;
        case 'ln':
          result = Math.log(current);
          break;
        default:
          return prev;
      }

      const calculation = `${fn}(${current}) = ${result}`;
      addToHistory(calculation);

      return {
        ...prev,
        display: String(result),
        waitingForNumber: true,
      };
    });
  }, [addToHistory]);

  const memoryOperation = useCallback((operation: 'MC' | 'MR' | 'M+' | 'M-' | 'MS') => {
    setState(prev => {
      const current = parseFloat(prev.display);
      
      switch (operation) {
        case 'MC':
          return { ...prev, memory: 0 };
        case 'MR':
          return { ...prev, display: String(prev.memory), waitingForNumber: true };
        case 'M+':
          return { ...prev, memory: prev.memory + current };
        case 'M-':
          return { ...prev, memory: prev.memory - current };
        case 'MS':
          return { ...prev, memory: current };
        default:
          return prev;
      }
    });
  }, []);

  return {
    state,
    inputNumber,
    inputOperation,
    calculate,
    clear,
    performFunction,
    memoryOperation,
  };
};