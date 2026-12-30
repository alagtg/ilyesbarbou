import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Image as ImageIcon,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { autoConvertVideoToEmbedUrl } from '../../utils/cmsContent';

export function AdminLabel({
  htmlFor,
  children,
  hint,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="mb-1 flex items-baseline justify-between gap-2">
      <label
        htmlFor={htmlFor}
        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c4cfde]"
      >
        {children}
      </label>
      {hint && <span className="text-[10px] text-[#878e99]">{hint}</span>}
    </div>
  );
}

export function AdminInput({
  id,
  value,
  onChange,
  placeholder,
  type = 'text',
  disabled = false,
}: {
  id?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2 text-xs text-white placeholder:text-[#68707c] transition-colors focus:border-[#ba956e] focus:outline-none disabled:opacity-50"
    />
  );
}

export function AdminTextarea({
  id,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      id={id}
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2 text-xs leading-relaxed text-white placeholder:text-[#68707c] transition-colors focus:border-[#ba956e] focus:outline-none"
    />
  );
}

export function AdminSelect({
  id,
  value,
  onChange,
  options,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2 text-xs text-white transition-colors focus:border-[#ba956e] focus:outline-none"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-[#16181c] text-white">
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function BilingualRow({
  label,
  enControl,
  frControl,
}: {
  label: string;
  enControl: React.ReactNode;
  frControl: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-3">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
        {label}
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <span className="mb-1 block font-mono-tc text-[10px] font-semibold text-[#878e99]">
            EN
          </span>
          {enControl}
        </div>
        <div>
          <span className="mb-1 block font-mono-tc text-[10px] font-semibold text-[#878e99]">
            FR
          </span>
          {frControl}
        </div>
      </div>
    </div>
  );
}

export function AssetPickerModal({
  open,
  assets,
  selectedUrl,
  onSelect,
  onClose,
}: {
  open: boolean;
  assets: string[];
  selectedUrl: string;
  onSelect: (url: string) => void;
  onClose: () => void;
}) {
  const [filter, setFilter] = useState('');

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return assets;
    return assets.filter((src) => src.toLowerCase().includes(q));
  }, [assets, filter]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Media Asset Picker"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[85dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2f343b] bg-[#181b20] shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[#2d323a] bg-[#141619] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-[#ba956e]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-white">
              Workspace Media Assets ({filtered.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media asset picker"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2f343b] bg-[#1c1f23] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[#262a31] px-5 py-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#ba956e]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter assets by filename..."
              className="w-full rounded-lg border border-[#2f343b] bg-[#121417] py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#68707c] focus:border-[#ba956e] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-3 md:grid-cols-4">
          {filtered.map((src) => {
            const isSelected = selectedUrl === src;
            const fileName = src.split('/').pop() || src;
            return (
              <button
                key={src}
                type="button"
                onClick={() => {
                  onSelect(src);
                  onClose();
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border p-2 text-left transition-colors ${
                  isSelected
                    ? 'border-[#ba956e] bg-[#ba956e]/15'
                    : 'border-[#2d323a] bg-[#141619] hover:border-[#ba956e]/70'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#0b0d10]">
                  <img
                    src={src}
                    alt={fileName}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="mt-1.5 truncate font-mono-tc text-[10px] text-[#c4cfde] group-hover:text-white">
                  {fileName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MediaUrlField({
  label,
  value,
  onChange,
  assets,
  placeholder = '/assets/aistudio/...',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  assets: string[];
  placeholder?: string;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);

  return (
    <div>
      <AdminLabel>{label}</AdminLabel>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#2f343b] bg-[#0b0d10]">
          {value ? (
            <img
              src={value}
              alt={`${label} preview`}
              className="h-full w-full object-contain"
            />
          ) : (
            <ImageIcon className="h-4 w-4 text-[#68707c]" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <AdminInput value={value} onChange={onChange} placeholder={placeholder} />
        </div>
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="inline-flex min-h-[34px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#ba956e]/45 bg-[#1c1f23] px-3 py-1.5 text-xs font-semibold text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
        >
          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Browse Assets</span>
        </button>
      </div>

      <AssetPickerModal
        open={pickerOpen}
        assets={assets}
        selectedUrl={value}
        onSelect={onChange}
        onClose={() => setPickerOpen(false)}
      />
    </div>
  );
}

export function VideoUrlField({
  label,
  value,
  onChange,
  sourceUrlToConvert,
  placeholder = 'https://player.vimeo.com/video/...',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  sourceUrlToConvert?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <AdminLabel>{label}</AdminLabel>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <AdminInput value={value} onChange={onChange} placeholder={placeholder} />
        </div>
        <button
          type="button"
          onClick={() => {
            const candidate = value.trim() || (sourceUrlToConvert || '').trim();
            if (!candidate) return;
            onChange(autoConvertVideoToEmbedUrl(candidate));
          }}
          className="inline-flex min-h-[34px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#ba956e]/45 bg-[#1c1f23] px-3 py-1.5 text-xs font-semibold text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Auto-Embed URL</span>
        </button>
      </div>
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  placeholder = 'Add item...',
  multiline = false,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-[#2a2f37] bg-[#16191e] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c4cfde]">
          {label} ({items.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, ''])}
          className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] transition-colors hover:bg-[#ba956e] hover:text-[#121417]"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-[#68707c]">No items yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                {multiline ? (
                  <AdminTextarea
                    rows={2}
                    value={item}
                    onChange={(val) => {
                      const next = [...items];
                      next[idx] = val;
                      onChange(next);
                    }}
                    placeholder={placeholder}
                  />
                ) : (
                  <AdminInput
                    value={item}
                    onChange={(val) => {
                      const next = [...items];
                      next[idx] = val;
                      onChange(next);
                    }}
                    placeholder={placeholder}
                  />
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {idx > 0 && (
                  <button
                    type="button"
                    aria-label="Move item up"
                    onClick={() => {
                      const next = [...items];
                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                      onChange(next);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2f343b] bg-[#121417] text-[#9da5b1] hover:border-[#ba956e] hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {idx < items.length - 1 && (
                  <button
                    type="button"
                    aria-label="Move item down"
                    onClick={() => {
                      const next = [...items];
                      [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                      onChange(next);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2f343b] bg-[#121417] text-[#9da5b1] hover:border-[#ba956e] hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Remove item"
                  onClick={() => onChange(items.filter((_, i) => i !== idx))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2f343b] bg-[#121417] text-rose-400 hover:border-rose-500/60"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PairListEditor({
  label,
  pairs,
  firstPlaceholder = 'Label',
  secondPlaceholder = 'Value',
  onChange,
}: {
  label: string;
  pairs: [string, string][];
  firstPlaceholder?: string;
  secondPlaceholder?: string;
  onChange: (next: [string, string][]) => void;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-[#2a2f37] bg-[#16191e] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c4cfde]">
          {label} ({pairs.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...pairs, ['', '']])}
          className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] transition-colors hover:bg-[#ba956e] hover:text-[#121417]"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          <span>Add Pair</span>
        </button>
      </div>

      {pairs.length === 0 ? (
        <p className="text-xs text-[#68707c]">No entries yet.</p>
      ) : (
        <div className="space-y-2">
          {pairs.map(([first, second], idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1.4fr_auto]">
              <AdminInput
                value={first}
                onChange={(val) => {
                  const next = [...pairs];
                  next[idx] = [val, second];
                  onChange(next);
                }}
                placeholder={firstPlaceholder}
              />
              <AdminInput
                value={second}
                onChange={(val) => {
                  const next = [...pairs];
                  next[idx] = [first, val];
                  onChange(next);
                }}
                placeholder={secondPlaceholder}
              />
              <button
                type="button"
                aria-label="Remove pair"
                onClick={() => onChange(pairs.filter((_, i) => i !== idx))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2f343b] bg-[#121417] text-rose-400 hover:border-rose-500/60"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
