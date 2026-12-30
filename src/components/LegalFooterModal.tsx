import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  getLegalDocument,
  getLegalLinks,
  type LegalDocumentId,
} from '../utils/timecode';
import { ScrollProgressBar, useContainerScrollProgress } from './ScrollProgressBar';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { sanitizeSafeUrl } from '../utils/security';

function renderEmphasisText(input: string): React.ReactNode {
  const parts = input.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface DesktopLegalFooterProps {
  onOpenLegal: (id: LegalDocumentId) => void;
}

export function DesktopLegalFooter({ onOpenLegal }: DesktopLegalFooterProps) {
  const { language, copy } = useLanguage();
  const {
    content: { siteSettings },
  } = usePortfolioContent();
  const legalLinks = getLegalLinks(language);

  return (
    <footer
      data-testid="desktop-legal-footer"
      className="border-t border-[#2c3037] bg-[#1a1d21] pb-[calc(3.75rem+env(safe-area-inset-bottom))] lg:pb-0"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-3 py-2 text-center text-[9.5px] leading-snug text-[#878e99] sm:px-5 sm:text-[10.5px] lg:justify-between lg:gap-x-6 lg:gap-y-1.5 lg:px-10 lg:py-2.5 lg:text-left lg:text-[11px] lg:leading-tight">
        <span className="whitespace-nowrap">
          {siteSettings.footerCopyright || copy.footer.copyright}
        </span>

        <nav
          aria-label={copy.footer.legalNavAria}
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 lg:justify-end lg:gap-x-3 lg:gap-y-1"
        >
          {legalLinks.map((item, idx) => (
            <React.Fragment key={item.id}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#4a515c]">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => onOpenLegal(item.id)}
                data-testid={`footer-legal-${item.id}`}
                className="whitespace-nowrap text-[#9da5b1] transition-colors hover:text-[#ba956e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ba956e]"
              >
                {item.label}
              </button>
            </React.Fragment>
          ))}
        </nav>
      </div>
    </footer>
  );
}

interface LegalDocumentModalProps {
  docId: LegalDocumentId | null;
  onClose: () => void;
}

export function LegalDocumentModal({ docId, onClose }: LegalDocumentModalProps) {
  const prefersReduced = useReducedMotion();
  const { language, copy } = useLanguage();
  const doc = docId ? getLegalDocument(docId, language) : null;
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const scrollProgress = useContainerScrollProgress(
    scrollContainerRef,
    contentRef,
    Boolean(doc),
    docId ?? 'none'
  );

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [docId]);

  useEffect(() => {
    if (!docId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [docId, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            ref={scrollContainerRef}
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-testid="legal-document-modal"
            className="my-auto max-h-[88dvh] w-full max-w-[740px] overflow-y-auto rounded-2xl border border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#2d323a] bg-[#16181c]/95 px-5 py-3.5 backdrop-blur-md md:px-6">
              <ScrollProgressBar
                ratio={scrollProgress.ratio}
                percentage={scrollProgress.percentage}
                visible={scrollProgress.isScrollable}
                placement="absolute-top"
                ariaLabel={copy.footer.modalScrollProgressAria}
                testId="legal-modal-scroll-progress"
              />
              <div className="flex min-w-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
                <span className="truncate">{doc.label}</span>
                <span aria-hidden="true" className="text-[#878e99]">
                  ·
                </span>
                <span className="shrink-0 font-mono-tc text-[11px] text-[#9da5b1]">
                  {doc.updatedLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.footer.closeModalAria}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#3a404a] bg-[#212428] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{copy.footer.closeButton}</span>
              </button>
            </div>

            <div ref={contentRef} className="space-y-5 p-6 md:p-7">
              <h2
                id="legal-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl"
              >
                {doc.heading}
              </h2>

              <div className="divide-y divide-[#2d323a] border-y border-[#2d323a]">
                {doc.sections.map((section) => (
                  <div key={section.title} className="space-y-2.5 py-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
                      {section.title}
                    </h3>

                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm leading-relaxed text-[#c4cfde]"
                      >
                        {renderEmphasisText(paragraph)}
                      </p>
                    ))}

                    {section.subHeading && (
                      <p className="pt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                        {section.subHeading}
                      </p>
                    )}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-1.5 pl-4 text-sm text-[#c4cfde] list-disc marker:text-[#ba956e]">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>
                            {bullet.label ? (
                              <>
                                <strong className="font-semibold text-white">
                                  {bullet.label}
                                </strong>{' '}
                                : {bullet.text}
                              </>
                            ) : (
                              bullet.text
                            )}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.afterParagraphs?.map((paragraph, aIdx) => (
                      <p
                        key={aIdx}
                        className="text-sm leading-relaxed text-[#c4cfde]"
                      >
                        {renderEmphasisText(paragraph)}
                      </p>
                    ))}

                    {section.contactEmail && sanitizeSafeUrl(`mailto:${section.contactEmail}`) && (
                      <p className="pt-0.5 text-sm font-semibold">
                        <a
                          href={sanitizeSafeUrl(`mailto:${section.contactEmail}`)!}
                          className="text-[#ba956e] underline underline-offset-4 transition-colors hover:text-[#d4b18a]"
                        >
                          {section.contactEmail}
                        </a>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
