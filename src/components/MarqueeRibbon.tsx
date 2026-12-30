import React from 'react';

const ITEMS = [
  'Selected Works',
  'Case Studies',
  'Cinema & Documentary',
  'Prime-Time Television',
  'Motion Design',
  'Creative Direction',
];

export function MarqueeRibbon() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-zinc-800/80 bg-[#111114] py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-[0.18em] uppercase text-zinc-400">
        {repeated.map((label, idx) => (
          <React.Fragment key={`${label}-${idx}`}>
            <span className="whitespace-nowrap">{label}</span>
            <span className="text-[#E11D48]">·</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
