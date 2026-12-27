import { memo, useId } from 'react';
import type { TimelineEpisodeId } from '../../types/guide';

interface EraHorizonBannerProps {
  episodeId: TimelineEpisodeId;
  compact?: boolean;
  className?: string;
}

export const EraHorizonBanner = memo(function EraHorizonBanner({
  episodeId,
  compact = false,
  className = '',
}: EraHorizonBannerProps) {
  const uid = useId();
  const skyId = `${uid}-sky`;
  const glowId = `${uid}-glow`;
  const accentId = `${uid}-accent`;

  const heightClass = compact ? 'h-16 sm:h-20' : 'h-28 sm:h-36';

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-xl border border-[#ddd6eb] dark:border-violet-300/18 ${heightClass} ${className}`}
    >
      <svg
        viewBox="0 0 960 180"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
      >
        {episodeId === 'ep-01' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#141033" />
                <stop offset="56%" stopColor="#35215c" />
                <stop offset="100%" stopColor="#85455f" />
              </linearGradient>
              <linearGradient id={accentId} x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#fef3c7" stopOpacity="0" />
                <stop offset="68%" stopColor="#f59e0b" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
              <radialGradient id={glowId} cx="76%" cy="62%" r="36%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Starlight points */}
            <circle cx="96" cy="28" r="1.3" fill="#f5f3ff" opacity="0.65" />
            <circle cx="232" cy="40" r="1.1" fill="#ddd6fe" opacity="0.55" />
            <circle cx="408" cy="22" r="1.5" fill="#fef3c7" opacity="0.7" />
            <circle cx="584" cy="34" r="1.2" fill="#f5f3ff" opacity="0.5" />
            {/* Distant crystallized sky silhouette */}
            <circle cx="745" cy="96" r="46" fill="none" stroke="#e9d5ff" strokeOpacity="0.22" strokeWidth="1.5" />
            <path d="M745 50 L758 96 L745 142 L732 96 Z" fill="#c4b5fd" opacity="0.16" />
            {/* Meteor arc across twilight sky */}
            <path d="M180 12 Q475 24 720 82" fill="none" stroke={`url(#${accentId})`} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="722" cy="82.5" r="4.5" fill="#fef3c7" />
            <circle cx="722" cy="82.5" r="10" fill="#f59e0b" opacity="0.35" />
            {/* Twilight coastline & water shimmer */}
            <path d="M0 126 Q240 112 490 124 T960 118 L960 180 L0 180 Z" fill="#130f2b" opacity="0.88" />
            <path d="M0 134 Q180 126 360 138 T760 132 L960 142 L960 180 L0 180 Z" fill="#09071a" />
            <line x1="650" y1="145" x2="805" y2="145" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="690" y1="154" x2="778" y2="154" stroke="#f59e0b" strokeOpacity="0.28" strokeWidth="1.2" />
            <line x1="712" y1="163" x2="760" y2="163" stroke="#e879f9" strokeOpacity="0.24" strokeWidth="1" />
          </>
        )}

        {episodeId === 'ep-02' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0a1326" />
                <stop offset="52%" stopColor="#162844" />
                <stop offset="100%" stopColor="#1c193a" />
              </linearGradient>
              <radialGradient id={glowId} cx="52%" cy="66%" r="44%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Ancient stone columns in mist */}
            <g fill="#0e1b33" opacity="0.88">
              <rect x="82" y="42" width="26" height="138" />
              <rect x="76" y="36" width="38" height="8" />
              <rect x="196" y="64" width="22" height="116" />
              <rect x="748" y="34" width="28" height="146" />
              <rect x="742" y="28" width="40" height="8" />
              <rect x="844" y="58" width="22" height="122" />
            </g>
            {/* Glowing faceted crystal ruins */}
            <polygon points="440,180 486,44 522,180" fill="#38bdf8" opacity="0.26" />
            <polygon points="486,44 514,96 492,180 462,180" fill="#7dd3fc" opacity="0.24" />
            <polygon points="348,180 382,78 410,180" fill="#a78bfa" opacity="0.25" />
            <polygon points="562,180 598,68 634,180" fill="#38bdf8" opacity="0.22" />
            <polygon points="642,180 666,104 692,180" fill="#e879f9" opacity="0.18" />
            {/* Mist layers */}
            <path d="M0 132 Q240 110 480 128 T960 122 L960 180 L0 180 Z" fill="#bae6fd" opacity="0.12" />
            <path d="M0 148 Q260 138 520 150 T960 144 L960 180 L0 180 Z" fill="#080d1d" opacity="0.82" />
          </>
        )}

        {episodeId === 'ep-03a' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090414" />
                <stop offset="56%" stopColor="#271246" />
                <stop offset="100%" stopColor="#461a5b" />
              </linearGradient>
              <radialGradient id={glowId} cx="72%" cy="38%" r="28%">
                <stop offset="0%" stopColor="#e879f9" stopOpacity="0.48" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Eclipsed sun corona */}
            <circle cx="690" cy="68" r="28" fill="#090414" stroke="#f5d0fe" strokeWidth="2.4" />
            <circle cx="690" cy="68" r="37" fill="none" stroke="#c084fc" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="4 6" />
            {/* Mesa cliffs & shadowed monoliths */}
            <path d="M0 138 L120 102 L220 112 L340 86 L460 122 L620 98 L770 118 L960 92 L960 180 L0 180 Z" fill="#180b2d" />
            <g fill="#0c0618" stroke="#c084fc" strokeOpacity="0.32" strokeWidth="1">
              <polygon points="154,180 164,66 184,66 194,180" />
              <polygon points="310,180 318,92 332,92 340,180" />
              <polygon points="528,180 540,74 558,74 570,180" />
            </g>
            <path d="M0 154 Q300 140 600 156 T960 148 L960 180 L0 180 Z" fill="#080412" />
          </>
        )}

        {episodeId === 'ep-03b' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="0.8">
                <stop offset="0%" stopColor="#082422" />
                <stop offset="48%" stopColor="#13423c" />
                <stop offset="100%" stopColor="#26284d" />
              </linearGradient>
              <radialGradient id={glowId} cx="30%" cy="28%" r="40%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Sunbeams through canopy */}
            <polygon points="190,0 265,0 360,180 230,180" fill="#a7f3d0" opacity="0.08" />
            <polygon points="320,0 375,0 480,180 390,180" fill="#fef08a" opacity="0.07" />
            {/* Emerald canopy arches (left) + Steppe highlands & monoliths (right) */}
            <path d="M0 0 Q145 70 310 24 Q205 94 0 88 Z" fill="#064e3b" opacity="0.72" />
            <path d="M0 128 Q210 92 430 122 T960 108 L960 180 L0 180 Z" fill="#0e2f2e" />
            <path d="M520 132 L546 72 L564 132 Z" fill="#1e293b" opacity="0.75" />
            <path d="M688 124 L708 58 L728 124 Z" fill="#172038" opacity="0.82" />
            <path d="M776 122 L792 84 L806 122 Z" fill="#172038" opacity="0.72" />
            {/* Flowing waterfall ribbon */}
            <path d="M242 96 Q256 138 244 180 L264 180 Q276 138 260 96 Z" fill="#38bdf8" opacity="0.34" />
            <path d="M0 152 Q280 136 560 154 T960 144 L960 180 L0 180 Z" fill="#07191c" />
          </>
        )}

        {episodeId === 'ep-04' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070a1f" />
                <stop offset="62%" stopColor="#141a46" />
                <stop offset="100%" stopColor="#221952" />
              </linearGradient>
              <radialGradient id={glowId} cx="50%" cy="46%" r="34%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Central holographic orbital sphere */}
            <circle cx="480" cy="82" r="40" fill="#38bdf8" fillOpacity="0.1" stroke="#7dd3fc" strokeOpacity="0.65" strokeWidth="1.5" />
            <ellipse cx="480" cy="82" rx="58" ry="15" transform="rotate(-14 480 82)" fill="none" stroke="#e879f9" strokeOpacity="0.55" strokeWidth="1.3" />
            <ellipse cx="480" cy="82" rx="40" ry="14" fill="none" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1" />
            {/* Futuristic skyline towers */}
            <g fill="#0b102c" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1">
              <rect x="44" y="64" width="44" height="116" />
              <rect x="108" y="42" width="52" height="138" />
              <rect x="180" y="84" width="38" height="96" />
              <rect x="242" y="54" width="56" height="126" />
              <rect x="664" y="56" width="56" height="124" />
              <rect x="742" y="34" width="48" height="146" />
              <rect x="812" y="72" width="42" height="108" />
              <rect x="872" y="48" width="48" height="132" />
            </g>
            {/* Elevated transit light arcs */}
            <path d="M0 144 Q280 112 480 132 T960 120" fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.8" />
            <path d="M0 156 Q320 128 520 146 T960 138" fill="none" stroke="#f59e0b" strokeOpacity="0.4" strokeWidth="1.2" />
          </>
        )}

        {episodeId === 'ep-05' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#090516" />
                <stop offset="50%" stopColor="#1b1138" />
                <stop offset="100%" stopColor="#2f123d" />
              </linearGradient>
              <radialGradient id={glowId} cx="48%" cy="48%" r="44%">
                <stop offset="0%" stopColor="#e879f9" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#e879f9" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Fractured astral rings */}
            <ellipse cx="480" cy="92" rx="280" ry="52" fill="none" stroke="#c4b5fd" strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="10 8" />
            <ellipse cx="480" cy="92" rx="170" ry="32" fill="none" stroke="#f59e0b" strokeOpacity="0.34" strokeWidth="1.2" />
            {/* Drifting geometric hourglass platforms */}
            <g stroke="#e9d5ff" strokeOpacity="0.45" strokeWidth="1.2">
              <polygon points="180,96 244,78 308,96 244,112" fill="#1d1440" />
              <polygon points="222,110 266,110 244,144" fill="#120c29" />
              <polygon points="418,74 480,58 542,74 480,90" fill="#29154c" />
              <polygon points="454,90 506,90 480,136" fill="#140c2b" />
              <polygon points="656,104 720,88 784,104 720,118" fill="#1d1440" />
              <polygon points="698,118 742,118 720,152" fill="#120c29" />
            </g>
            {/* Flowing time-sand stream */}
            <line x1="480" y1="22" x2="480" y2="162" stroke="#f59e0b" strokeOpacity="0.42" strokeWidth="1.4" strokeDasharray="3 5" />
            <circle cx="480" cy="74" r="4" fill="#fef3c7" />
          </>
        )}

        {episodeId === 'ep-06' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="0.9">
                <stop offset="0%" stopColor="#090616" />
                <stop offset="48%" stopColor="#26133e" />
                <stop offset="100%" stopColor="#421432" />
              </linearGradient>
              <radialGradient id={glowId} cx="50%" cy="40%" r="44%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#e879f9" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#e879f9" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Shattered clockwork sky arcs */}
            <circle cx="480" cy="78" r="68" fill="none" stroke="#f59e0b" strokeOpacity="0.42" strokeWidth="2" strokeDasharray="24 10 8 10" />
            <circle cx="480" cy="78" r="50" fill="none" stroke="#e879f9" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="14 8" />
            <line x1="480" y1="10" x2="480" y2="146" stroke="#fbbf24" strokeOpacity="0.25" strokeWidth="1.2" />
            <line x1="380" y1="78" x2="580" y2="78" stroke="#c4b5fd" strokeOpacity="0.25" strokeWidth="1.2" />
            {/* Rotating floating cube platforms */}
            <g fill="#120c28" stroke="#f59e0b" strokeOpacity="0.5" strokeWidth="1.2">
              <rect x="132" y="106" width="84" height="16" rx="2" />
              <rect x="272" y="128" width="110" height="18" rx="2" />
              <rect x="424" y="114" width="112" height="20" rx="2" />
              <rect x="590" y="130" width="102" height="16" rx="2" />
              <rect x="742" y="102" width="88" height="16" rx="2" />
            </g>
            {/* Rift fracture beams */}
            <path d="M60 18 L240 84 M900 22 L710 86" stroke="#e879f9" strokeOpacity="0.45" strokeWidth="1.6" />
          </>
        )}

        {episodeId === 'ep-postgame' && (
          <>
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#070615" />
                <stop offset="52%" stopColor="#161036" />
                <stop offset="100%" stopColor="#261038" />
              </linearGradient>
              <radialGradient id={glowId} cx="50%" cy="50%" r="48%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="960" height="180" fill={`url(#${skyId})`} />
            <rect width="960" height="180" fill={`url(#${glowId})`} />
            {/* Concentric Paradox astrolabe rings */}
            <circle cx="480" cy="90" r="145" fill="none" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1.3" strokeDasharray="8 6" />
            <circle cx="480" cy="90" r="102" fill="none" stroke="#f59e0b" strokeOpacity="0.4" strokeWidth="1.6" />
            <circle cx="480" cy="90" r="62" fill="none" stroke="#e879f9" strokeOpacity="0.52" strokeWidth="1.5" strokeDasharray="4 4" />
            <ellipse cx="480" cy="90" rx="220" ry="44" transform="rotate(-12 480 90)" fill="none" stroke="#c4b5fd" strokeOpacity="0.32" strokeWidth="1.2" />
            <ellipse cx="480" cy="90" rx="220" ry="44" transform="rotate(12 480 90)" fill="none" stroke="#f59e0b" strokeOpacity="0.3" strokeWidth="1.2" />
            {/* Gate constellation nodes */}
            <circle cx="268" cy="112" r="4.5" fill="#38bdf8" />
            <circle cx="378" cy="90" r="5" fill="#f59e0b" />
            <circle cx="480" cy="90" r="6.5" fill="#fef3c7" />
            <circle cx="582" cy="90" r="5" fill="#e879f9" />
            <circle cx="692" cy="68" r="4.5" fill="#38bdf8" />
          </>
        )}
      </svg>
    </div>
  );
});
