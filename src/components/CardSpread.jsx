import { useEffect, useRef, useState } from "react";

/**
 * ProjectSpread: a fanned deck of PROJECT cards that spreads open on hover/tap.
 * Works on both mobile and desktop with responsive fan geometry.
 */
export default function CardSpread({
  projects = [],
  cardWidth = 245,
  cardHeight = 360,
  cardRadius = 20,
  arc = 38,
  radius = 480,
  lift = 28,
  push = 3,
  pushReach = 3,
  className = "",
}) {
  const [hovered, setHovered] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1024);
  const wrapRef = useRef(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isMobile = containerWidth < 640;
  const activeCardWidth = isMobile ? 240 : cardWidth;
  const activeCardHeight = isMobile ? 360 : cardHeight;
  const activeArc = isMobile ? 22 : arc;
  const activeRadius = isMobile ? 340 : radius;
  const activeLift = isMobile ? 22 : lift;

  const n = projects.length;
  const step = n > 1 ? activeArc / (n - 1) : 0;
  const R = activeRadius + activeCardHeight;
  const half = (activeArc / 2) * (Math.PI / 180);

  const W = Math.ceil(
    2 * (R * Math.sin(half) + (activeCardWidth / 2) * Math.cos(half)) + (isMobile ? 16 : 48)
  );
  const H = Math.ceil(
    activeLift + R - activeRadius * Math.cos(half) + (activeCardWidth / 2) * Math.sin(half) + 24
  );
  const scale = Math.min(1, containerWidth / W);

  return (
    <div
      ref={wrapRef}
      className={`w-full flex justify-center overflow-visible ${className}`}
      style={{ height: H * scale }}
    >
      <div
        className="relative shrink-0"
        style={{
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "top center",
        }}
        onMouseLeave={() => setHovered(null)}
      >
        {projects.map((p, i) => {
          const base = n > 1 ? -activeArc / 2 + i * step : 0;

          let extra = 0;
          if (hovered !== null && i !== hovered) {
            const d = Math.abs(i - hovered);
            if (d <= pushReach) {
              const falloff = 1 - (d - 1) / pushReach;
              extra = (i > hovered ? 1 : -1) * push * falloff;
            }
          }

          const isHovered = hovered === i;
          const angle = mounted ? base + extra : 0;

          return (
            <div
              key={p.id ?? i}
              tabIndex={0}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              onClick={() => setHovered(isHovered ? null : i)}
              className="absolute cursor-pointer outline-none transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none"
              style={{
                left: W / 2 - activeCardWidth / 2,
                top: activeLift,
                width: activeCardWidth,
                height: activeCardHeight,
                transformOrigin: `50% ${activeCardHeight + activeRadius}px`,
                transform: `rotate(${angle}deg)`,
                opacity: mounted ? 1 : 0,
                zIndex: isHovered ? 50 : i,
              }}
            >
              <ProjectCard
                project={p}
                radius={cardRadius}
                active={isHovered}
                lift={activeLift}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function normalizeImageUrl(url) {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  const driveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveFileMatch) {
    return `https://lh3.googleusercontent.com/d/${driveFileMatch[1]}`;
  }
  const driveOpenMatch = trimmed.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveOpenMatch) {
    return `https://lh3.googleusercontent.com/d/${driveOpenMatch[1]}`;
  }
  const cloudinaryConsoleMatch = trimmed.match(
    /res-console\.cloudinary\.com\/([^/]+)\/thumbnails\/transform\/v1\/image\/upload\/[^/]+\/[^/]+\/([^/]+)/
  );
  if (cloudinaryConsoleMatch) {
    try {
      const publicId = atob(cloudinaryConsoleMatch[2]);
      if (publicId) {
        return `https://res.cloudinary.com/${cloudinaryConsoleMatch[1]}/image/upload/${publicId}`;
      }
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}

function ProjectCard({ project: p, radius, active, lift }) {
  const accent = p.accent ?? "#e7e5e4";
  const imageUrl = normalizeImageUrl(p.image);
  const hasLinks = Boolean(p.live?.trim() || p.code?.trim());

  return (
    <article
      className={`flex h-full w-full flex-col overflow-hidden border bg-white transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none ${active
        ? "border-neutral-300 shadow-2xl shadow-black/20"
        : "border-neutral-200 shadow-lg shadow-black/10"
        }`}
      style={{
        borderRadius: radius,
        transform: `translateY(${active ? -lift : 0}px)`,
      }}
    >
      {/* Top: the part that stays visible when the cards are stacked */}
      <div
        className="relative h-28 shrink-0 overflow-hidden"
        style={{ backgroundColor: accent }}
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt={p.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 text-left min-h-0">
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-neutral-900">
          {p.title}
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600">
          {p.description}
        </p>

        {p.tags?.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pb-1 max-h-14 overflow-hidden">
            {p.tags.map((t) => (
              <li
                key={t}
                className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        {/* Links only work on the open card so a stacked card can't be tapped by accident */}
        {hasLinks && (
          <div
            className={`shrink-0 flex gap-2 border-t border-neutral-100 pt-3 ${active ? "" : "pointer-events-none"
              }`}
          >
            {p.live?.trim() && (
              <a
                href={p.live.trim()}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 rounded-lg bg-neutral-900 px-3 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                View project
              </a>
            )}
            {p.code?.trim() && (
              <a
                href={p.code.trim()}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 rounded-lg border border-neutral-200 px-3 py-2 text-center text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
              >
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
