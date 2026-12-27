const SPOILER_REPLACEMENTS: readonly [RegExp, string][] = [
  [/\b(?:Transcript:\s*)?A Giant Mistake\b/gi, 'Paradox Ending #1'],
  [/\b(?:Transcript:\s*)?Vanille['’]s Truth\b/gi, 'Paradox Ending #2'],
  [/\b(?:Transcript:\s*)?Mog['’]s Marvelous Flan Plan\b/gi, 'Paradox Ending #3'],
  [/\b(?:Transcript:\s*)?Test Subjects\b/gi, 'Paradox Ending #4'],
  [/\b(?:Transcript:\s*)?The Future Is Hope\b/gi, 'Paradox Ending #5'],
  [/\b(?:Transcript:\s*)?Beneath a Timeless Sky\b/gi, 'Paradox Ending #6'],
  [/\b(?:Transcript:\s*)?Heir to Chaos\b/gi, 'Paradox Ending #8'],
  [/\bCaius Ballad\b/gi, 'the Temporal Antagonist'],
  [/\bCaius\b/gi, 'the Temporal Antagonist'],
  [/\bPaddra Nsu-Yeuls?\b/gi, 'the Seeress'],
  [/\bYeuls?\b/gi, 'the Seeress'],
  [/\bChaos Bahamut\b/gi, 'Armored Dragon Boss'],
  [/\bJet Bahamut\b/gi, 'Final Trio Boss A'],
  [/\bAmber Bahamut\b/gi, 'Final Trio Boss B'],
  [/\bGarnet Bahamut\b/gi, 'Final Trio Boss C'],
  [/\bProto fal['’]Cie(?:\s+Adam)?\b/gi, 'Episode 4 Tower Boss'],
  [/\bOracle of Etro\b/gi, 'Oracle of the Goddess'],
  [/\bKnight of Etro\b/gi, 'Valiant Knight'],
  [/\bEtro['’]s Sorrow\b/gi, "Goddess's Sorrow"],
  [/\bEtro\b/gi, 'the Goddess'],
  [/\bValhalla\b/gi, 'the End-of-Time Realm'],
  [/\b(?:The )?Goddess is Dead\b/gi, 'Secret Post-Credits Ending'],
  [/\b(?:A )?Dying World\b/gi, 'Late-Game Ruined Era'],
  [/\bTranscript: Fate and Freedom\b/gi, 'Paradox Ending Transcript #7'],
  [/\bFate and Freedom\b/gi, 'Paradox Ending #7'],
  [/\bHollow Seclusion\b/gi, 'the dream village'],
  [/\bTwilight Odin\b/gi, 'the Vile Peaks Eidolon'],
];

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  let out = text;
  for (const [pattern, replacement] of SPOILER_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function scrollElementIntoView(el: HTMLElement | null): void {
  if (!el) return;
  const reduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  el.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  });
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}
