import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PHOTO_BLUR_PLACEHOLDERS } from '../data/photoPlaceholders';
import type { PhotoAlbumImage } from '../data/portfolioData';
import {
  findSelectedPhotoAlbum,
  formatPhotoFrameLabel,
  resolvePhotoPlaceholderSrc,
  resolvePolaroidAlbumSelection,
  stepCyclicIndex,
} from '../utils/timecode';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { LazyImage } from './LazyImage';

const PhotoCard = React.memo(function PhotoCard({
  photo,
  index,
  total,
  viewPhotoPrefix,
  prefersReduced,
  onOpen,
}: {
  photo: PhotoAlbumImage;
  index: number;
  total: number;
  viewPhotoPrefix: string;
  prefersReduced: boolean;
  onOpen: (idx: number) => void;
}) {
  const [hasError, setHasError] = useState(false);
  const frameLabel = formatPhotoFrameLabel(index, total);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.34,
        delay: prefersReduced ? 0 : Math.min(index * 0.035, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="mb-3.5 break-inside-avoid sm:mb-5"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        data-cursor="media"
        data-testid={`photo-card-${photo.id}`}
        aria-label={`${viewPhotoPrefix} ${frameLabel}`}
        className="group relative block w-full overflow-hidden rounded-xl border border-[#2f343b] bg-[#16181c] text-left transition-colors duration-200 hover:border-[#ba956e]/70 focus-visible:outline-2 focus-visible:outline-[#ba956e]"
      >
        <div
          data-protected-photo="true"
          className="relative w-full overflow-hidden bg-[#121417] select-none"
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
        >
          {hasError ? (
            <div className="flex h-full w-full items-center justify-center p-6 text-[#9da5b1]">
              <ImageIcon className="h-7 w-7 text-[#ba956e]/70" aria-hidden="true" />
            </div>
          ) : (
            <LazyImage
              src={photo.src}
              placeholderSrc={resolvePhotoPlaceholderSrc(PHOTO_BLUR_PLACEHOLDERS, photo.src)}
              alt={photo.alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="h-full w-full object-cover duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
          <span
            aria-hidden="true"
            data-photo-shield="true"
            className="absolute inset-0 z-10 select-none"
          />

          <span className="pointer-events-none absolute right-3 bottom-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.div>
  );
});

export function MobilePhotographySection() {
  const prefersReduced = Boolean(useReducedMotion());
  const { copy } = useLanguage();
  const {
    content: { albums: localizedAlbums },
  } = usePortfolioContent();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeAlbum = findSelectedPhotoAlbum(localizedAlbums, selectedAlbumId);
  const photos = activeAlbum?.photos ?? [];
  const activePhoto =
    lightboxIndex !== null && photos[lightboxIndex] ? photos[lightboxIndex] : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const openLightbox = useCallback((idx: number) => setLightboxIndex(idx), []);

  const stepPhoto = useCallback(
    (delta: number) => {
      if (photos.length === 0) return;
      setLightboxIndex((prev) =>
        prev === null ? 0 : stepCyclicIndex(prev, delta, photos.length)
      );
    },
    [photos.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        stepPhoto(1);
      } else if (event.key === 'ArrowLeft') {
        stepPhoto(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeLightbox, lightboxIndex, stepPhoto]);

  return (
    <section
      id="mobile-photography"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="select-none border-b border-[#2c3037] bg-[#212428] pt-6 pb-14 sm:pt-8 sm:pb-16 md:pt-12 md:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Polaroid Album Switcher: 2 per row on mobile, balanced centered rows (4 + 3) on desktop */}
        <div
          role="tablist"
          aria-label={copy.photography.albumsAria}
          data-testid="photography-album-list"
          className="grid grid-cols-2 items-start gap-3 sm:flex sm:flex-wrap sm:justify-center sm:gap-7"
        >
          {localizedAlbums.map((album, idx) => {
            const isSelected = activeAlbum !== null && album.id === activeAlbum.id;
            const tiltClass = prefersReduced
              ? ''
              : isSelected
                ? 'rotate-0 -translate-y-1.5 scale-[1.02] hover:scale-[1.045]'
                : idx % 2 === 0
                  ? '-rotate-2 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.04]'
                  : 'rotate-2 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.04]';

            return (
              <button
                key={album.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`album-tab-${album.id}`}
                onClick={() => {
                  const next = resolvePolaroidAlbumSelection(localizedAlbums, album.id);
                  setSelectedAlbumId(next.selectedAlbumId);
                  setLightboxIndex(next.initialFrameIndex);
                }}
                className={`group relative flex w-full flex-col rounded-[4px] bg-[#f4f1ea] p-2 pb-3 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-[#ba956e] sm:w-[228px] sm:shrink-0 sm:p-3 sm:pb-4 ${tiltClass} ${
                  isSelected
                    ? 'z-10 ring-2 ring-[#ba956e] opacity-100 shadow-[0_22px_44px_rgba(0,0,0,0.68)] hover:shadow-[0_26px_52px_rgba(0,0,0,0.75)]'
                    : 'opacity-90 shadow-[0_12px_26px_rgba(0,0,0,0.45)] hover:z-10 hover:opacity-100 hover:shadow-[0_24px_46px_rgba(0,0,0,0.72)]'
                }`}
              >
                <div
                  data-protected-photo="true"
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#121417] ring-1 ring-black/15 select-none"
                >
                  <LazyImage
                    src={album.coverImage}
                    placeholderSrc={resolvePhotoPlaceholderSrc(
                      PHOTO_BLUR_PLACEHOLDERS,
                      album.coverImage
                    )}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    data-photo-shield="true"
                    className="absolute inset-0 z-10 select-none"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between gap-1 px-0.5">
                  <span className="truncate font-display text-[11.5px] font-bold tracking-[-0.02em] text-[#16181c] sm:text-[15px] sm:tracking-tight">
                    {album.title}
                  </span>
                  <span className="shrink-0 font-mono-tc text-[10px] font-semibold tabular-nums text-[#5b564e]">
                    {album.photos.length}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`mt-2 block h-[2px] w-full rounded-full transition-colors duration-200 ${
                    isSelected ? 'bg-[#ba956e]' : 'bg-black/10 group-hover:bg-[#ba956e]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Pure Photography Masonry Grid (hidden until a Polaroid album is selected) */}
        {activeAlbum && (
          <div className="mt-6 border-t border-[#2c3037] pt-6 sm:mt-8 sm:pt-8">
            {photos.length > 0 ? (
              <div
                key={activeAlbum.id}
                data-testid="photography-gallery-grid"
                className="columns-1 gap-5 sm:columns-2 lg:columns-3"
              >
                {photos.map((photo, idx) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    index={idx}
                    total={photos.length}
                    viewPhotoPrefix={copy.photography.viewPhotoPrefix}
                    prefersReduced={prefersReduced}
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#2f343b] bg-[#1a1d21] p-6 text-center sm:p-10">
                <p className="text-sm text-[#9da5b1]">{copy.photography.emptyAlbum}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Minimal Centered Fullscreen Photo Lightbox Modal */}
      {(() => {
        const lightboxTree = (
          <AnimatePresence>
            {activeAlbum && activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeAlbum.title} — ${formatPhotoFrameLabel(lightboxIndex, photos.length)}`}
            data-testid="photo-lightbox"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
            onClick={closeLightbox}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md select-none sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              data-testid="lightbox-close"
              aria-label={copy.photography.closeViewerAria}
              className="fixed top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#181b20]/85 text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e] focus-visible:outline-2 focus-visible:outline-[#ba956e] sm:top-6 sm:right-6"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[1120px] flex-col items-center justify-center"
            >
              <div className="order-1 flex w-full items-center justify-center sm:px-16">
                <div
                  data-protected-photo="true"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  style={{
                    aspectRatio: `${activePhoto.width} / ${activePhoto.height}`,
                    width: `min(100%, calc(var(--lb-max-h) * ${activePhoto.width / activePhoto.height}))`,
                  }}
                  className="relative inline-flex max-h-[76dvh] items-center justify-center overflow-hidden rounded-md bg-[#121417] shadow-[0_28px_70px_rgba(0,0,0,0.85)] ring-1 ring-white/12 select-none [--lb-max-h:76dvh] sm:max-h-[82dvh] sm:[--lb-max-h:82dvh]"
                >
                  <LazyImage
                    key={activePhoto.id}
                    src={activePhoto.src}
                    placeholderSrc={resolvePhotoPlaceholderSrc(
                      PHOTO_BLUR_PLACEHOLDERS,
                      activePhoto.src
                    )}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                  <div
                    aria-hidden="true"
                    data-photo-shield="true"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    className="absolute inset-0 z-10 select-none"
                  />
                </div>
              </div>

              <div className="order-2 mt-4 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => stepPhoto(-1)}
                  data-testid="lightbox-prev"
                  aria-label={copy.photography.prevPhotoAria}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#181b20]/85 text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e] focus-visible:outline-2 focus-visible:outline-[#ba956e] sm:absolute sm:top-1/2 sm:left-0 sm:h-11 sm:w-11 sm:-translate-y-1/2"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <span
                  data-testid="lightbox-counter"
                  className="font-mono-tc text-xs tracking-[0.18em] text-[#c4cfde] tabular-nums"
                >
                  {formatPhotoFrameLabel(lightboxIndex, photos.length)}
                </span>

                <button
                  type="button"
                  onClick={() => stepPhoto(1)}
                  data-testid="lightbox-next"
                  aria-label={copy.photography.nextPhotoAria}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#181b20]/85 text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e] focus-visible:outline-2 focus-visible:outline-[#ba956e] sm:absolute sm:top-1/2 sm:right-0 sm:h-11 sm:w-11 sm:-translate-y-1/2"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
          </AnimatePresence>
        );
        return typeof document !== 'undefined'
          ? createPortal(lightboxTree, document.body)
          : lightboxTree;
      })()}
    </section>
  );
}
