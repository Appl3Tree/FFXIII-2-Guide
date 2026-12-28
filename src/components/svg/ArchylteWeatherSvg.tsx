import { useCompactSchematic } from './useCompactSchematic';

interface ArchylteWeatherSvgProps {
  selectedWeather: string;
  onSelectWeather: (id: string) => void;
}

interface WeatherCardSpec {
  readonly id: string;
  readonly title: string;
  readonly levers: string;
  readonly leftUp: boolean;
  readonly rightUp: boolean;
  readonly boss: string;
  readonly rare: string;
  readonly extra: string;
  readonly x: number;
  readonly y: number;
  readonly cardFill: string;
  readonly cardStroke: string;
  readonly titleFill: string;
  readonly pillStroke: string;
  readonly arrowFill: string;
}

const WEATHER_CARDS: readonly WeatherCardSpec[] = [
  {
    id: 'cloudy',
    title: 'CLOUDY',
    levers: 'LEFT: UP  |  RIGHT: UP',
    leftUp: true,
    rightUp: true,
    boss: 'Immortal (Stonestump)',
    rare: 'Cloudburst',
    extra: 'Hunt gold Forest Waystone',
    x: 20,
    y: 54,
    cardFill: 'fill-slate-100 dark:fill-[#171c2b]',
    cardStroke: 'stroke-slate-500 dark:stroke-slate-400',
    titleFill: 'fill-slate-800 dark:fill-slate-200',
    pillStroke: 'stroke-slate-500/75 dark:stroke-slate-400/50',
    arrowFill: 'fill-slate-700 dark:fill-slate-300',
  },
  {
    id: 'rainy',
    title: 'RAINY',
    levers: 'LEFT: UP  |  RIGHT: DOWN',
    leftUp: true,
    rightUp: false,
    boss: 'Ochu (NE Clearwater)',
    rare: 'Mud Frog / Swampmonk',
    extra: 'Hunt central green statue',
    x: 254,
    y: 54,
    cardFill: 'fill-sky-50 dark:fill-[#09243a]',
    cardStroke: 'stroke-sky-700 dark:stroke-sky-400',
    titleFill: 'fill-sky-900 dark:fill-sky-300',
    pillStroke: 'stroke-sky-700/60 dark:stroke-sky-400/50',
    arrowFill: 'fill-sky-700 dark:fill-sky-300',
  },
  {
    id: 'stormy',
    title: 'STORMY',
    levers: 'LEFT: DOWN | RIGHT: UP',
    leftUp: false,
    rightUp: true,
    boss: 'Yomi (Grave Ridge)',
    rare: 'Cie’th sweep',
    extra: 'Hunt Violet Waystone',
    x: 488,
    y: 54,
    cardFill: 'fill-violet-50 dark:fill-[#211044]',
    cardStroke: 'stroke-violet-700 dark:stroke-violet-400',
    titleFill: 'fill-violet-900 dark:fill-violet-300',
    pillStroke: 'stroke-violet-700/60 dark:stroke-violet-400/50',
    arrowFill: 'fill-violet-700 dark:fill-violet-300',
  },
  {
    id: 'sunny',
    title: 'SUNNY',
    levers: 'LEFT: DOWN | RIGHT: DOWN',
    leftUp: false,
    rightUp: false,
    boss: 'Long Gui (Sanctorium)',
    rare: 'Cactuar → Giant Cactuar',
    extra: 'Hunt NE green statue',
    x: 722,
    y: 54,
    cardFill: 'fill-amber-50 dark:fill-[#2c1b07]',
    cardStroke: 'stroke-amber-700 dark:stroke-amber-400',
    titleFill: 'fill-amber-900 dark:fill-amber-300',
    pillStroke: 'stroke-amber-500/60 dark:stroke-amber-400/50',
    arrowFill: 'fill-amber-700 dark:fill-amber-300',
  },
] as const;

const COMPACT_CARD_X = 12;
const COMPACT_CARD_W = 336;
const COMPACT_CARD_H = 146;
const COMPACT_CARD_GAP = 12;
const COMPACT_TOP_Y = 58;

function LeverArrow({
  cx,
  cy,
  up,
  fillClass,
}: {
  cx: number;
  cy: number;
  up: boolean;
  fillClass: string;
}) {
  const points = up
    ? `${cx},${cy - 4.5} ${cx - 4.5},${cy + 3.5} ${cx + 4.5},${cy + 3.5}`
    : `${cx},${cy + 4.5} ${cx - 4.5},${cy - 3.5} ${cx + 4.5},${cy - 3.5}`;
  return <polygon points={points} className={fillClass} aria-hidden="true" />;
}

export function ArchylteWeatherSvg({
  selectedWeather,
  onSelectWeather,
}: ArchylteWeatherSvgProps) {
  const isCompact = useCompactSchematic();

  return (
    <div className="space-y-3">
      <div>
        <h3
          id="archylte-weather-svg-title"
          className="font-display text-xl font-bold text-slate-950 dark:text-violet-50"
        >
          Archylte Steppe Weather Lever Guide
        </h3>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
          Operate the Left and Right weather levers in Nomad Camp. Select any weather state to inspect its fixed hunt boss, spawns, and Gigantuar statue note below.
        </p>
      </div>

      <div
        role={isCompact ? undefined : 'region'}
        tabIndex={isCompact ? undefined : 0}
        aria-label={isCompact ? undefined : 'Archylte Steppe 4-weather lever matrix'}
        className={isCompact ? 'pb-1' : 'overflow-x-auto pb-1'}
      >
        <svg
          viewBox={isCompact ? '0 0 360 694' : '0 0 956 238'}
          role="group"
          aria-labelledby="archylte-weather-svg-title"
          aria-describedby="archylte-weather-svg-desc"
          className={
            isCompact
              ? 'h-auto w-full rounded-[3px] border border-[#ddd6eb] bg-[#f3f0fa] dark:border-violet-300/20 dark:bg-[#090716]'
              : 'h-auto w-full min-w-[680px] rounded-[3px] border border-[#ddd6eb] bg-[#f3f0fa] dark:border-violet-300/20 dark:bg-[#090716]'
          }
        >
          <title>Archylte Steppe Weather Lever Guide</title>
          <desc id="archylte-weather-svg-desc">
            Interactive Nomad Camp weather lever matrix. Up and down arrows show Left and Right lever directions: Cloudy (Left Up, Right Up), Rainy (Left Up, Right Down), Stormy (Left Down, Right Up), and Sunny (Left Down, Right Down). Select any weather button to update the Bestiary readout below.
          </desc>

          <g aria-hidden="true">
            {isCompact ? (
              <>
                <text
                  x="14"
                  y="26"
                  className="fill-slate-800 dark:fill-slate-200"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily='"Exo 2", "Inter", sans-serif'
                >
                  WEATHER CONTROL DEVICE
                </text>
                <text
                  x="14"
                  y="44"
                  className="fill-slate-600 dark:fill-slate-400"
                  fontSize="11.5"
                  fontFamily='"Inter", system-ui, sans-serif'
                >
                  Big Game Hunter (4 Bosses) + 3 Statues
                </text>
              </>
            ) : (
              <text
                x="20"
                y="32"
                className="fill-slate-800 dark:fill-slate-200"
                fontSize="12"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
                letterSpacing="0.06em"
              >
                WEATHER CONTROL DEVICE — BIG GAME HUNTER (4 BOSSES) + 3 GIGANTUAR STATUES
              </text>
            )}
          </g>

          {WEATHER_CARDS.map((card, index) => {
            const active = selectedWeather === card.id;
            const tx = isCompact ? COMPACT_CARD_X : card.x;
            const ty = isCompact
              ? COMPACT_TOP_Y + index * (COMPACT_CARD_H + COMPACT_CARD_GAP)
              : card.y;
            const rectStroke = active
              ? 'stroke-slate-900 dark:stroke-white'
              : card.cardStroke;

            return (
              <g
                key={card.id}
                transform={`translate(${tx}, ${ty})`}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`Inspect ${card.title} weather (${card.levers})`}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect:first-of-type]:stroke-violet-700 dark:[&:focus-visible>rect:first-of-type]:stroke-amber-300 [&:focus-visible>rect:first-of-type]:stroke-[3px]"
                onClick={() => onSelectWeather(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectWeather(card.id);
                  }
                }}
              >
                {isCompact ? (
                  <>
                    <rect
                      width={COMPACT_CARD_W}
                      height={COMPACT_CARD_H}
                      rx="12"
                      className={`${card.cardFill} ${rectStroke}`}
                      strokeWidth={active ? '2.5' : '1.5'}
                    />
                    <text
                      x="14"
                      y="27"
                      className={card.titleFill}
                      fontSize="15.5"
                      fontWeight="700"
                      fontFamily='"Exo 2", "Inter", sans-serif'
                    >
                      {card.title}
                    </text>
                    <text
                      x={COMPACT_CARD_W - 14}
                      y="26"
                      textAnchor="end"
                      className={active ? 'fill-slate-900 dark:fill-white' : card.titleFill}
                      fontSize="11"
                      fontWeight={active ? '700' : '500'}
                      fontFamily='"Exo 2", "Inter", sans-serif'
                    >
                      {active ? '● SELECTED' : 'Tap to inspect'}
                    </text>
                    <rect
                      x="14"
                      y="38"
                      width={COMPACT_CARD_W - 28}
                      height="28"
                      rx="7"
                      className={`fill-white/95 dark:fill-[#060510]/85 ${card.pillStroke}`}
                      strokeWidth="1"
                    />
                    <LeverArrow cx={30} cy={52} up={card.leftUp} fillClass={card.arrowFill} />
                    <text
                      x={COMPACT_CARD_W / 2}
                      y="56"
                      textAnchor="middle"
                      className="fill-slate-900 dark:fill-slate-100"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily='"Exo 2", "Inter", sans-serif'
                    >
                      {card.levers}
                    </text>
                    <LeverArrow
                      cx={COMPACT_CARD_W - 30}
                      cy={52}
                      up={card.rightUp}
                      fillClass={card.arrowFill}
                    />
                    <text
                      x="14"
                      y="89"
                      className="fill-amber-900 dark:fill-amber-200"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily='"Inter", system-ui, sans-serif'
                    >
                      Boss: {card.boss}
                    </text>
                    <text
                      x="14"
                      y="111"
                      className="fill-slate-800 dark:fill-slate-200"
                      fontSize="12.5"
                      fontFamily='"Inter", system-ui, sans-serif'
                    >
                      Key: {card.rare}
                    </text>
                    <text
                      x="14"
                      y="132"
                      className="fill-slate-600 dark:fill-slate-300"
                      fontSize="12"
                      fontFamily='"Inter", system-ui, sans-serif'
                    >
                      Note: {card.extra}
                    </text>
                  </>
                ) : (
                  <>
                    <rect
                      width="214"
                      height="164"
                      rx="12"
                      className={`${card.cardFill} ${rectStroke}`}
                      strokeWidth={active ? '2.5' : '1.5'}
                    />
                    <text
                      x="14"
                      y="28"
                      className={card.titleFill}
                      fontSize="15"
                      fontWeight="700"
                      fontFamily='"Exo 2", "Inter", sans-serif'
                    >
                      {card.title}
                    </text>
                    <rect
                      x="14"
                      y="38"
                      width="186"
                      height="24"
                      rx="6"
                      className={`fill-white/95 dark:fill-[#060510]/85 ${card.pillStroke}`}
                      strokeWidth="1"
                    />
                    <LeverArrow cx={25} cy={50} up={card.leftUp} fillClass={card.arrowFill} />
                    <text
                      x="107"
                      y="54"
                      textAnchor="middle"
                      className="fill-slate-900 dark:fill-slate-100"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily='"Exo 2", "Inter", sans-serif'
                    >
                      {card.levers}
                    </text>
                    <LeverArrow cx={189} cy={50} up={card.rightUp} fillClass={card.arrowFill} />
                    <text
                      x="14"
                      y="86"
                      className="fill-amber-900 dark:fill-amber-200"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily='"Inter", system-ui, sans-serif'
                    >
                      Boss: {card.boss}
                    </text>
                    <text
                      x="14"
                      y="109"
                      className="fill-slate-800 dark:fill-slate-200"
                      fontSize="10.5"
                      fontFamily='"Inter", system-ui, sans-serif'
                    >
                      Key: {card.rare}
                    </text>
                    <text
                      x="14"
                      y="132"
                      className="fill-slate-600 dark:fill-slate-300"
                      fontSize="10"
                      fontFamily='"Inter", system-ui, sans-serif'
                    >
                      Note: {card.extra}
                    </text>
                    <text
                      x="14"
                      y="153"
                      className={active ? 'fill-slate-900 dark:fill-white' : card.titleFill}
                      fontSize="9.5"
                      fontWeight={active ? '700' : '500'}
                      fontFamily='"Exo 2", "Inter", sans-serif'
                    >
                      {active ? '● SELECTED' : 'Click to inspect'}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
