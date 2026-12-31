import type { AchievementEntry } from '../types/guide';

type RawAch = [
  string,
  string,
  'Platinum' | 'Gold' | 'Silver' | 'Bronze',
  number | undefined,
  AchievementEntry['category'],
  string,
  string | undefined,
  string,
  boolean?, // ps3Only
];

const RAW_ACHIEVEMENTS: RawAch[] = [
  ['ach-master-of-time', 'Master of Time', 'Platinum', undefined, 'Fragments & Paradox', 'Obtain every other trophy (PS3 Platinum only).', undefined, 'Unlocks automatically after earning all 31 shared trophies on PS3. Not present on Steam or Xbox.', true],
  ['ach-early-riser', 'Early Riser', 'Bronze', 15, 'Story', 'Defeat the opening enemy groups in New Bodhum.', undefined, 'Check when control returns after the scripted Town Square fights, not at the end of the prologue.'],
  ['ach-time-traveler', 'Time Traveler', 'Bronze', 15, 'Story', 'Finish the opening fight and its cinematic sequence in Episode 2.', 'Defeat Paradox Alpha in Bresha Ruins 005 AF and finish its post-fight cinematic.', 'Check when control returns after the fight and its last prompt. Entering the era is not enough.'],
  ['ach-future-espier', 'Future Espier', 'Bronze', 15, 'Story', 'Begin Episode 3, Part 1.', 'Enter Yaschas Massif 010 AF for the first time.', 'Unlocks on entering the destination, not merely on opening its gate.'],
  ['ach-past-gazer', 'Past Gazer', 'Bronze', 15, 'Story', 'Begin Episode 3, Part 2.', 'Enter Sunleth Waterscape 300 AF for the first time.', 'Unlocks on entering the destination, not merely on opening its gate.'],
  ['ach-threat-facer', 'Threat Facer', 'Bronze', 15, 'Story', 'Begin Episode 4.', 'Enter Academia 400 AF for the first time.', 'Check on arrival, before following the first story objective.'],
  ['ach-sooth-seeker', 'Sooth Seeker', 'Bronze', 15, 'Story', 'Begin Episode 5.', 'Enter the Episode 5 visit to the Void Beyond.', 'Unlocks on arrival in the Episode 5 area, not when you hand in the fifth core.'],
  ['ach-promise-keeper', 'Promise Keeper', 'Bronze', 15, 'Story', 'Begin Episode 6 (Final Episode).', 'Enter Academia 500 AF for the first time.', 'Unlocks on entering the destination, not when its gate opens.'],
  ['ach-trigger-finger', 'Trigger Finger', 'Silver', 30, 'Story', 'Earn all five distinct Cinematic Bonuses by completing their Cinematic Actions.', 'Earn Silver Gear (Paradox Alpha), Fragment Crystal (Atlas), Crystal Heart (first Royal Ripeness battle), Crystal Petal (Zenobia) and Crystal Apple (ordinary second Proto fal’Cie Adam battle).', 'Repeat rewards, five-star battle ratings and the prologue and finale prompts do not count. Use the matching Gate Seal to replay a missed ordinary encounter.'],
  ['ach-anomalous', 'Anomalous', 'Silver', 30, 'Fragments & Paradox', 'Witness all eight Paradox Endings and the extra scene unlocked by completing the Fragment collection.', 'Watch all eight Paradox Endings, then win the final Academia 500 AF battles with all 160 Fragments and Paradox Scope ON. View the extra scene after the credits; it does not award a ninth transcript.', 'Enter the final area on the cleared save without closing its gate. Set the skill before the last crossing; a five-star win is not required.'],
  ['ach-epic-finisher', 'Epic Finisher', 'Gold', 90, 'Story', 'Complete the main storyline and reach the return after the credits.', 'Win the final battles in Academia 500 AF and return to the Historia Crux after the credits.', 'Keep the cleared save. The fragment earned at story clear lets you then claim its separate skill from the Mystic in Serendipity.'],
  ['ach-saddle-sore', 'Saddle Sore', 'Bronze', 12, 'Serendipity & Exploration', 'Travel more than 10,000 steps in total while riding chocobos.', undefined, 'Steps accumulate over multiple rides. Check for the trophy after dismounting.'],
  ['ach-serendipitous', 'Serendipitous', 'Bronze', 12, 'Serendipity & Exploration', 'Earn a net profit of 10,000 Casino Coins from slots and/or Chocobo Racing in Serendipity.', undefined, 'Bought, exchanged and DLC coins do not count; gaming losses subtract. Back out of the minigame to trigger the check. This is not the same as the gross slot payout for Lucky Coin.'],
  ['ach-choco-boco-holic', 'Choco-boco-holic', 'Bronze', 14, 'Serendipity & Exploration', 'Spend 100,000 gil cumulatively at Chocolina.', undefined, 'Naturally earned while buying monster upgrade materials and accessories.'],
  ['ach-clock-stopper', 'Clock Stopper', 'Bronze', 15, 'Combat & Monsters', 'Get 100 “Great!” Mog Clock ratings in a row.', undefined, 'Try New Bodhum 003 AF or Bresha Ruins 005 AF. Strike while the clock is green. If you can’t reach an enemy in time, run outside the circle without starting the fight.'],
  ['ach-fragmented', 'Fragmented', 'Silver', 30, 'Fragments & Paradox', 'Complete any one entire Fragment category.', undefined, 'For example, earn all nine Quiz Mastery fragments or all seven Graviton Cores. The five cores used in the story do not complete that category.'],
  ['ach-defragmented', 'Defragmented', 'Gold', 90, 'Fragments & Paradox', 'Collect all 160 Fragments across all 13 categories.', undefined, 'Unlocks when the 160th fragment is awarded, without an ending replay. With the full collection, visit the Mystic to claim Clock Master.'],
  ['ach-scarlet-medal', 'Scarlet Medal', 'Bronze', 14, 'Combat & Monsters', 'Earn a 5-star rating on the Episode 2 giant boss battle, not the opening encounter.', 'Earn a 5-star result against Atlas in Bresha Ruins 005 AF. Weakened and full-power Atlas both count.', 'Use Scars to replay and the Control Device for the easier fight. Check the battle result; the Cinematic Bonus is separate.'],
  ['ach-cerulean-medal', 'Cerulean Medal', 'Bronze', 14, 'Combat & Monsters', 'Earn a 5-star rating in the second round of the Episode 4 tower boss.', 'Earn a 5-star result in the ordinary second Proto fal’Cie Adam battle in Augusta Tower 200 AF.', 'Close the gate with Facts and keep Paradox Scope OFF for a normal replay. The optional third round is not the medal fight.'],
  ['ach-obsidian-medal', 'Obsidian Medal', 'Bronze', 14, 'Combat & Monsters', 'Earn a 5-star rating on the paired mid-area boss fight in the final episode.', 'Earn a 5-star result against Pacos Amethyst and Pacos Luvulite in Academia 500 AF.', 'Lower both enemies’ HP before finishing them in quick succession to prevent revival. Easy counts. Close the gate with Final Battle to replay this encounter.'],
  ['ach-staggering', 'Staggering', 'Bronze', 15, 'Combat & Monsters', 'Stagger 50 enemies total.', undefined, 'Earned naturally early in the campaign.'],
  ['ach-quick-draw', 'Quick Draw', 'Bronze', 15, 'Combat & Monsters', 'Start 50 battles with a Preemptive Strike.', undefined, 'Pairs directly with Clock Stopper.'],
  ['ach-wild-thing', 'Wild Thing', 'Bronze', 16, 'Combat & Monsters', 'Successfully perform 100 Feral Links.', undefined, 'Use a monster with an easy input sequence and complete its prompts. Count successful Feral Links, not just activations.'],
  ['ach-no-retreat', 'No Retreat', 'Bronze', 16, 'Combat & Monsters', 'Win battles consecutively without selecting Retry.', undefined, 'Build the streak on easy encounters such as New Bodhum 003 AF. Avoid using Retry while working on it.'],
  ['ach-strategist', 'Strategist', 'Bronze', 18, 'Combat & Monsters', 'Perform 1,000 Paradigm Shifts total.', undefined, 'Use ATB-refresh shifting between twin offensive paradigms every 2 turns.'],
  ['ach-budding-hunter', 'Budding Hunter', 'Silver', 30, 'Combat & Monsters', 'Defeat 100 enemies.', undefined, 'Unlocks naturally during the story.'],
  ['ach-supreme-being', 'Supreme Being', 'Silver', 30, 'Combat & Monsters', 'Raise both Serah and Noel to Level 99 in all six Crystarium roles.', undefined, 'Enable Rolling in CP before late hunts and replays. Check both characters’ six role levels when spending the last CP; monster levels do not count.'],
  ['ach-big-game-hunter', 'Big Game Hunter', 'Silver', 30, 'Combat & Monsters', 'Defeat all four weather-gated Archylte Steppe superbosses.', 'Defeat Ochu (Rainy), Long Gui (Sunny), Immortal (Cloudy), and Yomi (Stormy) on the Archylte Steppe.', 'Complete the green-statue fights and unlock riding to open the hunt chain. Only the four weather boss wins count. Easy is valid and no rating is required.'],
  ['ach-giants-fist', "Giant's Fist", 'Gold', 90, 'Combat & Monsters', 'Deal 99,999 damage in a single hit, not over several hits.', undefined, 'Break Long Gui’s forelegs and build the grounded body’s stagger near 999.9%. With Deprotect on the target and Bravery on Noel, use a late Attack or Scourge with high Strength. Check for one damage number of 99,999.'],
  ['ach-beast-tamer', 'Beast Tamer', 'Gold', 90, 'Combat & Monsters', 'Capture the rare crystal in Bresha Ruins 100 AF.', 'Recruit Don Tonberry from an Echoes of the Past distortion in Bresha Ruins 100 AF.', 'Battlemania helps find the encounter; Monster Collector or a well-synchronized damaging Feral Link finish helps capture it. Confirm the crystal in your Paradigm Pack, not just the win.'],
  ['ach-fair-fighter', 'Fair Fighter', 'Gold', 90, 'Combat & Monsters', 'Defeat the rare Oerba 400 AF superboss on Normal difficulty.', 'Defeat Raspatil in The Ashensand in Oerba 400 AF on Normal. No star rating is required.', 'Find the repeatable distortion near the foot of the stairs. Set difficulty to Normal before engaging; you can try again after an Easy win. Clear summoned enemies and guard its heavy attack.'],
  ['ach-chronosavior', 'Chronosavior', 'Gold', 90, 'Combat & Monsters', 'Earn a 5-star rating in the final story battle.', 'Earn a 5-star result against the final Bahamut trio in Academia 500 AF. Earlier fights do not count.', 'Check the last battle’s result. Easy is valid, and re-entering the cleared area lets you retry the finale without a Gate Seal.'],
];

export const ACHIEVEMENTS: AchievementEntry[] = RAW_ACHIEVEMENTS.map((r) => {
  const [id, name, grade, xboxGamerscore, category, conditionSafe, conditionReal, guideTip, ps3Only] = r;
  return {
    id,
    name,
    grade,
    xboxGamerscore,
    platforms: ps3Only ? ['PS3'] : ['PS3', 'Xbox', 'Steam'],
    category,
    conditionSafe,
    conditionReal,
    isMissable: false,
    guideTip,
    tags: category === 'Fragments & Paradox' || grade === 'Gold' ? ['base', 'postgame'] : ['base'],
  };
});
