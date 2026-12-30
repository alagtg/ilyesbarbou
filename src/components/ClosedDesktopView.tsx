import React, { useState } from 'react';
import {
  Camera,
  CirclePlay,
  FileText,
  Film,
  FolderOpen,
  Handshake,
  Home,
  Layers,
  Mail,
  Shirt,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DESKTOP_WALLPAPER_URL, PORTFOLIO_FOLDER_LABEL } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { translateSectionLabel } from '../utils/i18n';
import { PORTFOLIO_SECTION_ORDER, type PortfolioSection } from '../utils/timecode';

interface ClosedDesktopViewProps {
  onOpenSection?: (section: PortfolioSection) => void;
  onOpenPortfolio?: () => void;
}

const SECTION_FOLDER_ICONS: Record<
  PortfolioSection,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  home: Home,
  portfolio: CirclePlay,
  filmography: Film,
  overviews: FolderOpen,
  resume: FileText,
  'mobile-photography': Camera,
  'lass-se': Shirt,
  features: Layers,
  clients: Handshake,
  contact: Mail,
};

export function ClosedDesktopView({
  onOpenSection,
  onOpenPortfolio,
}: ClosedDesktopViewProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { language, copy } = useLanguage();
  const {
    content: { siteSettings },
  } = usePortfolioContent();
  const [wallpaperFailed, setWallpaperFailed] = useState(false);

  const handleOpenFolder = (section: PortfolioSection) => {
    if (onOpenSection) {
      onOpenSection(section);
    } else if (section === 'home' && onOpenPortfolio) {
      onOpenPortfolio();
    }
  };

  return (
    <motion.div
      data-testid="closed-desktop-view"
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col overflow-y-auto overflow-x-hidden bg-black select-none"
    >
      {/* Full-viewport Lass desktop background */}
      {!wallpaperFailed ? (
        <img
          src={siteSettings.wallpaperUrl || DESKTOP_WALLPAPER_URL}
          alt={copy.closedDesktop.wallpaperAlt}
          referrerPolicy="no-referrer"
          onError={() => setWallpaperFailed(true)}
          className="pointer-events-none fixed inset-0 h-full w-full object-contain"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-black"
        >
          <span className="font-display text-4xl italic tracking-wide text-[#ba956e]">Lass</span>
          <span className="absolute bottom-8 text-xs tracking-wider text-[#ba956e]/90">
            www.ilyesbarbou.com
          </span>
        </div>
      )}

      {/* Desktop Folder Shortcuts — Arranged in neat OS columns so centered "Lass" and bottom URL remain clear */}
      <div className="relative z-10 p-3 pt-4 pb-16 sm:p-6 md:p-8 lg:p-10">
        <div
          data-testid="desktop-folders-grid"
          className="grid grid-cols-3 gap-x-2 gap-y-2.5 sm:grid-cols-4 sm:gap-3 md:w-fit md:grid-flow-col md:grid-cols-none md:grid-rows-5 md:gap-x-4 md:gap-y-2.5"
        >
          {PORTFOLIO_SECTION_ORDER.map((sectionId) => {
            const label =
              sectionId === 'home'
                ? PORTFOLIO_FOLDER_LABEL
                : translateSectionLabel(sectionId, language);
            const FolderEmblemIcon = SECTION_FOLDER_ICONS[sectionId];
            const gradientId = `folderGoldGrad-${sectionId}`;

            return (
              <button
                key={sectionId}
                type="button"
                onClick={() => handleOpenFolder(sectionId)}
                data-testid={
                  sectionId === 'home'
                    ? 'desktop-portfolio-folder'
                    : `desktop-folder-${sectionId}`
                }
                aria-label={`${copy.closedDesktop.openFolderPrefix} ${label}`}
                className="group inline-flex w-full max-w-[132px] flex-col items-center gap-1.5 rounded-xl p-1.5 text-center transition-colors hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ba956e] md:w-[116px] md:gap-2 md:p-2"
              >
                <span className="relative block transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-active:scale-[0.98]">
                  <svg
                    viewBox="0 0 76 62"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="h-[44px] w-[54px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.85)] sm:h-[50px] sm:w-[62px] md:h-[54px] md:w-[66px]"
                  >
                    <path
                      d="M4 9.5C4 5.91015 6.91015 3 10.5 3H25.1C27.25 3 29.26 4.06 30.48 5.83L33.4 10.07C34.15 11.16 35.39 11.8 36.71 11.8H65.5C69.0899 11.8 72 14.7101 72 18.3V52.5C72 56.0899 69.0899 59 65.5 59H10.5C6.91015 59 4 56.0899 4 52.5V9.5Z"
                      fill="#8B6C4C"
                    />
                    <rect
                      x="10"
                      y="13.5"
                      width="56"
                      height="16"
                      rx="2.5"
                      fill="#EAECEF"
                      fillOpacity="0.92"
                    />
                    <path
                      d="M4 21.5C4 18.4624 6.46243 16 9.5 16H66.5C69.5376 16 72 18.4624 72 21.5V52.5C72 56.0899 69.0899 59 65.5 59H10.5C6.91015 59 4 56.0899 4 52.5V21.5Z"
                      fill={`url(#${gradientId})`}
                    />
                    <path
                      d="M9.5 16.5H66.5C69.2614 16.5 71.5 18.7386 71.5 21.5V22.2C71.5 19.7147 69.2614 17.7 66.5 17.7H9.5C6.73858 17.7 4.5 19.7147 4.5 22.2V21.5C4.5 18.7386 6.73858 16.5 9.5 16.5Z"
                      fill="#E3C39E"
                      fillOpacity="0.55"
                    />
                    <defs>
                      <linearGradient
                        id={gradientId}
                        x1="38"
                        y1="16"
                        x2="38"
                        y2="59"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#CCA67E" />
                        <stop offset="0.55" stopColor="#BA956E" />
                        <stop offset="1" stopColor="#9A7853" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <FolderEmblemIcon
                    className="pointer-events-none absolute top-[57%] left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-[#181A1E]/50 md:h-[18px] md:w-[18px]"
                    aria-hidden={true}
                  />
                </span>

                <span className="max-w-full rounded px-1.5 py-0.5 text-[11px] leading-tight font-medium tracking-tight text-[#f4f5f6] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] transition-colors group-hover:bg-[#ba956e]/25 group-hover:text-white group-focus-visible:bg-[#ba956e] group-focus-visible:text-[#121417] md:text-xs">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
