import type { EraWalkthroughBlock } from '../../types/guide';

export const HANDS_OF_TIME_SETUP = {
  kind: 'setup',
  title: 'Solve the clock backward before pressing Confirm',
  text: 'The entire solution uses each numbered position once. The starting switch is free; every later switch must be an uncleared position under one of the hands.',
  tips: [
    'Label the switches A, B, C… clockwise from the top and copy their values. For each switch marked n, draw its two outgoing arrows: n positions clockwise and n counterclockwise, wrapping around the full ring. Count even the spaces you will clear. If both hands land opposite a switch on an even board, record that as one arrow.',
    'Work backward from a candidate last switch. A switch with no outgoing arrow to another usable switch must be last; otherwise try candidates in clockwise order. For the current head of the path, look for unused switches whose own arrows point into it. If there is only one, prepend it. With two or more, try them in clockwise order.',
    'Cross each chosen switch off your unused list. Reject an arrow from a switch already in the path, even if it would neatly close a loop. If the head has no unused predecessor while numbers remain, undo your last choice and try the next predecessor; if none works, try the next candidate last switch. A switch with no incoming arrow can only be first, so do not stop on it while switches remain.',
    'Once every switch is in the path, play it from first to last. The last switch does not need to point anywhere. For timed stages, copy the board and pause before working it out; re-copy the numbers after a failed timed attempt, since Retry can generate a new board.',
    'Practice on a five-switch board with values 1, 1, 2, 2, 1 clockwise. Start your paper path at last switch A, then prepend B, D, E and C. Play C → E → D → B → A; every jump uses the value of the switch you are leaving.',
  ],
  lookup: { label: 'Hands of Time solver (opens new tab)', href: 'https://guides.gamercorner.net/ffxiii-2/hands-of-time/' },
} satisfies EraWalkthroughBlock;
