import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Check,
  Compass,
  Eye,
  Film,
  Handshake,
  Landmark,
  LayoutGrid,
  MoreVertical,
  Palette,
  Shirt,
  Sparkles,
  Trophy,
  Tv,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { groupMerchByRack } from '../utils/timecode';
import {
  translateClientGroupName,
  translateMerchFilterLabel,
  translateMerchType,
} from '../utils/i18n';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { sanitizeMediaUrl, sanitizeSafeUrl } from '../utils/security';

type MerchFilter = 'All' | 'Sweatshirt' | 'T-Shirt';

function SweatshirtIcon({
  className,
  'aria-hidden': ariaHidden = true,
}: {
  className?: string;
  'aria-hidden'?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M9.5 4a2.5 2.5 0 0 0 5 0l4.5 1.8a2 2 0 0 1 1.1 1.4L22 16l-3.2.8L17 10.5V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9.5L5.2 16.8 2 16l1.9-8.8A2 2 0 0 1 5 5.8L9.5 4Z" />
      <path d="M7.5 18h9" />
    </svg>
  );
}

const MERCH_FILTER_ICONS: Record<
  MerchFilter,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  All: LayoutGrid,
  Sweatshirt: SweatshirtIcon,
  'T-Shirt': Shirt,
};

const CLIENT_GROUP_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  All: LayoutGrid,
  'Club Africain': Trophy,
  'Iris Production': Film,
  'Ministry of Culture': Landmark,
  'Brika Agency': Sparkles,
  'Ocean Studio': Compass,
  'Art’Coolique Studios': Palette,
  'Pulse Prod': Tv,
  Other: Handshake,
};

function GarmentRailClamp({ isHovered }: { isHovered?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 flex flex-col items-center select-none"
    >
      {/* Brass clamping collar locked onto the horizontal rail */}
      <div
        className={`h-3.5 w-4 rounded-sm border transition-colors duration-300 ${
          isHovered
            ? 'border-[#f1d8b8] bg-gradient-to-b from-[#e8cca8] to-[#8e6e48] shadow-[0_0_10px_rgba(186,149,110,0.45)]'
            : 'border-[#e3c6a4]/70 bg-gradient-to-b from-[#d9ba94] to-[#7c6143] shadow-sm'
        }`}
      />
    </div>
  );
}

function GarmentHanger({ isHovered }: { isHovered?: boolean }) {
  const gradId = useId();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 -mt-1 flex w-full flex-col items-center select-none"
    >
      {/* Hook + Contoured Walnut & Brass Coat Hanger */}
      <svg
        width="184"
        height="56"
        viewBox="0 0 184 56"
        fill="none"
        className="h-[50px] w-[170px] sm:w-[184px]"
      >
        <defs>
          <linearGradient id={gradId} x1="16" y1="20" x2="168" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3c2d22" />
            <stop offset="50%" stopColor="#261d17" />
            <stop offset="100%" stopColor="#1b1511" />
          </linearGradient>
        </defs>
        {/* Neck hook */}
        <path
          d="M92 2C92 0.9 93.2 0 94.8 0C97.2 0 99 1.8 99 4.2C99 6.8 96.2 8.2 93.6 9.6C92.5 10.2 92 11 92 12.2V17"
          stroke={isHovered ? '#e5c59e' : '#ba956e'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Sculpted Walnut Shoulders */}
        <path
          d="M92 15.5L14 43.5C10.5 44.8 11.4 50 15.1 50H168.9C172.6 50 173.5 44.8 170 43.5L92 15.5Z"
          fill={`url(#${gradId})`}
          stroke={isHovered ? '#d7b38b' : '#ba956e'}
          strokeOpacity={isHovered ? 0.92 : 0.65}
          strokeWidth="1.5"
        />
        {/* Shoulder support notches */}
        <path d="M28 40L32 42" stroke="#ba956e" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M156 40L152 42" stroke="#ba956e" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        {/* Inner trouser/support strut */}
        <line
          x1="28"
          y1="45"
          x2="156"
          y2="45"
          stroke="#ba956e"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        {/* Brass collar rivets & hanging loop */}
        <circle cx="92" cy="18" r="2.3" fill={isHovered ? '#f0d3ae' : '#ba956e'} />
        <path
          d="M84 50V54M100 50V54"
          stroke="#ba956e"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function MerchClientsSection({
  mode = 'all',
}: {
  mode?: 'all' | 'lass-se' | 'clients';
}) {
  const prefersReduced = Boolean(useReducedMotion());
  const { language, copy } = useLanguage();
  const {
    content: { merch: localizedMerch, clientGroups: localizedClientGroups },
  } = usePortfolioContent();
  const [selectedClientGroup, setSelectedClientGroup] = useState<string>('All');
  const [merchFilter, setMerchFilter] = useState<MerchFilter>('All');
  const [activeGarmentKey, setActiveGarmentKey] = useState<string | null>(null);
  const [hoveredGarmentKey, setHoveredGarmentKey] = useState<string | null>(null);
  const [isClientsKebabOpen, setIsClientsKebabOpen] = useState<boolean>(false);
  const clientsKebabRef = useRef<HTMLDivElement | null>(null);

  const showLass = mode === 'all' || mode === 'lass-se';
  const showClients = mode === 'all' || mode === 'clients';

  const activeGarment = useMemo(
    () =>
      localizedMerch.find(
        (item, idx) => `${item.name}::${item.image}::${idx}` === activeGarmentKey || `${item.name}::${item.image}` === activeGarmentKey
      ) ?? null,
    [localizedMerch, activeGarmentKey]
  );

  const garmentRacks = useMemo(
    () => groupMerchByRack(localizedMerch, merchFilter, language),
    [localizedMerch, merchFilter, language]
  );

  const visibleGroups =
    selectedClientGroup === 'All'
      ? localizedClientGroups
      : localizedClientGroups.filter((g) => g.name === selectedClientGroup);

  const ActiveClientGroupIcon = CLIENT_GROUP_ICONS[selectedClientGroup] ?? LayoutGrid;

  useEffect(() => {
    if (!isClientsKebabOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        clientsKebabRef.current &&
        !clientsKebabRef.current.contains(event.target as Node)
      ) {
        setIsClientsKebabOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsClientsKebabOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isClientsKebabOpen]);

  useEffect(() => {
    if (!activeGarment) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGarmentKey(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeGarment]);

  return (
    <>
      {/* Wear Design — Lass' Special Edition (Porte-vêtements / Garment Rack) */}
      {showLass && (
        <section id="lass-se" className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
            {/* Rack Filter Tabs */}
            <div
              className="flex flex-wrap items-center justify-between gap-4"
              role="tablist"
              aria-label={copy.lassSe.filterGarmentsAria}
            >
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'Sweatshirt', 'T-Shirt'] as MerchFilter[]).map((type) => {
                  const active = merchFilter === type;
                  const label = translateMerchFilterLabel(type, language);
                  const GarmentIcon = MERCH_FILTER_ICONS[type];
                  return (
                    <button
                      key={type}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`lass-filter-${type}`}
                      onClick={() => setMerchFilter(type)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'bg-[#ba956e] text-[#121417]'
                          : 'border border-[#2f343b] bg-[#1a1d21] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                      }`}
                    >
                      <GarmentIcon
                        className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#121417]' : 'text-[#ba956e]'}`}
                        aria-hidden={true}
                      />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Garment Racks (Porte-vêtements) */}
            <div className="mt-5 space-y-10 sm:mt-7 sm:space-y-14">
              {garmentRacks.map((rack) => (
                <div
                  key={rack.id}
                  data-testid={rack.id}
                  className="relative px-0 sm:px-6"
                >
                  {/* Rack Header Meta */}
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="font-mono-tc text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                      {rack.label}
                    </span>
                    <span className="font-mono-tc text-xs text-[#878e99]">
                      {rack.items.length} {copy.lassSe.piecesUnit}
                    </span>
                  </div>

                  {/* Outer Steel & Brass Stand Frame */}
                  <div className="relative pt-1 pb-5">
                    {/* Left Vertical Upright Post */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-1 left-0 hidden w-1.5 rounded-full bg-gradient-to-r from-[#5a5045] via-[#ba956e]/70 to-[#2d3138] sm:block"
                    />
                    {/* Right Vertical Upright Post */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 bottom-1 hidden w-1.5 rounded-full bg-gradient-to-r from-[#2d3138] via-[#ba956e]/70 to-[#5a5045] sm:block"
                    />

                    {/* Continuous Top Horizontal Hanging Bar (La barre du porte-vêtements) */}
                    <div
                      aria-hidden="true"
                      className="relative z-10 mx-auto h-3 w-full rounded-full border border-[#e3c6a4]/35 bg-gradient-to-b from-[#d9ba94] via-[#ba956e] to-[#5e472f] shadow-[0_6px_16px_rgba(0,0,0,0.6)]"
                    >
                      <span className="absolute top-0.5 right-4 left-4 h-[1px] rounded-full bg-white/40" />
                    </div>

                    {/* Hanging Garments Grid */}
                    <div className="relative z-0 -mt-1.5 grid grid-cols-1 gap-5 px-0 sm:grid-cols-3 sm:gap-5 sm:px-5 lg:gap-7">
                      {rack.items.map((item, idx) => {
                        const itemKey = `${item.name}::${item.image}`;
                        const isHovered = hoveredGarmentKey === itemKey;
                        const swayDirection = idx % 2 === 0 ? -1 : 1;
                        const garmentTypeLabel = translateMerchType(item.type, language);
                        return (
                          <div
                            key={`${itemKey}-${idx}`}
                            onMouseEnter={() => setHoveredGarmentKey(itemKey)}
                            onMouseLeave={() => setHoveredGarmentKey(null)}
                            onFocus={() => setHoveredGarmentKey(itemKey)}
                            onBlur={() => setHoveredGarmentKey(null)}
                            className="group flex flex-col items-center"
                          >
                            {/* Rail clamp anchored firmly onto the horizontal bar */}
                            <GarmentRailClamp isHovered={isHovered} />

                            {/* Coupled Hanger + Garment Pendulum Assembly */}
                            <motion.div
                              initial={
                                prefersReduced
                                  ? false
                                  : { opacity: 0, y: 12, rotate: swayDirection * 2.2 }
                              }
                              whileInView={
                                prefersReduced
                                  ? { opacity: 1 }
                                  : {
                                      opacity: 1,
                                      y: isHovered ? -3 : 0,
                                      rotate: isHovered ? swayDirection * 2.4 : 0,
                                    }
                              }
                              viewport={{ once: true, amount: 0.15 }}
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : {
                                      opacity: { duration: 0.35, delay: idx * 0.06 },
                                      y: { type: 'spring', stiffness: 260, damping: 18 },
                                      rotate: {
                                        type: 'spring',
                                        stiffness: 180,
                                        damping: 12,
                                        mass: 0.9,
                                      },
                                    }
                              }
                              style={{ transformOrigin: '50% 4px' }}
                              className="flex w-full flex-1 flex-col items-center"
                            >
                              {/* Contoured Walnut Hanger */}
                              <GarmentHanger isHovered={isHovered} />

                              {/* Suspended Garment Card trailing the hanger slightly with fabric inertia */}
                              <motion.button
                                type="button"
                                onClick={() => setActiveGarmentKey(itemKey)}
                                aria-label={`${copy.lassSe.inspectPrefix} ${item.name} (${garmentTypeLabel}) ${copy.lassSe.inspectSuffix}`}
                                animate={
                                  prefersReduced
                                    ? undefined
                                    : {
                                        rotate: isHovered ? -swayDirection * 0.9 : 0,
                                        y: isHovered ? 2 : 0,
                                      }
                                }
                                transition={
                                  prefersReduced
                                    ? { duration: 0 }
                                    : {
                                        type: 'spring',
                                        stiffness: 150,
                                        damping: 12,
                                        delay: isHovered ? 0.025 : 0,
                                      }
                                }
                                style={{ transformOrigin: '50% 0%' }}
                                className="-mt-1 flex w-full flex-1 flex-col overflow-hidden rounded-b-xl rounded-t-md border border-[#323741] bg-[#191c20] text-left shadow-[0_18px_28px_-14px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#ba956e] group-hover:shadow-[0_26px_38px_-14px_rgba(0,0,0,0.95)] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                              >
                                {/* Small Neck Collar Label */}
                                <div className="flex w-full items-center justify-between border-b border-[#2b2f37] bg-[#141619] px-3.5 py-2 sm:px-4">
                                  <span className="font-mono-tc text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                                    {garmentTypeLabel}
                                  </span>
                                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#9da5b1] transition-colors group-hover:text-white">
                                    <Eye className="h-3 w-3" aria-hidden="true" />
                                    <span>{copy.lassSe.inspect}</span>
                                  </span>
                                </div>

                                {/* Garment Artwork */}
                                <div
                                  className="relative aspect-[4/3] w-full overflow-hidden"
                                  style={{
                                    background: `linear-gradient(135deg, hsl(${item.hue}, 32%, 22%), hsl(${
                                      (item.hue + 40) % 360
                                    }, 36%, 12%))`,
                                  }}
                                >
                                  <img
                                    src={sanitizeMediaUrl(item.image) ?? undefined}
                                    alt={item.name}
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                </div>

                                {/* Hanging Hem Info & Story */}
                                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                                  <div>
                                    <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#ba956e] sm:text-xl">
                                      {item.name}
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-[#9da5b1] sm:text-sm">
                                      {item.story}
                                    </p>
                                  </div>
                                </div>
                              </motion.button>
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Floor Shoe / Stand Cross-Bar */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none mt-6 hidden items-center justify-between sm:flex"
                    >
                      <span className="h-2.5 w-8 rounded-full bg-[#3a404a]" />
                      <span className="h-1 flex-1 bg-gradient-to-r from-[#3a404a] via-[#2b2f37] to-[#3a404a]" />
                      <span className="h-2.5 w-8 rounded-full bg-[#3a404a]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Garment Lookbook Modal */}
      {(() => {
        const garmentModalTree = (
          <AnimatePresence>
            {activeGarment && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="garment-modal-title"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveGarmentKey(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="my-auto w-full max-w-[820px] overflow-hidden rounded-2xl border border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#2d323a] bg-[#16181c] px-4 py-3 sm:px-5 sm:py-3.5">
                <span className="font-mono-tc text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                  Lass’ Special Edition · {translateMerchType(activeGarment.type, language)}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGarmentKey(null)}
                  aria-label={copy.lassSe.closeLookbookAria}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#3a404a] bg-[#212428] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.lassSe.closeButton}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-[1.25fr_1fr] md:gap-6 md:p-7">
                <div className="overflow-hidden rounded-xl border border-[#2f343b] bg-[#141619]">
                  <img
                    src={sanitizeMediaUrl(activeGarment.image) ?? undefined}
                    alt={activeGarment.name}
                    decoding="async"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between space-y-4">
                  <div>
                    <p className="font-mono-tc text-xs uppercase tracking-[0.16em] text-[#ba956e]">
                      {translateMerchType(activeGarment.type, language)}
                    </p>
                    <h3
                      id="garment-modal-title"
                      className="mt-1 font-display text-2xl font-bold text-white md:text-3xl"
                    >
                      {activeGarment.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#c4cfde] md:text-base">
                      {activeGarment.story}
                    </p>
                  </div>

                  <div className="border-t border-[#2d323a] pt-4 text-xs text-[#9da5b1]">
                    {copy.lassSe.lookbookFooter}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>
        );
        return typeof document !== 'undefined'
          ? createPortal(garmentModalTree, document.body)
          : garmentModalTree;
      })()}

      {/* Trusted By — Clients & Partners with Logos */}
      {showClients && (
        <section id="clients" className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                {copy.clients.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                {copy.clients.heading}
              </h2>
            </div>

            {/* Mobile & Tablet Kebab Menu: Choose Partner Group */}
            <div ref={clientsKebabRef} className="relative mt-5 w-full sm:mt-8 sm:w-72 lg:hidden">
              <button
                type="button"
                onClick={() => setIsClientsKebabOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={isClientsKebabOpen}
                aria-controls="clients-group-kebab-menu"
                data-testid="clients-kebab-trigger"
                className={`inline-flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] ${
                  isClientsKebabOpen
                    ? 'border-[#ba956e] bg-[#1a1d21] text-white'
                    : 'border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] hover:border-[#ba956e]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <ActiveClientGroupIcon
                    className="h-4 w-4 shrink-0 text-[#ba956e]"
                    aria-hidden={true}
                  />
                  <span className="truncate">{copy.clients.choosePartnerGroup}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="max-w-[110px] truncate text-[#ba956e]">
                    {translateClientGroupName(selectedClientGroup, language)}
                  </span>
                  <MoreVertical className="h-4 w-4 text-[#9da5b1]" aria-hidden={true} />
                </span>
              </button>

              <AnimatePresence>
                {isClientsKebabOpen && (
                  <motion.div
                    id="clients-group-kebab-menu"
                    role="menu"
                    aria-label={copy.clients.choosePartnerGroup}
                    data-testid="clients-kebab-menu"
                    initial={prefersReduced ? false : { opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 left-0 top-full z-30 mt-2 max-h-[65vh] overflow-y-auto rounded-xl border border-[#2f343b] bg-[#1a1d21] p-1.5 shadow-2xl"
                  >
                    {['All', ...localizedClientGroups.map((g) => g.name)].map((groupName) => {
                      const active = selectedClientGroup === groupName;
                      const GroupIcon = CLIENT_GROUP_ICONS[groupName] ?? Handshake;
                      const groupLabel = translateClientGroupName(groupName, language);
                      return (
                        <button
                          key={groupName}
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          data-testid={`clients-kebab-item-${groupName}`}
                          onClick={() => {
                            setSelectedClientGroup(groupName);
                            setIsClientsKebabOpen(false);
                          }}
                          className={`flex min-h-[42px] w-full items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#ba956e] text-[#121417]'
                              : 'text-[#c4cfde] hover:bg-[#2a2e35] hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <GroupIcon
                              className={`h-3.5 w-3.5 shrink-0 ${
                                active ? 'text-[#121417]' : 'text-[#ba956e]'
                              }`}
                              aria-hidden={true}
                            />
                            <span>{groupLabel}</span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Client Group Filter Tabs */}
            <div
              className="mt-8 hidden flex-wrap items-center gap-2 lg:flex"
              role="tablist"
              aria-label={copy.clients.filterPartnerAria}
            >
              {['All', ...localizedClientGroups.map((g) => g.name)].map((groupName) => {
                const active = selectedClientGroup === groupName;
                const GroupIcon = CLIENT_GROUP_ICONS[groupName] ?? Handshake;
                const groupLabel = translateClientGroupName(groupName, language);
                return (
                  <button
                    key={groupName}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`clients-tab-${groupName}`}
                    onClick={() => setSelectedClientGroup(groupName)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#ba956e] text-[#121417]'
                        : 'border border-[#2f343b] bg-[#1a1d21] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                    }`}
                  >
                    <GroupIcon
                      className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#121417]' : 'text-[#ba956e]'}`}
                      aria-hidden={true}
                    />
                    <span>{groupLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Client Group Cards with Real Partner Logos */}
            <div className="mt-5 space-y-4 sm:mt-10 sm:space-y-6">
              {visibleGroups.map((group) => {
                const groupDisplayTitle = translateClientGroupName(group.name, language);
                return (
                <div
                  key={group.name}
                  className="rounded-xl border border-[#2d323a] bg-[#1c1f23] p-4 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-2 border-b border-[#2b2f36] pb-3 sm:flex-row sm:items-center sm:pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                        {sanitizeSafeUrl(group.url) ? (
                          <a
                            href={sanitizeSafeUrl(group.url)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#ba956e]"
                          >
                            <span>{groupDisplayTitle}</span>
                            <ArrowUpRight className="h-4 w-4 text-[#ba956e]" aria-hidden="true" />
                          </a>
                        ) : (
                          groupDisplayTitle
                        )}
                      </h3>
                      <p className="mt-1 text-xs text-[#9da5b1]">
                        {group.partners.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
                    {group.logos.map((logo) => (
                      <div
                        key={logo.id}
                        className="flex h-20 items-center justify-center rounded-lg border border-[#2a2e35] bg-[#141619] p-3 transition-colors hover:border-[#ba956e]/50 sm:h-24 sm:p-4"
                        title={logo.name}
                      >
                        <img
                          src={sanitizeMediaUrl(logo.src) ?? undefined}
                          alt={logo.name}
                          loading="lazy"
                          decoding="async"
                          className="max-h-14 w-auto object-contain opacity-90 mix-blend-lighten transition-opacity hover:opacity-100"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
