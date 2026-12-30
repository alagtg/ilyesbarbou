import React from 'react';
import type { FilmographyLaurel } from '../data/portfolioData';

export type LaurelDensity = 'default' | 'compact' | 'tight';

interface FestivalLaurelBadgeProps {
  laurel: FilmographyLaurel;
  variant?: 'screening' | 'card';
  density?: LaurelDensity;
}

function LaurelBranchWing({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 28 96"
      fill="none"
      aria-hidden="true"
      className={`${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Crisp compact golden olive stem */}
      <path
        d="M26 89C13 78 7 58 9 36C10 22 15 11 22 5"
        stroke="#c9a67e"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.95"
      />
      {/* Tip leaf */}
      <path d="M22 5C19 1 14 2 13 7C17 8 20 8 22 5Z" fill="#e2c39d" />
      {/* Balanced outer & inner olive leaves for sharp legibility at every size */}
      <path d="M18 12C12 8 7 10 7 16C11 18 15 16 18 12Z" fill="#b89166" />
      <path d="M18 14C22 13 24 17 22 22C18 21 17 17 18 14Z" fill="#e2c39d" />
      <path d="M13 23C7 20 3 23 4 29C9 30 12 27 13 23Z" fill="#b89166" />
      <path d="M14 25C19 24 22 28 20 33C16 32 14 29 14 25Z" fill="#e2c39d" />
      <path d="M10 35C4 33 1 37 2 43C7 43 10 40 10 35Z" fill="#b89166" />
      <path d="M11 37C16 37 19 41 17 46C13 45 11 41 11 37Z" fill="#e2c39d" />
      <path d="M9 48C3 47 1 52 2.5 58C7.5 57 10 53 9 48Z" fill="#b89166" />
      <path d="M10.5 50C15.5 50 18.5 54 16 59C12.5 58 10.5 54 10.5 50Z" fill="#e2c39d" />
      <path d="M11 61C5 61 2.5 66 5 72C9.5 70 12 66 11 61Z" fill="#b89166" />
      <path d="M12.5 63C17.5 63 20 67 18 72C14.5 71 12.5 67 12.5 63Z" fill="#e2c39d" />
      <path d="M15 73C9 74 7.5 79 10 84C14.5 81 16 77 15 73Z" fill="#b89166" />
      <path d="M16.5 74C21 74 23 78 21.5 83C17.5 82 16.5 78 16.5 74Z" fill="#e2c39d" />
      <path d="M20.5 81C15.5 83 14.5 88 18 91C21.5 88 22.5 84 20.5 81Z" fill="#b89166" />
    </svg>
  );
}

const SIZE_STYLES = {
  screening: {
    default: {
      box: 'min-h-[82px] min-w-[104px] max-w-[144px] flex-1 gap-0.5 px-1 py-1',
      builtInBox: 'min-h-[82px] min-w-[98px] max-w-[136px] flex-1 px-1 py-0.5',
      wing: 'h-[66px] w-[15px]',
      textWrap: 'px-0.5',
      award: 'text-[7px] leading-[1.16] tracking-[0.04em] [word-spacing:0.12em]',
      festival: 'text-[8.8px] leading-[1.12]',
      location: 'text-[6.8px] leading-[1.14] tracking-[0.03em]',
      logo: 'max-h-[34px]',
      builtInLogo: 'max-h-[50px]',
      fullLaurelLogo: 'max-h-[76px]',
      builtInAward: 'mt-1 text-[6.6px] leading-[1.14] [word-spacing:0.08em]',
    },
    compact: {
      box: 'min-h-[78px] min-w-[92px] max-w-[126px] flex-1 gap-[2px] px-0.5 py-1',
      builtInBox: 'min-h-[78px] min-w-[88px] max-w-[120px] flex-1 px-0.5 py-0.5',
      wing: 'h-[60px] w-[13px]',
      textWrap: 'px-[1px]',
      award: 'text-[6.4px] leading-[1.14] tracking-[0.035em] [word-spacing:0.12em]',
      festival: 'text-[7.8px] leading-[1.1]',
      location: 'text-[6.2px] leading-[1.12] tracking-[0.025em]',
      logo: 'max-h-[30px]',
      builtInLogo: 'max-h-[46px]',
      fullLaurelLogo: 'max-h-[70px]',
      builtInAward: 'mt-0.5 text-[6px] leading-[1.12] [word-spacing:0.08em]',
    },
    tight: {
      box: 'min-h-[74px] min-w-[88px] max-w-[116px] flex-1 gap-[2px] px-0.5 py-1',
      builtInBox: 'min-h-[74px] min-w-[84px] max-w-[116px] flex-1 px-0.5 py-0.5',
      wing: 'h-[56px] w-[12px]',
      textWrap: 'px-[1px]',
      award: 'text-[6.1px] leading-[1.14] tracking-[0.03em] [word-spacing:0.12em]',
      festival: 'text-[7.4px] leading-[1.09]',
      location: 'text-[6px] leading-[1.12] tracking-[0.025em]',
      logo: 'max-h-[28px]',
      builtInLogo: 'max-h-[42px]',
      fullLaurelLogo: 'max-h-[66px]',
      builtInAward: 'mt-0.5 text-[5.9px] leading-[1.12] [word-spacing:0.08em]',
    },
  },
  card: {
    default: {
      box: 'min-h-[74px] min-w-[100px] max-w-[136px] flex-1 gap-0.5 px-1 py-1',
      builtInBox: 'min-h-[74px] min-w-[96px] max-w-[128px] flex-1 px-0.5 py-0.5',
      wing: 'h-[58px] w-[13px]',
      textWrap: 'px-0.5',
      award: 'text-[6.5px] leading-[1.16] tracking-[0.035em] [word-spacing:0.14em]',
      festival: 'text-[8.2px] leading-[1.12]',
      location: 'text-[6.4px] leading-[1.14] tracking-[0.03em]',
      logo: 'max-h-[28px]',
      builtInLogo: 'max-h-[42px]',
      fullLaurelLogo: 'max-h-[68px]',
      builtInAward: 'mt-0.5 text-[6px] leading-[1.14] [word-spacing:0.08em]',
    },
    compact: {
      box: 'min-h-[66px] min-w-[82px] max-w-[102px] flex-1 gap-[1.5px] px-[2px] py-0.5',
      builtInBox: 'min-h-[66px] min-w-[80px] max-w-[100px] flex-1 px-[2px] py-0.5',
      wing: 'h-[52px] w-[10px]',
      textWrap: 'px-[1px]',
      award: 'text-[5.5px] leading-[1.12] tracking-[0.025em] [word-spacing:0.14em]',
      festival: 'text-[6.9px] leading-[1.09]',
      location: 'text-[5.5px] leading-[1.1] tracking-[0.02em]',
      logo: 'max-h-[24px]',
      builtInLogo: 'max-h-[38px]',
      fullLaurelLogo: 'max-h-[58px]',
      builtInAward: 'mt-0.5 text-[5.3px] leading-[1.1] [word-spacing:0.08em]',
    },
    tight: {
      box: 'min-h-[62px] min-w-[74px] max-w-[92px] flex-1 gap-[1px] px-[1px] py-0.5',
      builtInBox: 'min-h-[62px] min-w-[74px] max-w-[92px] flex-1 px-[1px] py-0.5',
      wing: 'h-[48px] w-[9px]',
      textWrap: 'px-[1px]',
      award: 'text-[5.2px] leading-[1.1] tracking-[0.02em] [word-spacing:0.14em]',
      festival: 'text-[6.3px] leading-[1.08]',
      location: 'text-[5.1px] leading-[1.08] tracking-[0.015em]',
      logo: 'max-h-[22px]',
      builtInLogo: 'max-h-[36px]',
      fullLaurelLogo: 'max-h-[54px]',
      builtInAward: 'mt-0.5 text-[5px] leading-[1.08] [word-spacing:0.08em]',
    },
  },
} as const;

export function FestivalLaurelBadge({
  laurel,
  variant = 'screening',
  density = 'default',
}: FestivalLaurelBadgeProps) {
  const s = SIZE_STYLES[variant][density];
  const labelText = [laurel.festival, laurel.award, laurel.location].filter(Boolean).join(' — ');

  if (laurel.logoSrc && laurel.hasBuiltInWreath) {
    return (
      <div
        data-testid={`laurel-badge-${laurel.id}`}
        title={labelText}
        className={`relative flex shrink-0 flex-col items-center justify-center text-center sm:shrink ${s.builtInBox}`}
      >
        <img
          src={laurel.logoSrc}
          alt={labelText}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full max-w-full object-contain brightness-105 contrast-105 ${
            laurel.hideCaption ? s.fullLaurelLogo : `w-auto ${s.builtInLogo}`
          }`}
        />
        {!laurel.hideCaption && (
          <span
            className={`block max-w-full font-bold uppercase tracking-[0.02em] text-[#e6caa4] text-balance ${s.builtInAward}`}
          >
            {laurel.award}
            {laurel.location ? ` · ${laurel.location}` : ''}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid={`laurel-badge-${laurel.id}`}
      title={labelText}
      className={`relative flex shrink-0 items-center justify-center sm:shrink ${s.box}`}
    >
      <LaurelBranchWing className={`shrink-0 ${s.wing}`} />

      <div className={`flex min-w-0 flex-1 flex-col items-center justify-center text-center ${s.textWrap}`}>
        <span className={`block w-full font-bold uppercase text-[#f3dfc4] text-balance ${s.award}`}>
          {laurel.award}
        </span>

        {laurel.logoSrc ? (
          <img
            src={laurel.logoSrc}
            alt={labelText}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`my-0.5 w-auto max-w-full object-contain brightness-105 ${s.logo}`}
          />
        ) : (
          <span
            className={`my-[1px] block w-full font-display font-bold tracking-tight text-[#f3dfc4] text-balance ${s.festival}`}
          >
            {laurel.festival}
          </span>
        )}

        {laurel.location && (
          <span
            className={`block w-full font-mono-tc font-semibold uppercase text-[#cfa97d] text-balance ${s.location}`}
          >
            {laurel.location}
          </span>
        )}
      </div>

      <LaurelBranchWing flip className={`shrink-0 ${s.wing}`} />
    </div>
  );
}
