export interface CalculatorState {
  display: string;
  previous: string;
  operation: string | null;
  waitingForNumber: boolean;
  memory: number;
  history: string[];
}

export type ButtonType = 'number' | 'operator' | 'function' | 'clear' | 'equals';