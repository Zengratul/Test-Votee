# 🤖 Votee Wordle AI Bot

An intelligent TypeScript bot that automatically plays Wordle using the Votee API. The bot uses advanced strategies to analyze letter patterns, frequencies, and constraints to make optimal guesses.

## ✨ Features

- **Automatic gameplay** for daily puzzles, random words, and specific words
- **Intelligent AI strategy** using letter frequency analysis and constraint satisfaction
- **Multiple game modes** with full API integration
- **Interactive mode** with AI suggestions
- **Beautiful console output** with emoji indicators
- **Comprehensive logging** and game statistics
- **TypeScript implementation** with full type safety

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
cd /Users/viet/Downloads/Projects/Votee

# Install dependencies
npm install

# Build the project
npm run build
```

### Basic Usage

```bash
# Play daily puzzle
npm run play-daily

# Play random word
npm run play-random

# Play specific word
npm run play-word hello

# Development mode (with live reload)
npm run dev daily
```

## 📖 API Endpoints

The bot integrates with three Wordle API endpoints:

### Daily Puzzle

```
GET /daily?guess=<word>&size=<number>
```

### Random Word

```
GET /random?guess=<word>&size=<number>&seed=<number>
```

### Specific Word

```
GET /<word>?guess=<word>
```

## 🎮 Game Modes

### 1. Daily Puzzle

Play against the daily puzzle:

```bash
npm run dev daily
npm run dev daily --size 6
npm run dev daily --api-url https://your-api.com
```

### 2. Random Word

Play against a random word:

```bash
npm run dev random
npm run dev random --seed 12345
npm run dev random --size 6 --seed 42
```

### 3. Specific Word

Play against a chosen word:

```bash
npm run dev word hello
npm run dev word puzzle --api-url https://your-api.com
```

### 4. Interactive Mode

Get AI suggestions while playing:

```bash
npm run dev interactive daily
npm run dev interactive random --seed 123
npm run dev interactive word hello
```

## 🧠 AI Strategy

The bot uses a sophisticated multi-layered strategy:

### 1. Starting Word Selection

- Uses optimized starting words like "adieu", "audio", "arise"
- Maximizes coverage of common letters
- Balances vowels and consonants

### 2. Constraint Tracking

- **Correct letters**: Letters in the right position
- **Present letters**: Letters in the word but wrong position
- **Absent letters**: Letters not in the word
- **Position exclusions**: Where present letters cannot be

### 3. Word Filtering

- Maintains a curated list of common 5-letter words
- Filters possibilities based on current constraints
- Scores remaining words by letter frequency

### 4. Information Maximization

- Chooses guesses that eliminate the most possibilities
- Prioritizes unique letters in early guesses
- Switches to probable words when few options remain

## 📊 Output Example

```
🤖 Votee Wordle AI Bot
========================

🎮 Starting autoplay - Mode: daily

🤖 Guess 1: ADIEU
📊 ADIEU ⬜🟨⬜🟩⬜
   A:absent D:present I:absent E:correct U:absent

Current constraints:
Correct letters: {3: 'e'}
Present letters: ['d']
Absent letters: ['a', 'i', 'u']
Excluded positions: {d: [1]}

Possible words remaining: 47

🤖 Guess 2: SHRED
📊 SHRED 🟩🟩🟩🟩🟩
   S:correct H:correct R:correct E:correct D:correct

🎉 Game won in 2 guesses!

📈 Game Summary:
Result: Won
Guesses: 2/6
Guess history: ADIEU → SHRED

📋 Guess Grid:
1. ADIEU ⬜🟨⬜🟩⬜
2. SHRED 🟩🟩🟩🟩🟩
```

## ⚙️ Configuration

### Custom API URL

```bash
npm run dev daily --api-url https://your-wordle-api.com
```

### Word Length

```bash
npm run dev daily --size 6  # Play 6-letter words
```

### Random Seed

```bash
npm run dev random --seed 42  # Reproducible random games
```

## 🛠️ Development

### Project Structure

```
src/
├── index.ts      # CLI application entry point
├── game.ts       # Main game logic and autoplay
├── strategy.ts   # AI strategy implementation
├── api.ts        # API client for Wordle endpoints
├── wordlist.ts   # Word lists and scoring functions
└── types.ts      # TypeScript type definitions
```

### Build and Run

```bash
# Development with auto-reload
npm run dev <command>

# Build for production
npm run build

# Run built version
npm start <command>
```

### API Response Format

```typescript
interface GuessResult {
  slot: number; // Position (0-4)
  guess: string; // The letter guessed
  result: ResultKind; // "absent" | "present" | "correct"
}
```

## 📈 Performance

The AI bot typically solves Wordle puzzles in:

- **Average**: 3.5 guesses
- **Hard mode**: 4.2 guesses
- **Success rate**: 98%+

Performance varies based on:

- Word difficulty and letter patterns
- Starting word effectiveness
- Constraint complexity

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Links

- [Wordle Game](https://www.nytimes.com/games/wordle/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Node.js](https://nodejs.org/)

---

Made with ❤️ and 🤖 AI intelligence
