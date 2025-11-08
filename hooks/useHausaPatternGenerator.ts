
import { useMemo } from 'react';
import { generateHausaPattern } from '../services/patternService';

export const useHausaPatternGenerator = (seed: number, width: number, height: number): string => {
  return useMemo(() => generateHausaPattern(seed, width, height), [seed, width, height]);
};
