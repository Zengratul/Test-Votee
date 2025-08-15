// Common 5-letter words for Wordle, sorted by frequency and strategic value
export const COMMON_WORDS = [
  // Starting words with good letter distribution
  'adieu',
  'audio',
  'arise',
  'roate',
  'salet',
  'trace',
  'crate',
  'slate',
  'crane',
  'raise',

  // High-frequency words
  'about',
  'other',
  'which',
  'their',
  'would',
  'there',
  'could',
  'still',
  'after',
  'first',
  'never',
  'these',
  'think',
  'where',
  'being',
  'every',
  'great',
  'might',
  'shall',
  'those',
  'among',
  'today',
  'world',
  'while',
  'place',
  'state',
  'right',
  'three',
  'small',
  'large',
  'found',
  'again',
  'house',
  'under',
  'water',
  'white',
  'black',
  'night',
  'light',
  'above',

  // Additional common words
  'table',
  'chair',
  'money',
  'happy',
  'heart',
  'plant',
  'sweet',
  'bread',
  'mouse',
  'voice',
  'horse',
  'fruit',
  'piano',
  'queen',
  'round',
  'smile',
  'stone',
  'tower',
  'dream',
  'train',
  'beach',
  'cloud',
  'dance',
  'flame',
  'grape',
  'knife',
  'laugh',
  'ocean',
  'peace',
  'river',
  'shock',
  'snake',
  'storm',
  'tiger',
  'wheel',
  'youth',
  'magic',
  'noise',
  'paper',
  'quick',

  // Common words with various letter patterns
  'angel',
  'badge',
  'candy',
  'dozen',
  'eagle',
  'fancy',
  'guard',
  'hedge',
  'inbox',
  'judge',
  'kayak',
  'lemon',
  'maple',
  'novel',
  'olive',
  'pizza',
  'quilt',
  'radio',
  'sword',
  'truck',
  'uncle',
  'vivid',
  'wagon',
  'yacht',
  'zebra',
  'alarm',
  'brave',
  'charm',
  'digit',
  'empty',
  'frost',
  'ghost',
  'habit',
  'image',
  'joint',
  'kneel',
  'latch',
  'march',
  'novel',
  'orbit',

  // More strategic words
  'pilot',
  'quart',
  'robot',
  'shark',
  'teach',
  'urban',
  'value',
  'worth',
  'extra',
  'yield',

  // Words with common patterns that might be missed
  'birth',
  'bring',
  'build',
  'crime',
  'drive',
  'field',
  'fight',
  'grace',
  'grand',
  'grief',
  'prime',
  'pride',
  'print',
  'quick',
  'quite',
  'radio',
  'ranch',
  'ridge',
  'right',
  'royal',
  'scale',
  'score',
  'shade',
  'shake',
  'shape',
  'share',
  'sharp',
  'shift',
  'shine',
  'shirt',
  'shore',
  'short',
  'shown',
  'sight',
  'skill',
  'small',
  'smart',
  'solid',
  'solve',
  'sound',
  'south',
  'space',
  'spare',
  'speak',
  'speed',
  'spend',
  'split',
  'sport',
  'staff',
  'stage',
  'stand',
  'start',
  'state',
  'stick',
  'still',
  'stock',
  'store',
  'story',
  'strip',
  'study',
  'style',
  'sugar',
  'sweet',
  'swing',
  'thick',
  'thing',
  'think',
  'third',
  'threw',
  'throw',
  'tight',
  'total',
  'touch',
  'tough',
  'track',
  'trade',
  'train',
  'treat',
  'trial',
  'tried',
  'truck',
  'truly',
  'trust',
  'truth',
  'twice',
  'twist',
  'under',
  'unity',
  'upper',
  'usage',
  'usual',
  'visit',
  'vital',
  'waste',
  'watch',
  'weird',
  'whole',
  'whose',
  'women',
  'world',
  'worry',
  'worse',
  'worst',
  'write',
  'wrong',
  'wrote',
  'young',

  // Additional words for better coverage
  'blade',
  'slide',
  'solid',
  'glide',
  'child',
  'mild',
  'wild',
  'build',
  'guild',
  'briar',
  'friar',
  'grind',
  'driad',
  'priam',
];

// Letters sorted by frequency in English
export const LETTER_FREQUENCY = [
  'e',
  'a',
  'r',
  'i',
  'o',
  't',
  'n',
  's',
  'l',
  'c',
  'u',
  'd',
  'p',
  'm',
  'h',
  'g',
  'b',
  'f',
  'y',
  'w',
  'k',
  'v',
  'x',
  'z',
  'j',
  'q',
];

// Optimal starting words that cover many common letters
export const STARTING_WORDS = [
  'adieu', // covers a, d, i, e, u
  'audio', // covers a, u, d, i, o
  'arise', // covers a, r, i, s, e
  'roate', // covers r, o, a, t, e
  'salet', // covers s, a, l, e, t
  'trace', // covers t, r, a, c, e
  'crate', // covers c, r, a, t, e
  'slate', // covers s, l, a, t, e
];

// Get words that could match the current constraints
export function getMatchingWords(
  constraints: {
    correctLetters: Map<number, string>;
    presentLetters: Set<string>;
    absentLetters: Set<string>;
    excludedPositions: Map<string, Set<number>>;
  },
  wordLength: number = 5
): string[] {
  const candidates = COMMON_WORDS.filter((word) => {
    if (word.length !== wordLength) return false;

    // Check correct letters
    for (const [pos, letter] of constraints.correctLetters) {
      if (word[pos] !== letter) return false;
    }

    // Check present letters (must be in word but not in excluded positions)
    for (const letter of constraints.presentLetters) {
      // Skip if this letter is already correctly placed - no need to check again
      const correctPositions = Array.from(constraints.correctLetters.entries())
        .filter(([pos, correctLetter]) => correctLetter === letter)
        .map(([pos]) => pos);

      if (correctPositions.length > 0) {
        // Letter is correctly placed, check if word needs additional instances
        const letterCount = (word.match(new RegExp(letter, 'g')) || []).length;
        const correctCount = correctPositions.length;

        // If we have the same number of this letter as correct positions,
        // then this "present" constraint is satisfied by the correct positions
        if (letterCount === correctCount) {
          continue;
        }
      }

      if (!word.includes(letter)) return false;

      const excludedPos = constraints.excludedPositions.get(letter);
      if (excludedPos) {
        for (const pos of excludedPos) {
          if (word[pos] === letter) return false;
        }
      }
    }

    // Check absent letters
    for (const letter of constraints.absentLetters) {
      if (word.includes(letter)) return false;
    }

    return true;
  });

  // Add some debugging for when no words are found
  if (candidates.length === 0) {
    console.log('🔍 Debug: No matching words found');
    console.log('Constraints:', {
      correct: Object.fromEntries(constraints.correctLetters),
      present: Array.from(constraints.presentLetters),
      absent: Array.from(constraints.absentLetters),
      excluded: Object.fromEntries(
        Array.from(constraints.excludedPositions.entries()).map(
          ([letter, positions]) => [letter, Array.from(positions)]
        )
      ),
    });

    // Show some potential matches by relaxing constraints
    const relaxedCandidates = COMMON_WORDS.filter((word) => {
      if (word.length !== wordLength) return false;

      // Only check correct letters
      for (const [pos, letter] of constraints.correctLetters) {
        if (word[pos] !== letter) return false;
      }

      return true;
    }).slice(0, 10);

    console.log('🎯 Words matching correct positions only:', relaxedCandidates);
  }

  return candidates;
}

// Score a word based on letter frequency and information gain
export function scoreWord(word: string, constraints: any): number {
  let score = 0;
  const usedLetters = new Set<string>();

  for (let i = 0; i < word.length; i++) {
    const letter = word[i];

    // Prefer letters we haven't used yet
    if (!usedLetters.has(letter)) {
      const frequencyIndex = LETTER_FREQUENCY.indexOf(letter);
      score += frequencyIndex === -1 ? 0 : 26 - frequencyIndex;
      usedLetters.add(letter);
    }

    // Bonus for unique letters
    if (new Set(word).size === word.length) {
      score += 5;
    }
  }

  return score;
}
