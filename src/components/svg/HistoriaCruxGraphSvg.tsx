import { useState, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { CRUX_NODES, STORY_GATE_EDGES, STORY_TRANSITIONS, WILD_GATE_EDGES } from '../../data/cruxConnections';
import type { TimelinePosition } from '../../lib/timelineRoute';

interface HistoriaCruxGraphSvgProps {
  onSelectStop: (position: TimelinePosition) => void;
  spoilerSafe: boolean;
}

const nodes = new Map(CRUX_NODES.map((node) => [node.id, node]));

const EDGE_STYLES = {
  gate: { strokeClass: 'stroke-amber-700 dark:stroke-amber-400', dash: undefined },
  flow: { strokeClass: 'stroke-violet-700 dark:stroke-violet-300/80', dash: '3 5' },
  wild: { strokeClass: 'stroke-sky-700 dark:stroke-sky-400', dash: '7 4' },
} as const;

const LEGEND = [
  { id: 'gate', x: 22, title: 'Story Time Gate' },
  { id: 'flow', x: 270, title: 'Story continuation' },
  { id: 'wild', x: 560, title: 'Wild Artefact Crystal Gate' },
] as const;

type EdgeKind = keyof typeof EDGE_STYLES;

function edges(pairs: readonly (readonly [string, string, string?])[], kind: EdgeKind) {
  const { strokeClass, dash } = EDGE_STYLES[kind];
  return pairs.map(([from, to, hint]) => {
    const a = nodes.get(from)!;
    const b = nodes.get(to)!;
    // The Episode 3B continuation runs above the Steppe branch, not through the Steppe node.
    const bent = from === 'sw300' && to === 'vb3b';
    return (
      <path
        key={`${kind}-${from}-${to}`}
        fill="none"
        className={strokeClass}
        strokeWidth="2.5"
        strokeDasharray={dash}
        d={bent ? `M${a.x},${a.y}v-52H${b.x}v52` : `M${a.x},${a.y}L${b.x},${b.y}`}
      >
        {hint && <title>{hint}</title>}
      </path>
    );
  });
}

const OPTION_CLASS = 'bg-white text-slate-900 dark:bg-[#130f26] dark:text-slate-100';

export function HistoriaCruxGraphSvg({ onSelectStop, spoilerSafe }: HistoriaCruxGraphSvgProps) {
  const [selection, setSelection] = useState('');
  const [listOpen, setListOpen] = useState(false);
  const label = (node: (typeof CRUX_NODES)[number]) => (spoilerSafe ? node.safeLabel ?? node.label : node.label);
  const keyOpen = (event: KeyboardEvent, node: (typeof CRUX_NODES)[number]) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectStop(node);
    }
  };

  return (
    <section aria-labelledby="crux-graph-title" className="crux-frame space-y-3 rounded-[3px] p-4 sm:p-5">
      <div>
        <p className="crux-eyebrow">Time-Gate Schematic</p>
        <h3 id="crux-graph-title" className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-violet-50">
          Historia Crux Gate Connections
        </h3>
      </div>
      <p id="crux-graph-desc" className="text-sm text-slate-700 dark:text-slate-300">
        A route schematic rather than a terrain map. Both Episode 3 branches feed the merge; crystal-blue links spend one interchangeable Wild Artefact each.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const node = nodes.get(selection);
          if (node) onSelectStop(node);
        }}
        className="flex flex-wrap items-end gap-2"
      >
        <div className="min-w-0">
          <label
            htmlFor="crux-graph-era-select"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Jump to an era
          </label>
          <span className="relative mt-1 block">
            <select
              id="crux-graph-era-select"
              value={selection}
              onChange={(event) => setSelection(event.target.value)}
              className="block min-h-11 max-w-full appearance-none rounded-[3px] border border-[#7c7295] bg-white py-2 pl-3 pr-9 text-base font-medium text-slate-900 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:focus:border-violet-400 sm:text-sm"
            >
              <option value="" className={OPTION_CLASS}>
                Choose a stop
              </option>
              {CRUX_NODES.map((node) => (
                <option key={node.id} value={node.id} className={OPTION_CLASS}>
                  {label(node)} · {node.era}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300"
              aria-hidden="true"
            />
          </span>
        </div>
        <button
          type="submit"
          disabled={!selection}
          className="min-h-11 rounded-[3px] border border-violet-600/35 bg-violet-600/10 px-4 text-sm font-semibold text-violet-900 hover:bg-violet-600/15 disabled:opacity-45 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-100 dark:hover:bg-violet-400/20"
        >
          Open stop
        </button>
      </form>

      <div
        role="region"
        tabIndex={0}
        aria-label="Historia Crux time gate schematic"
        className="overflow-x-auto pb-1"
      >
        <svg
          viewBox="0 0 1270 779"
          role="group"
          aria-labelledby="crux-diagram-title"
          aria-describedby="crux-graph-desc"
          className="h-auto w-full min-w-[920px] rounded-[3px] border border-[#ddd6eb] bg-[#f3f0fa] dark:border-violet-300/20 dark:bg-[#090716]"
        >
          <title id="crux-diagram-title">Story connections and all ten Wild Artefact gates</title>
          <g aria-hidden="true">
            {LEGEND.map(({ id, x, title }) => (
              <g key={id} transform={`translate(${x}, 19)`}>
                <line
                  x1="0"
                  x2="31"
                  y1="10"
                  y2="10"
                  className={EDGE_STYLES[id].strokeClass}
                  strokeDasharray={EDGE_STYLES[id].dash}
                  strokeWidth="3"
                />
                <text
                  x="42"
                  y="16"
                  className="fill-slate-800 dark:fill-slate-200"
                  fontSize="16.5"
                  fontFamily='"Inter", system-ui, sans-serif'
                  fontWeight="600"
                >
                  {title}
                </text>
              </g>
            ))}
            {edges(STORY_GATE_EDGES, 'gate')}
            {edges(STORY_TRANSITIONS, 'flow')}
            {edges(WILD_GATE_EDGES, 'wild')}
          </g>
          {CRUX_NODES.map((node) => {
            const isMerge = node.id === 'merge';
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 73}, ${node.y - 29})`}
                role="button"
                tabIndex={0}
                aria-label={`Open walkthrough for ${label(node)} ${node.era}`}
                onClick={() => onSelectStop(node)}
                onKeyDown={(event) => keyOpen(event, node)}
                className="cursor-pointer focus:outline-none hover:[&>rect]:stroke-slate-900 dark:hover:[&>rect]:stroke-white [&:focus-visible>rect]:stroke-slate-900 dark:[&:focus-visible>rect]:stroke-white [&:focus-visible>rect]:stroke-[3.5px]"
              >
                <rect
                  width="146"
                  height="58"
                  rx="12"
                  className={
                    isMerge
                      ? 'fill-fuchsia-50 stroke-fuchsia-700 dark:fill-[#3b0c34] dark:stroke-fuchsia-400'
                      : 'fill-white stroke-violet-700 dark:fill-[#15102b] dark:stroke-violet-400/75'
                  }
                  strokeWidth="2"
                />
                <text
                  x="73"
                  y="24"
                  textAnchor="middle"
                  className={isMerge ? 'fill-fuchsia-950 dark:fill-fuchsia-50' : 'fill-slate-900 dark:fill-slate-50'}
                  fontSize="17"
                  fontWeight="700"
                  fontFamily='"Exo 2", "Inter", sans-serif'
                >
                  {label(node)}
                </text>
                <text
                  x="73"
                  y="44"
                  textAnchor="middle"
                  className={isMerge ? 'fill-fuchsia-800 dark:fill-fuchsia-200' : 'fill-violet-800 dark:fill-violet-200'}
                  fontSize="13.5"
                  fontWeight="500"
                  fontFamily='"Inter", system-ui, sans-serif'
                >
                  {node.era}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        Pan the schematic horizontally to view all eras, or choose a stop above.
      </p>

      <details
        className="border-t border-[#ebe6f4] pt-2 text-sm dark:border-violet-300/12"
        onToggle={(event) => setListOpen(event.currentTarget.open)}
      >
        <summary className="min-h-11 cursor-pointer py-2 font-semibold text-violet-900 dark:text-violet-200">
          Read the gate connections as a list
        </summary>
        {listOpen && (
          <ul className="space-y-1.5 pb-2 pl-5 text-slate-700 dark:text-slate-300">
            {([
              ['Story Time Gate', STORY_GATE_EDGES],
              ['Story continuation', STORY_TRANSITIONS],
              ['Wild Artefact Crystal Gate', WILD_GATE_EDGES],
            ] as const).flatMap(([type, pairs]) =>
              pairs.map(([from, to, hint]) => {
                const start = nodes.get(from)!;
                const end = nodes.get(to)!;
                return (
                  <li key={`${from}-${to}`} className="list-disc">
                    {label(start)} {start.era} to {label(end)} {end.era} — {type}
                    {hint ? ` (${hint})` : ''}
                  </li>
                );
              }),
            )}
          </ul>
        )}
      </details>
    </section>
  );
}
