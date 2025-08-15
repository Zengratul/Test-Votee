// API Response Types
export type ResultKind = 'absent' | 'present' | 'correct';

export interface GuessResult {
  slot: number;
  guess: string;
  result: ResultKind;
}

export interface ValidationError {
  detail: Array<{
    loc: string[];
    msg: string;
    type: string;
  }>;
}

// Game Types
export interface GameState {
  guesses: string[];
  results: GuessResult[][];
  isComplete: boolean;
  isWon: boolean;
  targetWord?: string;
}

export interface WordleGameOptions {
  mode: 'daily' | 'random' | 'word';
  word?: string;
  size?: number;
  seed?: number;
}

// Letter tracking for AI strategy
export interface LetterInfo {
  letter: string;
  status: 'unknown' | 'absent' | 'present' | 'correct';
  positions: Set<number>; // Known positions where this letter appears
  excludedPositions: Set<number>; // Positions where this letter is known NOT to be
}

export interface WordConstraints {
  correctLetters: Map<number, string>; // position -> letter
  presentLetters: Set<string>; // letters that are in the word but position unknown
  absentLetters: Set<string>; // letters not in the word
  knownPositions: Map<string, Set<number>>; // letter -> set of confirmed positions
  excludedPositions: Map<string, Set<number>>; // letter -> set of excluded positions
}
