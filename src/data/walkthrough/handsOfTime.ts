import type { EraWalkthroughBlock } from '../../types/guide';

export const HANDS_OF_TIME_SETUP = {
  kind: 'setup',
  title: 'Solve the clock puzzle backward before pressing Confirm',
  text: 'In Hands of Time, your goal is to clear every number around the clock face once. You can pick any number to start; after that, the clock hands swing clockwise and counterclockwise by the number you just picked, and your next move must land on one of those two uncleared spots.',
  tips: [
    'Write the numbers down clockwise from the top (call them A, B, C…) and draw two arrows from each spot: count that number of spaces clockwise and counterclockwise around the full circle, including spaces you will clear later. (If both hands point to the exact same opposite spot, draw one arrow.)',
    'Work backward from the finish: pick a spot to be last, then find an unused spot whose arrow points to it and put that spot right before it in your list. Keep stepping backward one spot at a time.',
    'Cross each spot off as you place it, and never reuse a spot already in your list. If you get stuck with unused numbers left, undo your last step and try a different spot pointing in—or try a different finishing spot. A spot that nothing points to can only be the very first move.',
    'Once every number is in your list, enter them from first to last. For timed clocks, write the numbers down and pause the game while you solve it; if you miss and Retry, write the numbers down again because Retry can deal a new clock.',
    'Quick practice: a 5-spot clock reading 1, 1, 2, 2, 1 clockwise (A through E) solves backward as A ← B ← D ← E ← C. Press C → E → D → B → A—each jump moves by the number you just cleared.',
  ],
  lookup: { label: 'Hands of Time solver (opens new tab)', href: 'https://guides.gamercorner.net/ffxiii-2/hands-of-time/' },
} satisfies EraWalkthroughBlock;
