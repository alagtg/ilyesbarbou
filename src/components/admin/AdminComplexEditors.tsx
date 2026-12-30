import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import type { CaseEpisode, CaseSection, CaseStudy } from '../../data/portfolioData';
import type { SiteSettingsContent, SiteSocialLink } from '../../utils/cmsContent';
import {
  AdminInput,
  AdminLabel,
  AdminSelect,
  AdminTextarea,
  BilingualRow,
  MediaUrlField,
  PairListEditor,
  StringListEditor,
} from './AdminFields';

const SOCIAL_ICON_OPTIONS = [
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'vimeo', label: 'Vimeo' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'imdb', label: 'IMDb' },
  { value: 'instagram', label: 'Instagram' },
];

export function SiteSettingsForm({
  enData,
  frData,
  assets,
  onChangeEn,
  onChangeFr,
}: {
  enData: SiteSettingsContent;
  frData: SiteSettingsContent;
  assets: string[];
  onChangeEn: (next: SiteSettingsContent) => void;
  onChangeFr: (next: SiteSettingsContent) => void;
}) {
  const updateSocial = (idx: number, patch: Partial<SiteSocialLink>) => {
    const next = enData.socialLinks.map((soc, i) => (i === idx ? { ...soc, ...patch } : soc));
    onChangeEn({ ...enData, socialLinks: next });
  };

  return (
    <div className="space-y-4">
      <BilingualRow
        label="Hero Role Subtitle"
        enControl={
          <AdminInput
            value={enData.role}
            onChange={(role) => onChangeEn({ ...enData, role })}
            placeholder="Video Editor & Creative Director"
          />
        }
        frControl={
          <AdminInput
            value={frData.role}
            onChange={(role) => onChangeFr({ ...frData, role })}
            placeholder="Monteur Vidéo & Directeur Artistique"
          />
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BilingualRow
          label="Based In Label"
          enControl={
            <AdminInput
              value={enData.basedIn}
              onChange={(basedIn) => onChangeEn({ ...enData, basedIn })}
              placeholder="Based in Tunisia"
            />
          }
          frControl={
            <AdminInput
              value={frData.basedIn}
              onChange={(basedIn) => onChangeFr({ ...frData, basedIn })}
              placeholder="Basé en Tunisie"
            />
          }
        />

        <BilingualRow
          label="Availability Badge"
          enControl={
            <AdminInput
              value={enData.availableWorldwide}
              onChange={(availableWorldwide) => onChangeEn({ ...enData, availableWorldwide })}
              placeholder="Available worldwide"
            />
          }
          frControl={
            <AdminInput
              value={frData.availableWorldwide}
              onChange={(availableWorldwide) => onChangeFr({ ...frData, availableWorldwide })}
              placeholder="Disponible dans le monde entier"
            />
          }
        />
      </div>

      <BilingualRow
        label="Contact Section Headline"
        enControl={
          <AdminInput
            value={enData.contactHeading}
            onChange={(contactHeading) => onChangeEn({ ...enData, contactHeading })}
          />
        }
        frControl={
          <AdminInput
            value={frData.contactHeading}
            onChange={(contactHeading) => onChangeFr({ ...frData, contactHeading })}
          />
        }
      />

      <BilingualRow
        label="NLE Contact Sidebar Prompt"
        enControl={
          <AdminInput
            value={enData.contactPrompt}
            onChange={(contactPrompt) => onChangeEn({ ...enData, contactPrompt })}
          />
        }
        frControl={
          <AdminInput
            value={frData.contactPrompt}
            onChange={(contactPrompt) => onChangeFr({ ...frData, contactPrompt })}
          />
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BilingualRow
          label="Bio Button Label"
          enControl={
            <AdminInput
              value={enData.bioButtonLabel}
              onChange={(bioButtonLabel) => onChangeEn({ ...enData, bioButtonLabel })}
            />
          }
          frControl={
            <AdminInput
              value={frData.bioButtonLabel}
              onChange={(bioButtonLabel) => onChangeFr({ ...frData, bioButtonLabel })}
            />
          }
        />

        <BilingualRow
          label="Footer Copyright Line"
          enControl={
            <AdminInput
              value={enData.footerCopyright}
              onChange={(footerCopyright) => onChangeEn({ ...enData, footerCopyright })}
            />
          }
          frControl={
            <AdminInput
              value={frData.footerCopyright}
              onChange={(footerCopyright) => onChangeFr({ ...frData, footerCopyright })}
            />
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
        <div>
          <AdminLabel>WhatsApp / Phone</AdminLabel>
          <AdminInput
            value={enData.phone}
            onChange={(phone) => onChangeEn({ ...enData, phone })}
            placeholder="+21629799413"
          />
        </div>
        <div>
          <AdminLabel>Direct Email</AdminLabel>
          <AdminInput
            type="email"
            value={enData.email}
            onChange={(email) => onChangeEn({ ...enData, email })}
            placeholder="ilyesbarbou@gmail.com"
          />
        </div>
        <div>
          <AdminLabel>CV PDF URL</AdminLabel>
          <AdminInput
            value={enData.cvUrl}
            onChange={(cvUrl) => onChangeEn({ ...enData, cvUrl })}
            placeholder="https://..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 lg:grid-cols-2">
        <MediaUrlField
          label="Hero Logo Image"
          value={enData.heroLogoUrl}
          onChange={(heroLogoUrl) => onChangeEn({ ...enData, heroLogoUrl })}
          assets={assets}
        />
        <MediaUrlField
          label="Closed Desktop Wallpaper"
          value={enData.wallpaperUrl}
          onChange={(wallpaperUrl) => onChangeEn({ ...enData, wallpaperUrl })}
          assets={assets}
        />
      </div>

      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Social Links ({enData.socialLinks.length})
          </p>
          <button
            type="button"
            onClick={() =>
              onChangeEn({
                ...enData,
                socialLinks: [
                  ...enData.socialLinks,
                  { id: 'instagram', name: 'Instagram', url: 'https://' },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] transition-colors hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Social</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {enData.socialLinks.map((soc, idx) => (
            <div
              key={`${soc.id}-${idx}`}
              className="grid grid-cols-1 gap-2 rounded-lg border border-[#2c313a] bg-[#141619] p-2.5 md:grid-cols-[140px_1fr_1.6fr_auto]"
            >
              <AdminSelect
                value={soc.id}
                onChange={(id) => updateSocial(idx, { id })}
                options={SOCIAL_ICON_OPTIONS}
              />
              <AdminInput
                value={soc.name}
                onChange={(name) => updateSocial(idx, { name })}
                placeholder="Display Name"
              />
              <AdminInput
                value={soc.url}
                onChange={(url) => updateSocial(idx, { url })}
                placeholder="https://..."
              />
              <button
                type="button"
                aria-label="Remove social link"
                onClick={() =>
                  onChangeEn({
                    ...enData,
                    socialLinks: enData.socialLinks.filter((_, i) => i !== idx),
                  })
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2f343b] bg-[#121417] text-rose-400 hover:border-rose-500/60"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CaseSectionEditor({
  section,
  index,
  onChange,
  onRemove,
}: {
  section: CaseSection;
  index: number;
  onChange: (next: CaseSection) => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-[#2c313a] bg-[#141619]">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
        <button
          type="button"
          onClick={() => setExpanded((p) => !p)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          {expanded ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[#9da5b1]" aria-hidden="true" />
          )}
          <span className="font-mono-tc text-[10px] uppercase text-[#ba956e]">
            #{index + 1} · {section.type}
          </span>
          <span className="truncate text-xs font-semibold text-white">
            {section.heading || '(Untitled Section)'}
          </span>
        </button>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove section ${index + 1}`}
          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] bg-[#181b20] text-rose-400 hover:border-rose-500/60"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {expanded && (
        <div className="space-y-3 border-t border-[#262a31] p-3.5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.5fr_1fr]">
            <div>
              <AdminLabel>Heading</AdminLabel>
              <AdminInput
                value={section.heading}
                onChange={(heading) => onChange({ ...section, heading })}
              />
            </div>
            <div>
              <AdminLabel>Section Layout Type</AdminLabel>
              <AdminSelect
                value={section.type}
                onChange={(nextType) => {
                  const type = nextType as CaseSection['type'];
                  let nextItems: CaseSection['items'] = [];
                  if (type === 'prose') nextItems = [''];
                  if (type === 'cards') nextItems = [['', '']];
                  if (type === 'list') nextItems = [['', '']];
                  if (type === 'bars') nextItems = [['Metric', [100], ['2024']]];
                  onChange({ ...section, type, items: nextItems });
                }}
                options={[
                  { value: 'prose', label: 'Prose Paragraphs' },
                  { value: 'cards', label: 'Feature Cards' },
                  { value: 'list', label: 'Key-Value List' },
                  { value: 'bars', label: 'Metric Bars' },
                ]}
              />
            </div>
          </div>

          <div>
            <AdminLabel>Lead Summary (optional)</AdminLabel>
            <AdminTextarea
              rows={2}
              value={section.lead || ''}
              onChange={(lead) => onChange({ ...section, lead: lead || undefined })}
            />
          </div>

          {section.type === 'prose' && (
            <StringListEditor
              label="Paragraphs"
              items={(section.items as string[]).map(String)}
              multiline
              onChange={(items) => onChange({ ...section, items })}
            />
          )}

          {section.type === 'list' && (
            <PairListEditor
              label="List Rows"
              pairs={(section.items as [string, string][]).map((p) => [
                String(p?.[0] ?? ''),
                String(p?.[1] ?? ''),
              ])}
              firstPlaceholder="Row Title"
              secondPlaceholder="Row Body"
              onChange={(items) => onChange({ ...section, items })}
            />
          )}

          {section.type === 'cards' && (
            <div className="space-y-2 rounded-xl border border-[#2a2f37] bg-[#16191e] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c4cfde]">
                  Cards ({section.items.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...section,
                      items: [...(section.items as [string, string, string?][]), ['', '', '']],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>Add Card</span>
                </button>
              </div>
              {(section.items as [string, string, string?][]).map((card, cIdx) => (
                <div
                  key={cIdx}
                  className="space-y-2 rounded-lg border border-[#2c313a] bg-[#121417] p-2.5"
                >
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <AdminInput
                      value={card[2] || ''}
                      onChange={(kicker) => {
                        const next = [...(section.items as [string, string, string?][])];
                        next[cIdx] = kicker ? [card[0], card[1], kicker] : [card[0], card[1]];
                        onChange({ ...section, items: next });
                      }}
                      placeholder="Optional Kicker"
                    />
                    <AdminInput
                      value={card[0] || ''}
                      onChange={(title) => {
                        const next = [...(section.items as [string, string, string?][])];
                        next[cIdx] = card[2] ? [title, card[1], card[2]] : [title, card[1]];
                        onChange({ ...section, items: next });
                      }}
                      placeholder="Card Title"
                    />
                    <button
                      type="button"
                      aria-label="Remove card"
                      onClick={() => {
                        const next = (section.items as [string, string, string?][]).filter(
                          (_, i) => i !== cIdx
                        );
                        onChange({ ...section, items: next });
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#2f343b] text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <AdminTextarea
                    rows={2}
                    value={card[1] || ''}
                    onChange={(body) => {
                      const next = [...(section.items as [string, string, string?][])];
                      next[cIdx] = card[2] ? [card[0], body, card[2]] : [card[0], body];
                      onChange({ ...section, items: next });
                    }}
                    placeholder="Card description"
                  />
                </div>
              ))}
            </div>
          )}

          {section.type === 'bars' && (
            <div className="space-y-2 rounded-xl border border-[#2a2f37] bg-[#16191e] p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c4cfde]">
                Metric Bars (comma-separated values & labels)
              </p>
              {(section.items as [string, number[], string[]][]).map((bar, bIdx) => (
                <div
                  key={bIdx}
                  className="grid grid-cols-1 gap-2 rounded-lg border border-[#2c313a] bg-[#121417] p-2.5 sm:grid-cols-[1.2fr_1fr_1fr_auto]"
                >
                  <AdminInput
                    value={bar[0]}
                    onChange={(name) => {
                      const next = [...(section.items as [string, number[], string[]][])];
                      next[bIdx] = [name, bar[1], bar[2]];
                      onChange({ ...section, items: next });
                    }}
                    placeholder="Metric name"
                  />
                  <AdminInput
                    value={bar[1].join(', ')}
                    onChange={(vals) => {
                      const next = [...(section.items as [string, number[], string[]][])];
                      next[bIdx] = [
                        bar[0],
                        vals
                          .split(',')
                          .map((v) => Number(v.trim()) || 0),
                        bar[2],
                      ];
                      onChange({ ...section, items: next });
                    }}
                    placeholder="60, 80, 100"
                  />
                  <AdminInput
                    value={bar[2].join(', ')}
                    onChange={(labels) => {
                      const next = [...(section.items as [string, number[], string[]][])];
                      next[bIdx] = [
                        bar[0],
                        bar[1],
                        labels.split(',').map((s) => s.trim()),
                      ];
                      onChange({ ...section, items: next });
                    }}
                    placeholder="Ep 1, Ep 2, Ep 3"
                  />
                  <button
                    type="button"
                    aria-label="Remove bar row"
                    onClick={() =>
                      onChange({
                        ...section,
                        items: (section.items as [string, number[], string[]][]).filter(
                          (_, i) => i !== bIdx
                        ),
                      })
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#2f343b] text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...section,
                    items: [
                      ...(section.items as [string, number[], string[]][]),
                      ['Metric', [50, 100], ['Before', 'After']],
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 px-2.5 py-1 text-[11px] font-semibold text-[#ba956e]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                <span>Add Bar Row</span>
              </button>
            </div>
          )}

          <StringListEditor
            label="Extra Bullets (optional)"
            items={section.bullets || []}
            onChange={(bullets) =>
              onChange({ ...section, bullets: bullets.length ? bullets : undefined })
            }
          />

          <div>
            <AdminLabel>Closing Note (optional)</AdminLabel>
            <AdminTextarea
              rows={2}
              value={section.afterNote || ''}
              onChange={(afterNote) => onChange({ ...section, afterNote: afterNote || undefined })}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function CaseEpisodeEditor({
  episode,
  index,
  assets,
  onChange,
  onRemove,
}: {
  episode: CaseEpisode;
  index: number;
  assets: string[];
  onChange: (next: CaseEpisode) => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-[#2c313a] bg-[#141619]">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
        <button
          type="button"
          onClick={() => setExpanded((p) => !p)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          {expanded ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[#9da5b1]" aria-hidden="true" />
          )}
          <span className="font-mono-tc text-[10px] uppercase text-[#ba956e]">
            {episode.tab || `Chapter ${index + 1}`}
          </span>
          <span className="truncate text-xs font-semibold text-white">
            {episode.titleMain || '(Untitled)'}
          </span>
        </button>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove chapter ${index + 1}`}
          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] bg-[#181b20] text-rose-400 hover:border-rose-500/60"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {expanded && (
        <div className="space-y-3 border-t border-[#262a31] p-3.5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div>
              <AdminLabel>Tab Label</AdminLabel>
              <AdminInput
                value={episode.tab}
                onChange={(tab) => onChange({ ...episode, tab })}
              />
            </div>
            <div>
              <AdminLabel>Title Main</AdminLabel>
              <AdminInput
                value={episode.titleMain}
                onChange={(titleMain) => onChange({ ...episode, titleMain })}
              />
            </div>
            <div>
              <AdminLabel>Title Top (optional)</AdminLabel>
              <AdminInput
                value={episode.titleTop || ''}
                onChange={(titleTop) => onChange({ ...episode, titleTop: titleTop || undefined })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div>
              <AdminLabel>Tag</AdminLabel>
              <AdminInput
                value={episode.tag || ''}
                onChange={(tag) => onChange({ ...episode, tag: tag || undefined })}
              />
            </div>
            <div>
              <AdminLabel>Footer Label</AdminLabel>
              <AdminInput
                value={episode.footerLabel || ''}
                onChange={(footerLabel) =>
                  onChange({ ...episode, footerLabel: footerLabel || undefined })
                }
              />
            </div>
            <div>
              <AdminLabel>External Link URL</AdminLabel>
              <AdminInput
                value={episode.url || ''}
                onChange={(url) => onChange({ ...episode, url: url || undefined })}
              />
            </div>
          </div>

          <MediaUrlField
            label="Chapter Image"
            value={episode.image || ''}
            onChange={(image) => onChange({ ...episode, image: image || undefined })}
            assets={assets}
          />

          <PairListEditor
            label="Chapter Metadata"
            pairs={episode.meta}
            onChange={(meta) => onChange({ ...episode, meta })}
          />

          <StringListEditor
            label="Narrative Paragraphs"
            items={episode.paragraphs}
            multiline
            onChange={(paragraphs) => onChange({ ...episode, paragraphs })}
          />
        </div>
      )}
    </div>
  );
}

export function CaseStudyForm({
  enData,
  frData,
  assets,
  isNew,
  isSingletonBio = false,
  onChangeEn,
  onChangeFr,
}: {
  enData: CaseStudy;
  frData: CaseStudy;
  assets: string[];
  isNew: boolean;
  isSingletonBio?: boolean;
  onChangeEn: (next: CaseStudy) => void;
  onChangeFr: (next: CaseStudy) => void;
}) {
  const [editLang, setEditLang] = useState<'en' | 'fr'>('en');
  const active = editLang === 'fr' ? frData : enData;
  const updateActive = (patch: Partial<CaseStudy>) => {
    if (editLang === 'fr') {
      onChangeFr({ ...frData, ...patch });
    } else {
      onChangeEn({ ...enData, ...patch });
    }
  };

  return (
    <div className="space-y-4">
      {!isSingletonBio && (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-4 md:grid-cols-3">
          <div>
            <AdminLabel hint="Unique slug">Case Study ID</AdminLabel>
            <AdminInput
              value={enData.id}
              disabled={!isNew}
              onChange={(id) => {
                onChangeEn({ ...enData, id });
                onChangeFr({ ...frData, id });
              }}
              placeholder="new-project-dossier"
            />
          </div>
          <div>
            <AdminLabel>Accent Color</AdminLabel>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={/^#[0-9a-f]{6}$/i.test(enData.accent) ? enData.accent : '#ba956e'}
                onChange={(e) => {
                  onChangeEn({ ...enData, accent: e.target.value });
                  onChangeFr({ ...frData, accent: e.target.value });
                }}
                aria-label="Accent color picker"
                className="h-9 w-11 cursor-pointer rounded border border-[#2f343b] bg-[#121417]"
              />
              <AdminInput
                value={enData.accent}
                onChange={(accent) => {
                  onChangeEn({ ...enData, accent });
                  onChangeFr({ ...frData, accent });
                }}
              />
            </div>
          </div>
          <div>
            <AdminLabel>Watch Project / External URL</AdminLabel>
            <AdminInput
              value={enData.url || ''}
              onChange={(url) => {
                onChangeEn({ ...enData, url: url || undefined });
                onChangeFr({ ...frData, url: url || undefined });
              }}
              placeholder="https://vimeo.com/..."
            />
          </div>
        </div>
      )}

      {!isSingletonBio && (
        <MediaUrlField
          label="Folder Cover Artwork"
          value={enData.image || ''}
          onChange={(image) => {
            onChangeEn({ ...enData, image });
            onChangeFr({ ...frData, image });
          }}
          assets={assets}
        />
      )}

      {/* Language Switcher for Deep Dossier Content */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#ba956e]/35 bg-[#181b20] px-4 py-2.5">
        <span className="text-xs font-semibold text-[#c4cfde]">
          Editing Dossier Language Content:
        </span>
        <div className="inline-flex rounded-lg border border-[#2f343b] bg-[#121417] p-0.5">
          {(['en', 'fr'] as const).map((langOption) => (
            <button
              key={langOption}
              type="button"
              onClick={() => setEditLang(langOption)}
              className={`rounded-md px-3 py-1 font-mono-tc text-xs font-semibold uppercase transition-colors ${
                editLang === langOption
                  ? 'bg-[#ba956e] text-[#121417]'
                  : 'text-[#9da5b1] hover:text-white'
              }`}
            >
              {langOption}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <AdminLabel>Title ({editLang.toUpperCase()})</AdminLabel>
          <AdminInput value={active.name} onChange={(name) => updateActive({ name })} />
        </div>
        <div>
          <AdminLabel>Kicker ({editLang.toUpperCase()})</AdminLabel>
          <AdminInput value={active.kicker} onChange={(kicker) => updateActive({ kicker })} />
        </div>
      </div>

      <div>
        <AdminLabel hint="Supports simple HTML tags like <em> or <br/>">
          Headline ({editLang.toUpperCase()})
        </AdminLabel>
        <AdminInput
          value={active.headlineHtml}
          onChange={(headlineHtml) => updateActive({ headlineHtml })}
        />
      </div>

      <div>
        <AdminLabel>Tagline ({editLang.toUpperCase()})</AdminLabel>
        <AdminTextarea
          rows={2}
          value={active.tagline}
          onChange={(tagline) => updateActive({ tagline })}
        />
      </div>

      <PairListEditor
        label={`Header Meta Rows (${editLang.toUpperCase()})`}
        pairs={active.meta}
        onChange={(meta) => updateActive({ meta })}
      />

      <StringListEditor
        label={`Intro Paragraphs (${editLang.toUpperCase()})`}
        items={active.intro}
        multiline
        onChange={(intro) => updateActive({ intro })}
      />

      <PairListEditor
        label={`KPI / Stat Tiles (${editLang.toUpperCase()})`}
        pairs={active.tiles || []}
        firstPlaceholder="Metric Value (e.g. +145%)"
        secondPlaceholder="Metric Label"
        onChange={(tiles) => updateActive({ tiles })}
      />

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2a2f37] bg-[#16191e] p-3 md:grid-cols-[200px_1fr]">
        <div>
          <AdminLabel>Pull Quote Attribution ({editLang.toUpperCase()})</AdminLabel>
          <AdminInput
            value={active.quote?.[0] || ''}
            onChange={(label) =>
              updateActive({
                quote: label || active.quote?.[1] ? [label, active.quote?.[1] || ''] : undefined,
              })
            }
          />
        </div>
        <div>
          <AdminLabel>Pull Quote Text ({editLang.toUpperCase()})</AdminLabel>
          <AdminTextarea
            rows={2}
            value={active.quote?.[1] || ''}
            onChange={(text) =>
              updateActive({
                quote: text || active.quote?.[0] ? [active.quote?.[0] || 'Note', text] : undefined,
              })
            }
          />
        </div>
      </div>

      {/* Sections Builder */}
      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Dossier Sections ({active.sections?.length ?? 0} · {editLang.toUpperCase()})
          </p>
          <button
            type="button"
            onClick={() =>
              updateActive({
                sections: [
                  ...(active.sections || []),
                  { heading: 'New Section', type: 'prose', items: [''] },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Section</span>
          </button>
        </div>

        {(active.sections || []).map((sec, idx) => (
          <CaseSectionEditor
            key={idx}
            section={sec}
            index={idx}
            onChange={(nextSec) => {
              const next = [...(active.sections || [])];
              next[idx] = nextSec;
              updateActive({ sections: next });
            }}
            onRemove={() =>
              updateActive({
                sections: (active.sections || []).filter((_, i) => i !== idx),
              })
            }
          />
        ))}
      </div>

      {/* Optional Chapters Builder */}
      <div className="space-y-3 rounded-xl border border-[#2a2f37] bg-[#181b20]/70 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
            Chapters / Episodes Carousel ({active.chapters?.episodes.length ?? 0} ·{' '}
            {editLang.toUpperCase()})
          </p>
          <button
            type="button"
            onClick={() =>
              updateActive({
                chapters: {
                  heading: active.chapters?.heading || 'Chapters',
                  lead: active.chapters?.lead,
                  episodes: [
                    ...(active.chapters?.episodes || []),
                    {
                      tab: `0${(active.chapters?.episodes.length ?? 0) + 1}`,
                      gradient: 'linear-gradient(135deg,#1d222a,#101216)',
                      titleMain: 'New Chapter',
                      meta: [],
                      paragraphs: [''],
                    },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#ba956e]/45 bg-[#1c1f23] px-2.5 py-1 text-[11px] font-semibold text-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            <span>Add Chapter</span>
          </button>
        </div>

        {active.chapters && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <AdminLabel>Chapters Heading</AdminLabel>
              <AdminInput
                value={active.chapters.heading}
                onChange={(heading) =>
                  updateActive({
                    chapters: { ...active.chapters!, heading },
                  })
                }
              />
            </div>
            <div>
              <AdminLabel>Chapters Lead</AdminLabel>
              <AdminInput
                value={active.chapters.lead || ''}
                onChange={(lead) =>
                  updateActive({
                    chapters: { ...active.chapters!, lead: lead || undefined },
                  })
                }
              />
            </div>
          </div>
        )}

        {(active.chapters?.episodes || []).map((ep, idx) => (
          <CaseEpisodeEditor
            key={idx}
            episode={ep}
            index={idx}
            assets={assets}
            onChange={(nextEp) => {
              const next = [...(active.chapters?.episodes || [])];
              next[idx] = nextEp;
              updateActive({
                chapters: { ...active.chapters!, episodes: next },
              });
            }}
            onRemove={() =>
              updateActive({
                chapters: {
                  ...active.chapters!,
                  episodes: (active.chapters?.episodes || []).filter((_, i) => i !== idx),
                },
              })
            }
          />
        ))}
      </div>
    </div>
  );
}
