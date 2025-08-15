#!/usr/bin/env node

import { WordleGame } from './game';
import { WordleGameOptions } from './types';

class WordleBotCLI {
  private game: WordleGame;

  constructor() {
    this.game = new WordleGame();
  }

  /**
   * Main entry point
   */
  async run(): Promise<void> {
    const args = process.argv.slice(2);

    console.log('🤖 Votee Wordle AI Bot');
    console.log('========================\n');

    try {
      if (args.length === 0) {
        this.showHelp();
        return;
      }

      const command = args[0].toLowerCase();

      switch (command) {
        case 'daily':
          await this.playDaily(args.slice(1));
          break;
        case 'random':
          await this.playRandom(args.slice(1));
          break;
        case 'word':
          await this.playWord(args.slice(1));
          break;
        case 'interactive':
          await this.playInteractive(args.slice(1));
          break;
        case 'help':
        case '--help':
        case '-h':
          this.showHelp();
          break;
        default:
          console.error(`❌ Unknown command: ${command}`);
          this.showHelp();
          process.exit(1);
      }
    } catch (error) {
      console.error(`❌ Error: ${error}`);
      process.exit(1);
    }
  }

  /**
   * Play daily puzzle
   */
  private async playDaily(args: string[]): Promise<void> {
    const size = this.parseSize(args);
    const apiUrl = this.parseApiUrl(args);

    if (apiUrl) {
      this.game.setApiBaseURL(apiUrl);
    }

    const options: WordleGameOptions = {
      mode: 'daily',
      size,
    };

    console.log('🗓️  Playing daily puzzle...\n');
    await this.game.autoPlay(options);
  }

  /**
   * Play random word
   */
  private async playRandom(args: string[]): Promise<void> {
    const size = this.parseSize(args);
    const seed = this.parseSeed(args);
    const apiUrl = this.parseApiUrl(args);

    if (apiUrl) {
      this.game.setApiBaseURL(apiUrl);
    }

    const options: WordleGameOptions = {
      mode: 'random',
      size,
      seed,
    };

    console.log(`🎲 Playing random word${seed ? ` (seed: ${seed})` : ''}...\n`);
    await this.game.autoPlay(options);
  }

  /**
   * Play specific word
   */
  private async playWord(args: string[]): Promise<void> {
    if (args.length === 0) {
      console.error('❌ Word parameter is required for word mode');
      console.log('Usage: npm run play-word <word> [--api-url <url>]');
      process.exit(1);
    }

    const word = args[0].toLowerCase();
    const apiUrl = this.parseApiUrl(args.slice(1));

    if (apiUrl) {
      this.game.setApiBaseURL(apiUrl);
    }

    const options: WordleGameOptions = {
      mode: 'word',
      word,
    };

    console.log(`🎯 Playing word: ${word.toUpperCase()}...\n`);
    await this.game.autoPlay(options);
  }

  /**
   * Play interactively
   */
  private async playInteractive(args: string[]): Promise<void> {
    const command = args[0]?.toLowerCase();

    if (!command || !['daily', 'random', 'word'].includes(command)) {
      console.error(
        '❌ Interactive mode requires a game type (daily, random, or word)'
      );
      console.log(
        'Usage: npm run dev interactive <daily|random|word> [options]'
      );
      process.exit(1);
    }

    let options: WordleGameOptions;

    switch (command) {
      case 'daily':
        options = { mode: 'daily', size: this.parseSize(args.slice(1)) };
        break;
      case 'random':
        options = {
          mode: 'random',
          size: this.parseSize(args.slice(1)),
          seed: this.parseSeed(args.slice(1)),
        };
        break;
      case 'word':
        if (args.length < 2) {
          console.error('❌ Word parameter is required for word mode');
          process.exit(1);
        }
        options = { mode: 'word', word: args[1].toLowerCase() };
        break;
      default:
        throw new Error(`Invalid interactive command: ${command}`);
    }

    const apiUrl = this.parseApiUrl(args.slice(1));
    if (apiUrl) {
      this.game.setApiBaseURL(apiUrl);
    }

    console.log(`🎮 Starting interactive ${command} game...\n`);
    await this.game.playInteractive(options);
  }

  /**
   * Parse size parameter
   */
  private parseSize(args: string[]): number {
    const sizeIndex = args.findIndex((arg) => arg === '--size');
    if (sizeIndex !== -1 && args[sizeIndex + 1]) {
      const size = parseInt(args[sizeIndex + 1]);
      if (isNaN(size) || size < 3 || size > 10) {
        console.error('❌ Size must be a number between 3 and 10');
        process.exit(1);
      }
      return size;
    }
    return 5; // default
  }

  /**
   * Parse seed parameter
   */
  private parseSeed(args: string[]): number | undefined {
    const seedIndex = args.findIndex((arg) => arg === '--seed');
    if (seedIndex !== -1 && args[seedIndex + 1]) {
      const seed = parseInt(args[seedIndex + 1]);
      if (isNaN(seed)) {
        console.error('❌ Seed must be a valid number');
        process.exit(1);
      }
      return seed;
    }
    return undefined;
  }

  /**
   * Parse API URL parameter
   */
  private parseApiUrl(args: string[]): string | undefined {
    const urlIndex = args.findIndex((arg) => arg === '--api-url');
    if (urlIndex !== -1 && args[urlIndex + 1]) {
      return args[urlIndex + 1];
    }
    return undefined;
  }

  /**
   * Show help message
   */
  private showHelp(): void {
    console.log(`Usage: npm run dev <command> [options]

Commands:
  daily                    Play the daily puzzle
  random                   Play a random word
  word <word>             Play a specific word
  interactive <mode>       Play interactively with AI suggestions
  help                    Show this help message

Options:
  --size <number>         Word length (default: 5, range: 3-10)
  --seed <number>         Seed for random mode
  --api-url <url>         Custom API base URL

Examples:
  npm run dev daily                           # Play daily puzzle
  npm run dev random --seed 12345             # Play random with seed
  npm run dev word hello                      # Play with word "hello"
  npm run dev daily --size 6                 # Play 6-letter daily puzzle
  npm run dev interactive daily              # Interactive daily game
  npm run dev random --api-url https://api.example.com

Script shortcuts:
  npm run play-daily      # Same as: npm run dev daily
  npm run play-random     # Same as: npm run dev random
  npm run play-word       # Same as: npm run dev word

About:
This AI bot uses advanced strategies to automatically play Wordle games.
It analyzes letter patterns, frequencies, and constraints to make optimal guesses.
`);
  }
}

// Run the CLI if this file is executed directly
if (require.main === module) {
  const cli = new WordleBotCLI();
  cli.run().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

export { WordleBotCLI };
