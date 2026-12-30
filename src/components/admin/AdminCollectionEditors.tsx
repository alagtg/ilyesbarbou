import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type {
  ClientGroup,
  ClientLogo,
  FeatureItem,
  FilmItem,
  FilmographyEntry,
  FilmographyHighlight,
  FilmographyLaurel,
  MerchItem,
  PhotoAlbum,
  PhotoAlbumImage,
  PressArticle,
  ReelItem,
  ResumeEntry,
  ResumeTrack,
  SecretPressArchive,
} from '../../data/portfolioData';
import { autoConvertVideoToEmbedUrl } from '../../utils/cmsContent';
import { extractVimeoId } from '../../utils/timecode';
import {
  AdminInput,
  AdminLabel,
  AdminSelect,
  AdminTextarea,
  BilingualRow,
  MediaUrlField,
  StringListEditor,
  VideoUrlField,
} from './AdminFields';

const RESUME_TRACK_OPTIONS: Array<{ value: ResumeTrack; label: string }> = [
  { value: 'experience', label: 'Experience' },
  { value: 'education', label: 'Education' },
  { value: 'internship', label: 'Internship' },
  { value: 'certification', label: 'Certification' },
  { value: 'teaching', label: 'Teaching' },
  { value: 'volunteering', label: 'Volunteering' },
];

const FILMOGRAPHY_FORMAT_OPTIONS: Array<{
  value: FilmographyEntry['format'];
  label: string;
}> = [
  { value: 'Short Fiction', label: 'Short Fiction' },
  { value: 'Documentary', label: 'Documentary' },
  { value: 'Short Documentary', label: 'Short Documentary' },
  { value: 'TV Series', label: 'TV Series' },
  { value: 'TV Show', label: 'TV Show' },
];

export function FilmForm({
  enData,
  frData,
  assets,
  isNew,
  onChangeEn,
  onChangeFr,
}: {
  enData: FilmItem;
  frData: Partial<FilmItem>;
  assets: string[];
  isNew: boolean;
  onChangeEn: (next: FilmItem) => void;
  onChangeFr: (next: Partial<FilmItem>) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel hint="Unique slug">Film ID</AdminLabel>
          <AdminInput
            value={enData.id}
            disabled={!isNew}
            onChange={(id) => onChangeEn({ ...enData, id })}
            placeholder="my-new-film"
          />
        </div>
        <div>
          <AdminLabel>Primary Category</AdminLabel>
          <AdminInput
            value={enData.category}
            onChange={(category) => onChangeEn({ ...enData, category })}
            placeholder="Cinema"
          />
        </div>
        <div>
          <AdminLabel>Release Year</AdminLabel>
          <AdminInput
            value={enData.year || ''}
            onChange={(year) => onChangeEn({ ...enData, year: year || undefined })}
            placeholder="2025"
          />
        </div>
      </div>

      <BilingualRow
        label="Film Title"
        enControl={
          <AdminInput
            value={enData.title}
            onChange={(title) => onChangeEn({ ...enData, title })}
            placeholder="Film title"
          />
        }
        frControl={
          <AdminInput
            value={frData.title ?? ''}
            onChange={(title) => onChangeFr({ ...frData, title })}
            placeholder={enData.title || 'Titre FR'}
          />
        }
      />

      <BilingualRow
        label="Type Badge Label"
        enControl={
          <AdminInput
            value={enData.typeLabel}
            onChange={(typeLabel) => onChangeEn({ ...enData, typeLabel })}
            placeholder="Short Film / Commercial"
          />
        }
        frControl={
          <AdminInput
            value={frData.typeLabel ?? ''}
            onChange={(typeLabel) => onChangeFr({ ...frData, typeLabel })}
            placeholder={enData.typeLabel || 'Court-métrage / Publicité'}
          />
        }
      />

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel>Client Code</AdminLabel>
          <AdminInput
            value={enData.client}
            onChange={(client) => onChangeEn({ ...enData, client })}
          />
        </div>
        <div>
          <AdminLabel>Client Display Name</AdminLabel>
          <AdminInput
            value={enData.clientName}
            onChange={(clientName) => onChangeEn({ ...enData, clientName })}
          />
        </div>
        <div>
          <AdminLabel>Production Company</AdminLabel>
          <AdminInput
            value={enData.production}
            onChange={(production) => onChangeEn({ ...enData, production })}
          />
        </div>
      </div>

      <BilingualRow
        label="Backstory / Synopsis"
        enControl={
          <AdminTextarea
            rows={4}
            value={enData.backstory}
            onChange={(backstory) => onChangeEn({ ...enData, backstory })}
          />
        }
        frControl={
          <AdminTextarea
            rows={4}
            value={frData.backstory ?? ''}
            onChange={(backstory) => onChangeFr({ ...frData, backstory })}
            placeholder={enData.backstory}
          />
        }
      />

      <BilingualRow
        label="Credits (optional)"
        enControl={
          <AdminTextarea
            rows={2}
            value={enData.credits || ''}
            onChange={(credits) => onChangeEn({ ...enData, credits: credits || undefined })}
          />
        }
        frControl={
          <AdminTextarea
            rows={2}
            value={frData.credits ?? ''}
            onChange={(credits) => onChangeFr({ ...frData, credits })}
            placeholder={enData.credits || 'Crédits FR'}
          />
        }
      />

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <AdminLabel>External Watch URL (Vimeo / YouTube)</AdminLabel>
            <AdminInput
              value={enData.url}
              onChange={(url) => onChangeEn({ ...enData, url })}
              placeholder="https://vimeo.com/..."
            />
          </div>
          <div>
            <AdminLabel>Video Aspect Ratio</AdminLabel>
            <AdminSelect
              value={enData.videoAspectRatio || '16:9'}
              onChange={(ratio) =>
                onChangeEn({
                  ...enData,
                  videoAspectRatio: ratio as FilmItem['videoAspectRatio'],
                })
              }
              options={[
                { value: '16:9', label: '16:9 Widescreen' },
                { value: '9:16', label: '9:16 Vertical Reel' },
                { value: '4:5', label: '4:5 Portrait' },
                { value: '1:1', label: '1:1 Square' },
              ]}
            />
          </div>
        </div>

        <VideoUrlField
          label="Embedded Player URL"
          value={enData.embedUrl}
          onChange={(embedUrl) => onChangeEn({ ...enData, embedUrl })}
          sourceUrlToConvert={enData.url}
        />

        <MediaUrlField
          label="Thumbnail / Poster Image"
          value={enData.image}
          onChange={(image) => onChangeEn({ ...enData, image })}
          assets={assets}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-2">
        <div>
          <AdminLabel hint="Comma-separated">Extra Categories</AdminLabel>
          <AdminInput
            value={(enData.categories || []).join(', ')}
            onChange={(val) => {
              const list = val
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
              onChangeEn({ ...enData, categories: list.length ? list : undefined });
            }}
            placeholder="Cinema, Culture"
          />
        </div>
        <div>
          <AdminLabel hint="Comma-separated">Tags</AdminLabel>
          <AdminInput
            value={(enData.tags || []).join(', ')}
            onChange={(val) => {
              const list = val
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
              onChangeEn({ ...enData, tags: list.length ? list : undefined });
            }}
            placeholder="Documentary, Commercial"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel>Hue Accent (0–360)</AdminLabel>
          <AdminInput
            type="number"
            value={enData.hue}
            onChange={(hue) => onChangeEn({ ...enData, hue: Number(hue) || 0 })}
          />
        </div>
        <div>
          <AdminLabel>Linked Project Overview ID</AdminLabel>
          <AdminInput
            value={enData.projectOverviewId || ''}
            onChange={(projectOverviewId) =>
              onChangeEn({ ...enData, projectOverviewId: projectOverviewId || undefined })
            }
            placeholder="case-study-id"
          />
        </div>
        <div>
          <AdminLabel>Linked Secret Press Slug</AdminLabel>
          <AdminInput
            value={enData.pressMediaSlug || ''}
            onChange={(pressMediaSlug) =>
              onChangeEn({ ...enData, pressMediaSlug: pressMediaSlug || undefined })
            }
            placeholder="access-denied"
          />
        </div>
      </div>

      <BilingualRow
        label="Source Badge (optional)"
        enControl={
          <AdminInput
            value={enData.sourceLabel || ''}
            onChange={(sourceLabel) =>
              onChangeEn({ ...enData, sourceLabel: sourceLabel || undefined })
            }
            placeholder="Watch on Vimeo"
          />
        }
        frControl={
          <AdminInput
            value={frData.sourceLabel ?? ''}
            onChange={(sourceLabel) => onChangeFr({ ...frData, sourceLabel })}
            placeholder={enData.sourceLabel || 'Voir sur Vimeo'}
          />
        }
      />
    </div>
  );
}

export function FilmographyForm({
  enData,
  frData,
  assets,
  isNew,
  onChangeEn,
  onChangeFr,
}: {
  enData: FilmographyEntry;
  frData: Partial<FilmographyEntry>;
  assets: string[];
  isNew: boolean;
  onChangeEn: (next: FilmographyEntry) => void;
  onChangeFr: (next: Partial<FilmographyEntry>) => void;
}) {
  const laurels = enData.laurels || [];
  const laurelsFr = frData.laurels || [];
  const highlights = enData.highlights || [];

  const updateLaurel = (idx: number, patch: Partial<FilmographyLaurel>) => {
    const next = laurels.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    onChangeEn({ ...enData, laurels: next });
  };

  const updateLaurelFr = (idx: number, id: string, patch: Partial<FilmographyLaurel>) => {
    const next = [...laurelsFr];
    const current = next[idx] || { id, award: '', festival: '' };
    next[idx] = { ...current, id, ...patch };
    onChangeFr({ ...frData, laurels: next });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-4">
        <div>
          <AdminLabel>Entry ID</AdminLabel>
          <AdminInput
            value={enData.id}
            disabled={!isNew}
            onChange={(id) => onChangeEn({ ...enData, id })}
            placeholder="filmo-new-film"
          />
        </div>
        <div>
          <AdminLabel>Format</AdminLabel>
          <AdminSelect
            value={enData.format}
            onChange={(format) =>
              onChangeEn({ ...enData, format: format as FilmographyEntry['format'] })
            }
            options={FILMOGRAPHY_FORMAT_OPTIONS}
          />
        </div>
        <div>
          <AdminLabel>Director</AdminLabel>
          <AdminInput
            value={enData.director}
            onChange={(director) => onChangeEn({ ...enData, director })}
          />
        </div>
        <div>
          <AdminLabel>Year</AdminLabel>
          <AdminInput
            value={enData.year}
            onChange={(year) => onChangeEn({ ...enData, year })}
            placeholder="2025"
          />
        </div>
      </div>

      <BilingualRow
        label="Title"
        enControl={
          <AdminInput
            value={enData.title}
            onChange={(title) => onChangeEn({ ...enData, title })}
          />
        }
        frControl={
          <AdminInput
            value={frData.title ?? ''}
            onChange={(title) => onChangeFr({ ...frData, title })}
            placeholder={enData.title}
          />
        }
      />

      <BilingualRow
        label="Type Badge Label"
        enControl={
          <AdminInput
            value={enData.typeLabel}
            onChange={(typeLabel) => onChangeEn({ ...enData, typeLabel })}
          />
        }
        frControl={
          <AdminInput
            value={frData.typeLabel ?? ''}
            onChange={(typeLabel) => onChangeFr({ ...frData, typeLabel })}
            placeholder={enData.typeLabel}
          />
        }
      />

      <BilingualRow
        label="Synopsis"
        enControl={
          <AdminTextarea
            rows={4}
            value={enData.synopsis}
            onChange={(synopsis) => onChangeEn({ ...enData, synopsis })}
          />
        }
        frControl={
          <AdminTextarea
            rows={4}
            value={frData.synopsis ?? ''}
            onChange={(synopsis) => onChangeFr({ ...frData, synopsis })}
            placeholder={enData.synopsis}
          />
        }
      />

      <MediaUrlField
        label="Poster Artwork"
        value={enData.poster}
        onChange={(poster) => onChangeEn({ ...enData, poster })}
        assets={assets}
      />

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <AdminLabel>External URL (Watch Trailer / Film)</AdminLabel>
            <AdminInput
              value={enData.url || ''}
              onChange={(url) => onChangeEn({ ...enData, url: url || undefined })}
              placeholder="https://vimeo.com/..."
            />
          </div>
          <BilingualRow
            label="Watch Button Label (optional)"
            enControl={
              <AdminInput
                value={enData.watchLabel || ''}
                onChange={(watchLabel) =>
                  onChangeEn({ ...enData, watchLabel: watchLabel || undefined })
                }
                placeholder="Watch Trailer"
              />
            }
            frControl={
              <AdminInput
                value={frData.watchLabel ?? ''}
                onChange={(watchLabel) => onChangeFr({ ...frData, watchLabel })}
                placeholder="Bande-annonce"
              />
            }
          />
        </div>

        <VideoUrlField
          label="Embedded Video URL (optional)"
          value={enData.embedUrl || ''}
          onChange={(embedUrl) => onChangeEn({ ...enData, embedUrl: embedUrl || undefined })}
          sourceUrlToConvert={enData.url}
        />

        <BilingualRow
          label="Fallback Single Laurel Note (optional)"
          enControl={
            <AdminInput
              value={enData.laurel || ''}
              onChange={(laurel) => onChangeEn({ ...enData, laurel: laurel || undefined })}
            />
          }
          frControl={
            <AdminInput
              value={frData.laurel ?? ''}
              onChange={(laurel) => onChangeFr({ ...frData, laurel })}
            />
          }
        />
      </div>

      {/* Festival Selections & Laurels */}
      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Festival Selections & Laurels ({laurels.length})
          </p>
          <button
            type="button"
            onClick={() =>
              onChangeEn({
                ...enData,
                laurels: [
                  ...laurels,
                  {
                    id: `laurel-${Date.now()}`,
                    award: 'Official Selection',
                    festival: 'Festival Name',
                    hasBuiltInWreath: false,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Laurel</span>
          </button>
        </div>

        {laurels.map((laurel, idx) => {
          const laurelFr = laurelsFr[idx];
          return (
            <div
              key={`${laurel.id}-${idx}`}
              className="space-y-2.5 rounded-xl border border-[#2c313a] bg-[#141619] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tc text-[10px] uppercase text-[#ba956e]">
                  Laurel #{idx + 1} · {laurel.id}
                </span>
                <button
                  type="button"
                  aria-label={`Remove laurel ${idx + 1}`}
                  onClick={() => {
                    onChangeEn({
                      ...enData,
                      laurels: laurels.filter((_, i) => i !== idx),
                    });
                    if (laurelsFr.length) {
                      onChangeFr({
                        ...frData,
                        laurels: laurelsFr.filter((_, i) => i !== idx),
                      });
                    }
                  }}
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <AdminInput
                  value={laurel.award}
                  onChange={(award) => updateLaurel(idx, { award })}
                  placeholder="Award / Distinction (EN)"
                />
                <AdminInput
                  value={laurelFr?.award ?? ''}
                  onChange={(award) => updateLaurelFr(idx, laurel.id, { award })}
                  placeholder="Prix / Distinction (FR)"
                />
                <AdminInput
                  value={laurel.festival}
                  onChange={(festival) => updateLaurel(idx, { festival })}
                  placeholder="Festival Name (EN)"
                />
                <AdminInput
                  value={laurelFr?.festival ?? ''}
                  onChange={(festival) => updateLaurelFr(idx, laurel.id, { festival })}
                  placeholder="Nom du festival (FR)"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <AdminInput
                  value={laurel.location || ''}
                  onChange={(location) => updateLaurel(idx, { location: location || undefined })}
                  placeholder="Location & Year (optional)"
                />
                <label className="flex items-center gap-2 rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2 text-xs text-[#c4cfde]">
                  <input
                    type="checkbox"
                    checked={Boolean(laurel.hasBuiltInWreath)}
                    onChange={(e) => updateLaurel(idx, { hasBuiltInWreath: e.target.checked })}
                    className="accent-[#ba956e]"
                  />
                  <span>Logo image already includes laurel wreath</span>
                </label>
              </div>

              <MediaUrlField
                label="Festival Laurel Logo (optional)"
                value={laurel.logoSrc || ''}
                onChange={(logoSrc) => updateLaurel(idx, { logoSrc: logoSrc || undefined })}
                assets={assets}
              />
            </div>
          );
        })}
      </div>

      {/* Highlights Videos */}
      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Highlight Clips ({highlights.length})
          </p>
          <button
            type="button"
            onClick={() =>
              onChangeEn({
                ...enData,
                highlights: [
                  ...highlights,
                  {
                    label: `Highlights 0${highlights.length + 1}`,
                    url: 'https://vimeo.com/...',
                    embedUrl: '',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Highlight</span>
          </button>
        </div>

        {highlights.map((hl: FilmographyHighlight, idx: number) => (
          <div
            key={idx}
            className="space-y-2 rounded-xl border border-[#2c313a] bg-[#141619] p-3"
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[160px_1fr_auto]">
              <AdminInput
                value={hl.label}
                onChange={(label) => {
                  const next = highlights.map((h, i) => (i === idx ? { ...h, label } : h));
                  onChangeEn({ ...enData, highlights: next });
                }}
                placeholder="Highlights 01"
              />
              <AdminInput
                value={hl.url}
                onChange={(url) => {
                  const next = highlights.map((h, i) =>
                    i === idx
                      ? { ...h, url, embedUrl: h.embedUrl || autoConvertVideoToEmbedUrl(url) }
                      : h
                  );
                  onChangeEn({ ...enData, highlights: next });
                }}
                placeholder="https://vimeo.com/..."
              />
              <button
                type="button"
                aria-label={`Remove highlight ${idx + 1}`}
                onClick={() =>
                  onChangeEn({
                    ...enData,
                    highlights: highlights.filter((_, i) => i !== idx),
                  })
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#2f343b] text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <VideoUrlField
              label="Highlight Embed URL"
              value={hl.embedUrl}
              sourceUrlToConvert={hl.url}
              onChange={(embedUrl) => {
                const next = highlights.map((h, i) => (i === idx ? { ...h, embedUrl } : h));
                onChangeEn({ ...enData, highlights: next });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export interface ResumeFormFrState {
  period?: string;
  role?: string;
  org?: string;
  description?: string;
  linkLabel?: string;
}

export function ResumeForm({
  enData,
  frData,
  onChangeEn,
  onChangeFr,
}: {
  enData: ResumeEntry & { track: ResumeTrack };
  frData: ResumeFormFrState;
  onChangeEn: (next: ResumeEntry & { track: ResumeTrack }) => void;
  onChangeFr: (next: ResumeFormFrState) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-2">
        <div>
          <AdminLabel>Resume Track</AdminLabel>
          <AdminSelect
            value={enData.track}
            onChange={(track) => onChangeEn({ ...enData, track: track as ResumeTrack })}
            options={RESUME_TRACK_OPTIONS}
          />
        </div>
        <div>
          <AdminLabel hint="YYYYMM e.g. 202506">Sort Date Number</AdminLabel>
          <AdminInput
            type="number"
            value={enData.sortDate}
            onChange={(val) => onChangeEn({ ...enData, sortDate: Number(val) || 202501 })}
          />
        </div>
      </div>

      <BilingualRow
        label="Role / Title"
        enControl={
          <AdminInput
            value={enData.role}
            onChange={(role) => onChangeEn({ ...enData, role })}
            placeholder="Senior Video Editor"
          />
        }
        frControl={
          <AdminInput
            value={frData.role ?? ''}
            onChange={(role) => onChangeFr({ ...frData, role })}
            placeholder={enData.role || 'Monteur Vidéo'}
          />
        }
      />

      <BilingualRow
        label="Organization / Institution"
        enControl={
          <AdminInput
            value={enData.org}
            onChange={(org) => onChangeEn({ ...enData, org })}
          />
        }
        frControl={
          <AdminInput
            value={frData.org ?? ''}
            onChange={(org) => onChangeFr({ ...frData, org })}
            placeholder={enData.org}
          />
        }
      />

      <BilingualRow
        label="Period Label"
        enControl={
          <AdminInput
            value={enData.period}
            onChange={(period) => onChangeEn({ ...enData, period })}
            placeholder="2023 – Present"
          />
        }
        frControl={
          <AdminInput
            value={frData.period ?? ''}
            onChange={(period) => onChangeFr({ ...frData, period })}
            placeholder="2023 – Présent"
          />
        }
      />

      <BilingualRow
        label="Description (optional)"
        enControl={
          <AdminTextarea
            rows={3}
            value={enData.description || ''}
            onChange={(description) =>
              onChangeEn({ ...enData, description: description || undefined })
            }
          />
        }
        frControl={
          <AdminTextarea
            rows={3}
            value={frData.description ?? ''}
            onChange={(description) => onChangeFr({ ...frData, description })}
            placeholder={enData.description || 'Description FR'}
          />
        }
      />

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div>
          <AdminLabel>External Certificate / Reference URL (optional)</AdminLabel>
          <AdminInput
            value={enData.link?.url || ''}
            onChange={(url) =>
              onChangeEn({
                ...enData,
                link: url ? { url, label: enData.link?.label || 'View Link' } : undefined,
              })
            }
            placeholder="https://..."
          />
        </div>
        <BilingualRow
          label="Link Button Label (optional)"
          enControl={
            <AdminInput
              value={enData.link?.label || ''}
              onChange={(label) =>
                onChangeEn({
                  ...enData,
                  link: enData.link?.url ? { url: enData.link.url, label } : undefined,
                })
              }
              placeholder="View Credential"
            />
          }
          frControl={
            <AdminInput
              value={frData.linkLabel ?? ''}
              onChange={(linkLabel) => onChangeFr({ ...frData, linkLabel })}
              placeholder="Voir le certificat"
            />
          }
        />
      </div>
    </div>
  );
}

export function FeatureForm({
  enData,
  frData,
  isNew,
  onChangeEn,
  onChangeFr,
}: {
  enData: FeatureItem;
  frData: Partial<FeatureItem>;
  isNew: boolean;
  onChangeEn: (next: FeatureItem) => void;
  onChangeFr: (next: Partial<FeatureItem>) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <AdminLabel>Feature Discipline ID</AdminLabel>
        <AdminInput
          value={enData.id}
          disabled={!isNew}
          onChange={(id) => onChangeEn({ ...enData, id })}
          placeholder="new-feature"
        />
      </div>

      <BilingualRow
        label="Title"
        enControl={
          <AdminInput
            value={enData.title}
            onChange={(title) => onChangeEn({ ...enData, title })}
          />
        }
        frControl={
          <AdminInput
            value={frData.title ?? ''}
            onChange={(title) => onChangeFr({ ...frData, title })}
            placeholder={enData.title}
          />
        }
      />

      <BilingualRow
        label="Subtitle"
        enControl={
          <AdminInput
            value={enData.subtitle}
            onChange={(subtitle) => onChangeEn({ ...enData, subtitle })}
          />
        }
        frControl={
          <AdminInput
            value={frData.subtitle ?? ''}
            onChange={(subtitle) => onChangeFr({ ...frData, subtitle })}
            placeholder={enData.subtitle}
          />
        }
      />

      <BilingualRow
        label="Description"
        enControl={
          <AdminTextarea
            rows={4}
            value={enData.description}
            onChange={(description) => onChangeEn({ ...enData, description })}
          />
        }
        frControl={
          <AdminTextarea
            rows={4}
            value={frData.description ?? ''}
            onChange={(description) => onChangeFr({ ...frData, description })}
            placeholder={enData.description}
          />
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <StringListEditor
          label="Highlights (EN)"
          items={enData.highlights}
          onChange={(highlights) => onChangeEn({ ...enData, highlights })}
        />
        <StringListEditor
          label="Highlights (FR)"
          items={frData.highlights || []}
          onChange={(highlights) => onChangeFr({ ...frData, highlights })}
        />
      </div>
    </div>
  );
}

export interface AlbumFormFrState {
  title?: string;
  location?: string;
  camera?: string;
  description?: string;
  photos?: Array<{ id?: string; alt?: string; caption?: string }>;
}

export function AlbumForm({
  enData,
  frData,
  assets,
  isNew,
  onChangeEn,
  onChangeFr,
}: {
  enData: PhotoAlbum;
  frData: AlbumFormFrState;
  assets: string[];
  isNew: boolean;
  onChangeEn: (next: PhotoAlbum) => void;
  onChangeFr: (next: AlbumFormFrState) => void;
}) {
  const photos = enData.photos || [];
  const photosFr = frData.photos || [];

  const updatePhoto = (idx: number, patch: Partial<PhotoAlbumImage>) => {
    const next = photos.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onChangeEn({ ...enData, photos: next });
  };

  const updatePhotoFr = (idx: number, id: string, patch: { alt?: string; caption?: string }) => {
    const next = [...photosFr];
    const current = next[idx] || { id };
    next[idx] = { ...current, id, ...patch };
    onChangeFr({ ...frData, photos: next });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-2">
        <div>
          <AdminLabel>Album ID</AdminLabel>
          <AdminInput
            value={enData.id}
            disabled={!isNew}
            onChange={(id) => onChangeEn({ ...enData, id })}
            placeholder="album-new"
          />
        </div>
        <div>
          <AdminLabel>Date Label</AdminLabel>
          <AdminInput
            value={enData.date}
            onChange={(date) => onChangeEn({ ...enData, date })}
            placeholder="2025"
          />
        </div>
      </div>

      <BilingualRow
        label="Album Title"
        enControl={
          <AdminInput
            value={enData.title}
            onChange={(title) => onChangeEn({ ...enData, title })}
          />
        }
        frControl={
          <AdminInput
            value={frData.title ?? ''}
            onChange={(title) => onChangeFr({ ...frData, title })}
            placeholder={enData.title}
          />
        }
      />

      <BilingualRow
        label="Location"
        enControl={
          <AdminInput
            value={enData.location}
            onChange={(location) => onChangeEn({ ...enData, location })}
          />
        }
        frControl={
          <AdminInput
            value={frData.location ?? ''}
            onChange={(location) => onChangeFr({ ...frData, location })}
            placeholder={enData.location}
          />
        }
      />

      <BilingualRow
        label="Camera / Medium"
        enControl={
          <AdminInput
            value={enData.camera}
            onChange={(camera) => onChangeEn({ ...enData, camera })}
          />
        }
        frControl={
          <AdminInput
            value={frData.camera ?? ''}
            onChange={(camera) => onChangeFr({ ...frData, camera })}
            placeholder={enData.camera}
          />
        }
      />

      <BilingualRow
        label="Album Description"
        enControl={
          <AdminTextarea
            rows={3}
            value={enData.description}
            onChange={(description) => onChangeEn({ ...enData, description })}
          />
        }
        frControl={
          <AdminTextarea
            rows={3}
            value={frData.description ?? ''}
            onChange={(description) => onChangeFr({ ...frData, description })}
            placeholder={enData.description}
          />
        }
      />

      <MediaUrlField
        label="Cover Image"
        value={enData.coverImage}
        onChange={(coverImage) => onChangeEn({ ...enData, coverImage })}
        assets={assets}
      />

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Album Photographs ({photos.length})
          </p>
          <button
            type="button"
            onClick={() =>
              onChangeEn({
                ...enData,
                photos: [
                  ...photos,
                  {
                    id: `photo-${Date.now()}`,
                    src: enData.coverImage || '/assets/aistudio/lass_79dc3b8c.png',
                    alt: enData.title || 'Photograph',
                    width: 1200,
                    height: 1600,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Photo</span>
          </button>
        </div>

        {photos.map((photo, idx) => {
          const pFr = photosFr[idx];
          return (
            <div
              key={`${photo.id}-${idx}`}
              className="space-y-2.5 rounded-xl border border-[#2c313a] bg-[#141619] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tc text-[10px] text-[#ba956e]">
                  Photo #{idx + 1} · {photo.id}
                </span>
                <button
                  type="button"
                  aria-label={`Remove photo ${idx + 1}`}
                  onClick={() => {
                    onChangeEn({ ...enData, photos: photos.filter((_, i) => i !== idx) });
                    if (photosFr.length) {
                      onChangeFr({ ...frData, photos: photosFr.filter((_, i) => i !== idx) });
                    }
                  }}
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <MediaUrlField
                label="Image Path / URL"
                value={photo.src}
                onChange={(src) => updatePhoto(idx, { src })}
                assets={assets}
              />

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <AdminLabel>Width (px)</AdminLabel>
                  <AdminInput
                    type="number"
                    value={photo.width}
                    onChange={(val) => updatePhoto(idx, { width: Number(val) || 1200 })}
                  />
                </div>
                <div>
                  <AdminLabel>Height (px)</AdminLabel>
                  <AdminInput
                    type="number"
                    value={photo.height}
                    onChange={(val) => updatePhoto(idx, { height: Number(val) || 1600 })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <AdminInput
                  value={photo.alt}
                  onChange={(alt) => updatePhoto(idx, { alt })}
                  placeholder="Alt text (EN)"
                />
                <AdminInput
                  value={pFr?.alt ?? ''}
                  onChange={(alt) => updatePhotoFr(idx, photo.id, { alt })}
                  placeholder="Texte alternatif (FR)"
                />
                <AdminInput
                  value={photo.caption || ''}
                  onChange={(caption) => updatePhoto(idx, { caption: caption || undefined })}
                  placeholder="Caption EN (optional)"
                />
                <AdminInput
                  value={pFr?.caption ?? ''}
                  onChange={(caption) => updatePhotoFr(idx, photo.id, { caption })}
                  placeholder="Légende FR (optionnel)"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MerchForm({
  enData,
  frData,
  assets,
  onChangeEn,
  onChangeFr,
}: {
  enData: MerchItem;
  frData: Partial<MerchItem>;
  assets: string[];
  onChangeEn: (next: MerchItem) => void;
  onChangeFr: (next: Partial<MerchItem>) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-2">
        <div>
          <AdminLabel>Garment Type</AdminLabel>
          <AdminInput
            value={enData.type}
            onChange={(type) => onChangeEn({ ...enData, type })}
            placeholder="Sweatshirt or T-Shirt"
          />
        </div>
        <div>
          <AdminLabel>Backdrop Hue (0–360)</AdminLabel>
          <AdminInput
            type="number"
            value={enData.hue}
            onChange={(hue) => onChangeEn({ ...enData, hue: Number(hue) || 0 })}
          />
        </div>
      </div>

      <BilingualRow
        label="Item Name"
        enControl={
          <AdminInput
            value={enData.name}
            onChange={(name) => onChangeEn({ ...enData, name })}
          />
        }
        frControl={
          <AdminInput
            value={frData.name ?? ''}
            onChange={(name) => onChangeFr({ ...frData, name })}
            placeholder={enData.name}
          />
        }
      />

      <BilingualRow
        label="Editorial Story"
        enControl={
          <AdminTextarea
            rows={3}
            value={enData.story}
            onChange={(story) => onChangeEn({ ...enData, story })}
          />
        }
        frControl={
          <AdminTextarea
            rows={3}
            value={frData.story ?? ''}
            onChange={(story) => onChangeFr({ ...frData, story })}
            placeholder={enData.story}
          />
        }
      />

      <MediaUrlField
        label="Garment Photography"
        value={enData.image}
        onChange={(image) => onChangeEn({ ...enData, image })}
        assets={assets}
      />
    </div>
  );
}

export function ClientGroupForm({
  enData,
  frData,
  isNew,
  onChangeEn,
  onChangeFr,
}: {
  enData: ClientGroup;
  frData: Partial<ClientGroup>;
  isNew: boolean;
  onChangeEn: (next: ClientGroup) => void;
  onChangeFr: (next: Partial<ClientGroup>) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-2">
        <div>
          <AdminLabel>Group / Agency Name</AdminLabel>
          <AdminInput
            value={enData.name}
            disabled={!isNew}
            onChange={(name) => onChangeEn({ ...enData, name })}
            placeholder="Agency Name"
          />
        </div>
        <div>
          <AdminLabel>Agency Website URL (optional)</AdminLabel>
          <AdminInput
            value={enData.url || ''}
            onChange={(url) => onChangeEn({ ...enData, url: url || undefined })}
            placeholder="https://..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <StringListEditor
          label="Partners / Clients (EN)"
          items={enData.partners}
          onChange={(partners) => onChangeEn({ ...enData, partners })}
          placeholder="Client brand name"
        />
        <StringListEditor
          label="Partners / Clients (FR)"
          items={frData.partners || []}
          onChange={(partners) => onChangeFr({ ...frData, partners })}
          placeholder="Nom du client (FR)"
        />
      </div>
    </div>
  );
}

export function ClientLogoForm({
  enData,
  assets,
  groupNames,
  isNew,
  onChangeEn,
}: {
  enData: ClientLogo;
  assets: string[];
  groupNames: string[];
  isNew: boolean;
  onChangeEn: (next: ClientLogo) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel>Logo ID</AdminLabel>
          <AdminInput
            value={enData.id}
            disabled={!isNew}
            onChange={(id) => onChangeEn({ ...enData, id })}
            placeholder="logo-brand"
          />
        </div>
        <div>
          <AdminLabel>Brand Display Name</AdminLabel>
          <AdminInput
            value={enData.name}
            onChange={(name) => onChangeEn({ ...enData, name })}
          />
        </div>
        <div>
          <AdminLabel hint="Matches group filter">Client Group</AdminLabel>
          <AdminSelect
            value={groupNames.includes(enData.group) ? enData.group : 'Other'}
            onChange={(group) => onChangeEn({ ...enData, group })}
            options={[
              ...groupNames.map((g) => ({ value: g, label: g })),
              ...(groupNames.includes('Other') ? [] : [{ value: 'Other', label: 'Other' }]),
            ]}
          />
        </div>
      </div>

      <MediaUrlField
        label="Logo Image Asset"
        value={enData.src}
        onChange={(src) => onChangeEn({ ...enData, src })}
        assets={assets}
      />
    </div>
  );
}

export function ReelForm({
  enData,
  isNew,
  onChangeEn,
}: {
  enData: ReelItem;
  isNew: boolean;
  onChangeEn: (next: ReelItem) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel>Reel ID</AdminLabel>
          <AdminInput
            value={enData.id}
            disabled={!isNew}
            onChange={(id) => onChangeEn({ ...enData, id })}
            placeholder="reel-new"
          />
        </div>
        <div>
          <AdminLabel>Vimeo Numeric ID</AdminLabel>
          <AdminInput
            value={enData.vimeoId}
            onChange={(vimeoId) => onChangeEn({ ...enData, vimeoId })}
            placeholder="936321532"
          />
        </div>
        <div>
          <AdminLabel>Reel Title</AdminLabel>
          <AdminInput
            value={enData.title}
            onChange={(title) => onChangeEn({ ...enData, title })}
            placeholder="Social Reel 2025"
          />
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div>
          <AdminLabel>Vimeo Share URL</AdminLabel>
          <AdminInput
            value={enData.shareUrl}
            onChange={(shareUrl) => {
              const extractedId = extractVimeoId(shareUrl);
              onChangeEn({
                ...enData,
                shareUrl,
                vimeoId: extractedId || enData.vimeoId,
                embedUrl: autoConvertVideoToEmbedUrl(shareUrl) || enData.embedUrl,
              });
            }}
            placeholder="https://vimeo.com/..."
          />
        </div>

        <VideoUrlField
          label="Embedded Player URL"
          value={enData.embedUrl}
          onChange={(embedUrl) => onChangeEn({ ...enData, embedUrl })}
          sourceUrlToConvert={enData.shareUrl}
        />
      </div>
    </div>
  );
}

export function PressArchiveForm({
  enData,
  assets,
  isNew,
  onChangeEn,
}: {
  enData: SecretPressArchive;
  assets: string[];
  isNew: boolean;
  onChangeEn: (next: SecretPressArchive) => void;
}) {
  const articles = enData.articles || [];

  const updateArticle = (idx: number, patch: Partial<PressArticle>) => {
    const next = articles.map((a, i) => (i === idx ? { ...a, ...patch } : a));
    onChangeEn({ ...enData, articles: next });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel>Archive Slug</AdminLabel>
          <AdminInput
            value={enData.slug}
            disabled={!isNew}
            onChange={(slug) =>
              onChangeEn({
                ...enData,
                slug,
                hash: enData.hash || `#${slug}-press`,
              })
            }
            placeholder="film-press"
          />
        </div>
        <div>
          <AdminLabel>Secret URL Hash</AdminLabel>
          <AdminInput
            value={enData.hash}
            onChange={(hash) => onChangeEn({ ...enData, hash })}
            placeholder="#film-press"
          />
        </div>
        <div>
          <AdminLabel>Linked Film ID</AdminLabel>
          <AdminInput
            value={enData.filmId}
            onChange={(filmId) => onChangeEn({ ...enData, filmId })}
          />
        </div>
      </div>

      <div className="rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <AdminLabel>Archive Page Title</AdminLabel>
        <AdminInput
          value={enData.title}
          onChange={(title) => onChangeEn({ ...enData, title })}
        />
      </div>

      <BilingualRow
        label="Archive Subtitle"
        enControl={
          <AdminInput
            value={enData.subtitle}
            onChange={(subtitle) => onChangeEn({ ...enData, subtitle })}
          />
        }
        frControl={
          <AdminInput
            value={enData.subtitleFr}
            onChange={(subtitleFr) => onChangeEn({ ...enData, subtitleFr })}
          />
        }
      />

      <BilingualRow
        label="Archive Intro"
        enControl={
          <AdminTextarea
            rows={3}
            value={enData.intro}
            onChange={(intro) => onChangeEn({ ...enData, intro })}
          />
        }
        frControl={
          <AdminTextarea
            rows={3}
            value={enData.introFr}
            onChange={(introFr) => onChangeEn({ ...enData, introFr })}
          />
        }
      />

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Press Articles ({articles.length})
          </p>
          <button
            type="button"
            onClick={() =>
              onChangeEn({
                ...enData,
                articles: [
                  ...articles,
                  {
                    id: `article-${Date.now()}`,
                    outlet: 'Press Outlet',
                    title: 'Article Headline',
                    publishedDate: '2025',
                    publishedDateFr: '2025',
                    excerpt: '',
                    excerptFr: '',
                    thumbnail: '/assets/aistudio/lass_79dc3b8c.png',
                    url: 'https://',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Article</span>
          </button>
        </div>

        {articles.map((art, idx) => (
          <div
            key={`${art.id}-${idx}`}
            className="space-y-2.5 rounded-xl border border-[#2c313a] bg-[#141619] p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tc text-[10px] text-[#ba956e]">
                Article #{idx + 1} · {art.outlet}
              </span>
              <button
                type="button"
                aria-label={`Remove article ${idx + 1}`}
                onClick={() =>
                  onChangeEn({
                    ...enData,
                    articles: articles.filter((_, i) => i !== idx),
                  })
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <AdminInput
                value={art.outlet}
                onChange={(outlet) => updateArticle(idx, { outlet })}
                placeholder="Outlet Name"
              />
              <AdminInput
                value={art.url}
                onChange={(url) => updateArticle(idx, { url })}
                placeholder="https://..."
              />
            </div>

            <AdminInput
              value={art.title}
              onChange={(title) => updateArticle(idx, { title })}
              placeholder="Article Title"
            />

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <AdminInput
                value={art.publishedDate}
                onChange={(publishedDate) => updateArticle(idx, { publishedDate })}
                placeholder="Date (EN)"
              />
              <AdminInput
                value={art.publishedDateFr}
                onChange={(publishedDateFr) => updateArticle(idx, { publishedDateFr })}
                placeholder="Date (FR)"
              />
              <AdminTextarea
                rows={2}
                value={art.excerpt}
                onChange={(excerpt) => updateArticle(idx, { excerpt })}
                placeholder="Excerpt (EN)"
              />
              <AdminTextarea
                rows={2}
                value={art.excerptFr}
                onChange={(excerptFr) => updateArticle(idx, { excerptFr })}
                placeholder="Extrait (FR)"
              />
            </div>

            <MediaUrlField
              label="Article Thumbnail URL / Asset"
              value={art.thumbnail}
              onChange={(thumbnail) => updateArticle(idx, { thumbnail })}
              assets={assets}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
