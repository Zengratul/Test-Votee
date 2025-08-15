import { WordleAPI } from './api';
import { WordleStrategy } from './strategy';
import { GameState, GuessResult, WordleGameOptions } from './types';

export class WordleGame {
  private api: WordleAPI;
  private strategy: WordleStrategy;
  private gameState: GameState;
  private maxGuesses: number;

  constructor(apiBaseURL?: string, maxGuesses: number = 6) {
    this.api = new WordleAPI(apiBaseURL);
    this.strategy = new WordleStrategy();
    this.maxGuesses = maxGuesses;
    this.gameState = this.initializeGameState();
  }

  /**
   * Play a complete game automatically
   */
  async autoPlay(options: WordleGameOptions): Promise<GameState> {
    console.log(`🎮 Starting autoplay - Mode: ${options.mode}`);
    if (options.word) console.log(`🎯 Target word: ${options.word}`);
    if (options.seed) console.log(`🎲 Seed: ${options.seed}`);

    this.reset(options.size || 5);

    while (
      !this.gameState.isComplete &&
      this.gameState.guesses.length < this.maxGuesses
    ) {
      const guess = this.strategy.getNextGuess();
      console.log(
        `\n🤖 Guess ${
          this.gameState.guesses.length + 1
        }: ${guess.toUpperCase()}`
      );

      try {
        const result = await this.makeGuess(guess, options);
        this.displayResult(guess, result);

        if (this.strategy.isGameWon(result)) {
          this.gameState.isWon = true;
          this.gameState.isComplete = true;
          console.log(
            `\n🎉 Game won in ${this.gameState.guesses.length} guesses!`
          );
          break;
        }

        // Small delay to be respectful to the API
        await this.sleep(500);
      } catch (error) {
        console.error(`❌ Error making guess: ${error}`);
        break;
      }
    }

    if (
      !this.gameState.isWon &&
      this.gameState.guesses.length >= this.maxGuesses
    ) {
      this.gameState.isComplete = true;
      console.log(
        `\n😞 Game over! Maximum guesses (${this.maxGuesses}) reached.`
      );
    }

    this.displayGameSummary();
    return this.gameState;
  }

  /**
   * Make a single guess
   */
  async makeGuess(
    guess: string,
    options: WordleGameOptions
  ): Promise<GuessResult[]> {
    let result: GuessResult[];

    switch (options.mode) {
      case 'daily':
        result = await this.api.guessDaily(guess, options.size);
        break;
      case 'random':
        result = await this.api.guessRandom(guess, options.size, options.seed);
        break;
      case 'word':
        if (!options.word) {
          throw new Error('Word parameter required for word mode');
        }
        result = await this.api.guessWord(options.word, guess);
        break;
      default:
        throw new Error(`Invalid game mode: ${options.mode}`);
    }

    // Update game state
    this.gameState.guesses.push(guess);
    this.gameState.results.push(result);

    // Update strategy
    this.strategy.updateConstraints(guess, result);

    return result;
  }

  /**
   * Play interactively with manual input
   */
  async playInteractive(options: WordleGameOptions): Promise<GameState> {
    console.log(`🎮 Starting interactive game - Mode: ${options.mode}`);
    this.reset(options.size || 5);

    while (
      !this.gameState.isComplete &&
      this.gameState.guesses.length < this.maxGuesses
    ) {
      // Get AI suggestion
      const suggestion = this.strategy.getNextGuess();
      console.log(`\n💡 AI suggests: ${suggestion.toUpperCase()}`);
      console.log(`📝 Enter your guess (or press Enter to use suggestion):`);

      // In a real interactive implementation, you'd get user input here
      // For now, we'll just use the AI suggestion
      const guess = suggestion;

      try {
        const result = await this.makeGuess(guess, options);
        this.displayResult(guess, result);

        if (this.strategy.isGameWon(result)) {
          this.gameState.isWon = true;
          this.gameState.isComplete = true;
          console.log(
            `\n🎉 Game won in ${this.gameState.guesses.length} guesses!`
          );
          break;
        }
      } catch (error) {
        console.error(`❌ Error making guess: ${error}`);
        break;
      }
    }

    if (
      !this.gameState.isWon &&
      this.gameState.guesses.length >= this.maxGuesses
    ) {
      this.gameState.isComplete = true;
      console.log(
        `\n😞 Game over! Maximum guesses (${this.maxGuesses}) reached.`
      );
    }

    this.displayGameSummary();
    return this.gameState;
  }

  /**
   * Set API base URL
   */
  setApiBaseURL(baseURL: string): void {
    this.api.setBaseURL(baseURL);
  }

  /**
   * Get current game state
   */
  getGameState(): GameState {
    return { ...this.gameState };
  }

  /**
   * Reset the game
   */
  private reset(wordLength: number = 5): void {
    this.gameState = this.initializeGameState();
    this.strategy = new WordleStrategy(wordLength);
  }

  /**
   * Initialize empty game state
   */
  private initializeGameState(): GameState {
    return {
      guesses: [],
      results: [],
      isComplete: false,
      isWon: false,
    };
  }

  /**
   * Display the result of a guess
   */
  private displayResult(guess: string, results: GuessResult[]): void {
    const display = results
      .map((r) => {
        const emoji =
          r.result === 'correct' ? '🟩' : r.result === 'present' ? '🟨' : '⬜';
        return emoji;
      })
      .join('');

    console.log(`📊 ${guess.toUpperCase()} ${display}`);

    // Show letter-by-letter breakdown
    const breakdown = results
      .map((r) => `${r.guess.toUpperCase()}:${r.result}`)
      .join(' ');
    console.log(`   ${breakdown}`);
  }

  /**
   * Display game summary
   */
  private displayGameSummary(): void {
    const stats = this.strategy.getStats();
    console.log('\n📈 Game Summary:');
    console.log(`Result: ${this.gameState.isWon ? 'Won' : 'Lost'}`);
    console.log(`Guesses: ${stats.guesses}/${this.maxGuesses}`);
    console.log(
      `Guess history: ${stats.guessHistory
        .map((g) => g.toUpperCase())
        .join(' → ')}`
    );

    // Display the guess grid
    console.log('\n📋 Guess Grid:');
    this.gameState.results.forEach((results, i) => {
      const word = this.gameState.guesses[i];
      const display = results
        .map((r) => {
          const emoji =
            r.result === 'correct'
              ? '🟩'
              : r.result === 'present'
              ? '🟨'
              : '⬜';
          return emoji;
        })
        .join('');
      console.log(`${i + 1}. ${word.toUpperCase()} ${display}`);
    });
  }

  /**
   * Sleep utility for rate limiting
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
