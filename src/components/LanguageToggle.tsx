import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../utils/i18n';

interface LanguageToggleProps {
  compact?: boolean;
  className?: string;
}

const OPTIONS: readonly { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export function LanguageToggle({ compact = false, className = '' }: LanguageToggleProps) {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <div
      role="group"
      aria-label={copy.header.switchLanguageAria}
      data-testid="language-toggle"
      className={`inline-flex shrink-0 items-center rounded-md border border-[#2f343b] bg-[#121417] p-0.5 ${className}`}
    >
      {!compact && (
        <Globe
          className="mr-1 ml-1.5 hidden h-3 w-3 shrink-0 text-[#ba956e] xl:block"
          aria-hidden="true"
        />
      )}
      {OPTIONS.map((opt) => {
        const isActive = language === opt.code;
        const fullName =
          opt.code === 'en' ? copy.header.englishLabel : copy.header.frenchLabel;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            aria-pressed={isActive}
            aria-label={fullName}
            title={fullName}
            data-testid={`language-toggle-${opt.code}`}
            className={`rounded font-mono-tc font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] ${
              compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-1.5 py-1 text-[10.5px] xl:px-2 xl:text-[11px]'
            } ${
              isActive
                ? 'bg-[#ba956e] text-[#121417]'
                : 'text-[#9da5b1] hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
