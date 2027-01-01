import type { EraWalkthroughBlock } from '../../types/guide';

export const HANDS_OF_TIME_SETUP = {
  kind: 'setup',
  title: 'No-guesswork backward method for Hands of Time clocks',
  text: 'Your goal is to clear every number around the clock face once. You may choose any spot to start; after each pick, both clock hands count that number of spaces clockwise and counterclockwise around the full ring (including spots you have already cleared), and your next move must land on one of those two uncleared spots. Pause the game right away on timed clocks—if you hit Retry, copy the new ring because Retry deals a fresh clock.',
  tips: [
    'Step 1 — Copy the ring and draw arrows: Write the numbers clockwise from 12 o’clock as A, B, C… (letters stop you mixing up duplicate numbers). For each spot, list the two spots it can jump to. Half-clock shortcut: on an even clock (6, 8, 10 or 12 spots), a number equal to half the ring (3 on a 6-clock, 4 on an 8-clock, 5 on a 10-clock, 6 on a 12-clock) sends BOTH hands to the exact same opposite spot—only one possible exit.',
    'Step 2 — Check “who can land here?” and lock in forced moves before guessing: (a) Start rule: if NO other spot points to X, you MUST start on X (nothing can ever reach it later). (b) Only-way-in rule: if ONLY ONE spot P points to X, glue P → X together and cross off P’s other arrow. (c) Finish rule: if both arrows from a spot point only to spots already used earlier in your start chain, that spot has no legal exit left and MUST be last.',
    'Step 3 — Cross off and work backward: Each time you lock a spot into your chain, cross it off every other spot’s “who can land here” list. Any surviving spot that drops to one way in creates another forced jump. Work backward from a finishing spot (or forward from a forced start) until every letter is placed once.',
    'Step 4 — Rare loop tie-breaker: If every spot still has two or more ways in, pick one spot with only two ways in and test one branch on paper until it either finishes cleanly or hits an already-used spot, then switch to the other branch. Once all letters are linked, unpause and enter them in order.',
  ],
  table: {
    title: 'Worked 6-spot example: clock 3, 3, 1, 1, 1, 2 (A–F clockwise)',
    caption: 'Every single step is uniquely forced: nothing points to A (#1), A’s half-clock 3 hits only D (#2), only D points to C (#3), D is already used so C must jump to B (#4), B’s half-clock 3 hits only E (#5), and only E points to F whose exits B and D are both already used (#6). Unique solution: A → D → C → B → E → F.',
    headers: ['Spot', 'Value', 'Can Jump To', 'Who Points Here', 'Forced Step'],
    rows: [
      ['A (12:00)', '3', 'D only (half-clock)', 'None', 'Must be Start (#1) → D'],
      ['B (2:00)', '3', 'E only (half-clock)', 'C, F', 'C → B (#4) → E'],
      ['C (4:00)', '1', 'B, D', 'D only', 'Forced D → C (#3)'],
      ['D (6:00)', '1', 'C, E', 'A, C, E, F', 'Forced A → D (#2)'],
      ['E (8:00)', '1', 'D, F', 'B, D', 'Forced B → E (#5) → F'],
      ['F (10:00)', '2', 'B, D (both used)', 'E only', 'Forced Finish (#6)'],
    ],
  },
  lookup: { label: 'Hands of Time solver (opens new tab)', href: 'https://guides.gamercorner.net/ffxiii-2/hands-of-time/' },
} satisfies EraWalkthroughBlock;
