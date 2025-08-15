#!/usr/bin/env ts-node

/**
 * Demo script showing how to use the Wordle AI Bot
 * This script demonstrates the bot's capabilities without requiring a real API
 */

import { WordleGame } from './src/game';
import { WordleStrategy } from './src/strategy';

async function demo() {
  console.log('🤖 Votee Wordle AI Bot - Demo Mode');
  console.log('====================================\n');

  // Demo 1: Show strategy in action
  console.log('📚 Demo 1: AI Strategy Analysis');
  console.log('-------------------------------');

  const strategy = new WordleStrategy(5);

  // Simulate a game progression
  console.log('Starting word suggestion:', strategy.getNextGuess());

  // Simulate first guess result: "ADIEU" -> A:absent, D:present, I:absent, E:correct, U:absent
  const mockResult1 = [
    { slot: 0, guess: 'a', result: 'absent' as const },
    { slot: 1, guess: 'd', result: 'present' as const },
    { slot: 2, guess: 'i', result: 'absent' as const },
    { slot: 3, guess: 'e', result: 'correct' as const },
    { slot: 4, guess: 'u', result: 'absent' as const },
  ];

  strategy.updateConstraints('adieu', mockResult1);
  console.log('After first guess, next suggestion:', strategy.getNextGuess());

  // Demo 2: Show word list capabilities
  console.log('\n📝 Demo 2: Word List Analysis');
  console.log('----------------------------');

  const { STARTING_WORDS, COMMON_WORDS, LETTER_FREQUENCY } = await import(
    './src/wordlist'
  );

  console.log('Starting words:', STARTING_WORDS.slice(0, 5).join(', '));
  console.log(
    'Most frequent letters:',
    LETTER_FREQUENCY.slice(0, 10).join(', ')
  );
  console.log('Total common words available:', COMMON_WORDS.length);

  // Demo 3: Game state simulation
  console.log('\n🎮 Demo 3: Game Simulation');
  console.log('-------------------------');

  // Note: This would normally connect to the real API
  // For demo purposes, we show the structure
  console.log('Game modes available:');
  console.log('- daily: Play the daily puzzle');
  console.log('- random: Play a random word (with optional seed)');
  console.log('- word: Play against a specific word');

  console.log('\nAPI endpoints that would be called:');
  console.log('- GET /daily?guess=<word>&size=5');
  console.log('- GET /random?guess=<word>&size=5&seed=<number>');
  console.log('- GET /<word>?guess=<word>');

  // Demo 4: Show CLI usage examples
  console.log('\n💻 Demo 4: CLI Usage Examples');
  console.log('-----------------------------');
  console.log('To use the bot with a real API, run:');
  console.log('');
  console.log('npm install                           # Install dependencies');
  console.log('npm run build                         # Build the project');
  console.log('npm run dev daily                     # Play daily puzzle');
  console.log('npm run dev random --seed 12345       # Play random with seed');
  console.log('npm run dev word hello                # Play word "hello"');
  console.log('npm run dev daily --api-url <url>     # Use custom API URL');

  console.log('\n✅ Demo completed! The bot is ready to play Wordle.');
  console.log('   Just provide a valid API URL and start playing!');
}

// Run demo
if (require.main === module) {
  demo().catch(console.error);
}

export { demo };
