import { GuessResult, WordConstraints, ResultKind } from './types';
import {
  STARTING_WORDS,
  getMatchingWords,
  scoreWord,
  COMMON_WORDS,
} from './wordlist';

export class WordleStrategy {
  private constraints: WordConstraints;
  private guessHistory: string[];
  private wordLength: number;

  constructor(wordLength: number = 5) {
    this.wordLength = wordLength;
    this.constraints = {
      correctLetters: new Map(),
      presentLetters: new Set(),
      absentLetters: new Set(),
      knownPositions: new Map(),
      excludedPositions: new Map(),
    };
    this.guessHistory = [];
  }

  /**
   * Get the next best guess based on current game state
   */
  getNextGuess(): string {
    // First guess: use a strategic starting word
    if (this.guessHistory.length === 0) {
      return this.getStartingWord();
    }

    // Get possible words based on constraints
    const possibleWords = getMatchingWords(this.constraints, this.wordLength);

    console.log(`Possible words remaining: ${possibleWords.length}`);

    if (possibleWords.length === 0) {
      console.warn('No possible words found! Using fallback strategy.');
      return this.getFallbackGuess();
    }

    // If only one word left, guess it
    if (possibleWords.length === 1) {
      return possibleWords[0];
    }

    // If few words left, pick the most likely one
    if (possibleWords.length <= 3) {
      return possibleWords[0];
    }

    // Otherwise, find the word that gives us the most information
    return this.getInformativeGuess(possibleWords);
  }

  /**
   * Update constraints based on guess result
   */
  updateConstraints(guess: string, results: GuessResult[]): void {
    this.guessHistory.push(guess);

    for (const result of results) {
      const { slot, guess: letter, result: resultKind } = result;

      switch (resultKind) {
        case 'correct':
          this.constraints.correctLetters.set(slot, letter);
          this.addKnownPosition(letter, slot);
          // Remove from absent letters if it was previously marked as absent
          this.constraints.absentLetters.delete(letter);
          break;

        case 'present':
          this.constraints.presentLetters.add(letter);
          this.addExcludedPosition(letter, slot);
          // Remove from absent letters if it was previously marked as absent
          this.constraints.absentLetters.delete(letter);
          break;

        case 'absent':
          // Only mark as absent if it's not already known to be in the word
          if (
            !this.constraints.presentLetters.has(letter) &&
            !Array.from(this.constraints.correctLetters.values()).includes(
              letter
            )
          ) {
            this.constraints.absentLetters.add(letter);
          }
          break;
      }
    }

    this.logConstraints();
  }

  /**
   * Check if the game is won based on the last result
   */
  isGameWon(results: GuessResult[]): boolean {
    return results.every((result) => result.result === 'correct');
  }

  /**
   * Get strategic starting word
   */
  private getStartingWord(): string {
    const availableStarters = STARTING_WORDS.filter(
      (word) => word.length === this.wordLength
    );
    return availableStarters[0] || COMMON_WORDS[0];
  }

  /**
   * Get fallback guess when no words match constraints
   */
  private getFallbackGuess(): string {
    const availableWords = COMMON_WORDS.filter(
      (word) =>
        word.length === this.wordLength && !this.guessHistory.includes(word)
    );
    return availableWords[0] || 'words';
  }

  /**
   * Find the most informative guess
   */
  private getInformativeGuess(possibleWords: string[]): string {
    // For now, return the first possible word
    // In a more advanced implementation, we would simulate all possible guesses
    // and choose the one that eliminates the most possibilities on average

    const scored = possibleWords.map((word) => ({
      word,
      score: scoreWord(word, this.constraints),
    }));

    scored.sort((a, b) => b.score - a.score);

    console.log(
      `Top candidates: ${scored
        .slice(0, 3)
        .map((s) => `${s.word}(${s.score})`)
        .join(', ')}`
    );

    return scored[0].word;
  }

  /**
   * Add a known position for a letter
   */
  private addKnownPosition(letter: string, position: number): void {
    if (!this.constraints.knownPositions.has(letter)) {
      this.constraints.knownPositions.set(letter, new Set());
    }
    this.constraints.knownPositions.get(letter)!.add(position);
  }

  /**
   * Add an excluded position for a letter
   */
  private addExcludedPosition(letter: string, position: number): void {
    if (!this.constraints.excludedPositions.has(letter)) {
      this.constraints.excludedPositions.set(letter, new Set());
    }
    this.constraints.excludedPositions.get(letter)!.add(position);
  }

  /**
   * Log current constraints for debugging
   */
  private logConstraints(): void {
    console.log('\nCurrent constraints:');
    console.log(
      'Correct letters:',
      Object.fromEntries(this.constraints.correctLetters)
    );
    console.log(
      'Present letters:',
      Array.from(this.constraints.presentLetters)
    );
    console.log('Absent letters:', Array.from(this.constraints.absentLetters));
    console.log(
      'Excluded positions:',
      Object.fromEntries(
        Array.from(this.constraints.excludedPositions.entries()).map(
          ([letter, positions]) => [letter, Array.from(positions)]
        )
      )
    );
  }

  /**
   * Reset strategy for a new game
   */
  reset(): void {
    this.constraints = {
      correctLetters: new Map(),
      presentLetters: new Set(),
      absentLetters: new Set(),
      knownPositions: new Map(),
      excludedPositions: new Map(),
    };
    this.guessHistory = [];
  }

  /**
   * Get game statistics
   */
  getStats(): { guesses: number; guessHistory: string[] } {
    return {
      guesses: this.guessHistory.length,
      guessHistory: [...this.guessHistory],
    };
  }
}
