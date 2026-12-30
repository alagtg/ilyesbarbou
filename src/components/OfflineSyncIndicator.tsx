import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  CheckCircle2,
  CloudOff,
  CloudUpload,
  Database,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import {
  countOfflinePortfolioRecords,
  formatStorageBytes,
  formatSyncTimestamp,
  type SyncStatus,
} from '../utils/offlineStorage';

interface OfflineSyncIndicatorProps {
  compact?: boolean;
  labelClassName?: string;
  testId?: string;
  className?: string;
}

const STATUS_BADGE_STYLES: Record<
  SyncStatus,
  {
    dot: string;
    border: string;
    text: string;
    panelBg: string;
  }
> = {
  synced: {
    dot: 'bg-emerald-400',
    border: 'border-[#2f343b] hover:border-[#ba956e]/70',
    text: 'text-[#c4cfde]',
    panelBg: 'border-emerald-500/30 bg-emerald-950/25 text-emerald-200',
  },
  syncing: {
    dot: 'bg-[#ba956e] animate-pulse',
    border: 'border-[#ba956e]/50',
    text: 'text-[#e3c39e]',
    panelBg: 'border-[#ba956e]/40 bg-[#ba956e]/10 text-[#e3c39e]',
  },
  offline: {
    dot: 'bg-amber-400',
    border: 'border-amber-500/45 bg-amber-950/25 hover:border-amber-400',
    text: 'text-amber-200',
    panelBg: 'border-amber-500/40 bg-amber-950/25 text-amber-200',
  },
  pending: {
    dot: 'bg-[#ba956e]',
    border: 'border-[#ba956e]/55 bg-[#ba956e]/10 hover:border-[#ba956e]',
    text: 'text-[#e3c39e]',
    panelBg: 'border-[#ba956e]/40 bg-[#ba956e]/10 text-[#e3c39e]',
  },
  error: {
    dot: 'bg-rose-400',
    border: 'border-rose-500/45 bg-rose-950/25 hover:border-rose-400',
    text: 'text-rose-200',
    panelBg: 'border-rose-500/40 bg-rose-950/25 text-rose-200',
  },
};

function StatusIcon({ status, className }: { status: SyncStatus; className?: string }) {
  switch (status) {
    case 'syncing':
      return <RefreshCw className={`${className ?? ''} animate-spin text-[#ba956e]`} aria-hidden="true" />;
    case 'offline':
      return <CloudOff className={`${className ?? ''} text-amber-400`} aria-hidden="true" />;
    case 'pending':
      return <CloudUpload className={`${className ?? ''} text-[#ba956e]`} aria-hidden="true" />;
    case 'error':
      return <AlertTriangle className={`${className ?? ''} text-rose-400`} aria-hidden="true" />;
    case 'synced':
    default:
      return <CheckCircle2 className={`${className ?? ''} text-emerald-400`} aria-hidden="true" />;
  }
}

export function OfflineSyncIndicator({
  compact = false,
  labelClassName = '',
  testId = 'offline-sync-indicator',
  className = '',
}: OfflineSyncIndicatorProps) {
  const prefersReduced = useReducedMotion();
  const { language, copy } = useLanguage();
  const {
    content,
    isOnline,
    isSyncing,
    syncStatus,
    lastSyncedAt,
    pendingSyncCount,
    serviceWorkerReady,
    storageBreakdown,
    refreshCmsEntries,
    refreshStorageStats,
    requestPersistentStorage,
    clearOfflineCache,
  } = usePortfolioContent();

  const offlineRecordsCount = countOfflinePortfolioRecords(content);

  const [isOpen, setIsOpen] = useState(false);
  const [isRequestingPersist, setIsRequestingPersist] = useState(false);
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const badgeStyle = STATUS_BADGE_STYLES[syncStatus];
  const statusLabel = copy.sync.statuses[syncStatus];

  useEffect(() => {
    if (!isOpen) return;
    setActionFeedback(null);
    void refreshStorageStats();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, refreshStorageStats]);

  const handleRequestPersist = async () => {
    setIsRequestingPersist(true);
    setActionFeedback(null);
    try {
      const granted = await requestPersistentStorage();
      setActionFeedback(
        granted ? copy.sync.persistenceGrantedFeedback : copy.sync.persistenceDeniedFeedback
      );
    } finally {
      setIsRequestingPersist(false);
    }
  };

  const handleClearCache = async () => {
    setIsClearingCache(true);
    setActionFeedback(null);
    try {
      await clearOfflineCache();
      setActionFeedback(copy.sync.cacheClearedFeedback);
    } finally {
      setIsClearingCache(false);
    }
  };

  const handleManualSync = async () => {
    setActionFeedback(null);
    await refreshCmsEntries();
    await refreshStorageStats();
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="offline-sync-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            data-testid="offline-sync-dialog"
            className="w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#2f343b] bg-[#181b20] text-[#f4f5f6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#2a2f37] bg-[#14171b] px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ba956e]/35 bg-[#ba956e]/10 text-[#ba956e]">
                  <Database className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="offline-sync-modal-title"
                    className="truncate font-display text-sm font-bold text-white"
                  >
                    {copy.sync.panelHeading}
                  </h2>
                  <p className="truncate text-[11px] text-[#9da5b1]">
                    {copy.sync.panelSubtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.sync.closePanelAria}
                data-testid="offline-sync-close"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2f343b] bg-[#1e2228] text-[#9da5b1] transition-colors hover:border-[#ba956e] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {/* Live Status Banner */}
              <div
                data-testid="offline-sync-status-banner"
                className={`rounded-xl border px-3.5 py-3 ${badgeStyle.panelBg}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={syncStatus} className="h-4 w-4 shrink-0" />
                    <span className="text-xs font-bold tracking-wide">{statusLabel}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono-tc text-[10px] uppercase tracking-wider opacity-90">
                    {isOnline ? (
                      <>
                        <Wifi className="h-3 w-3" aria-hidden="true" />
                        <span>{copy.sync.onlineValue}</span>
                      </>
                    ) : (
                      <>
                        <WifiOff className="h-3 w-3" aria-hidden="true" />
                        <span>{copy.sync.offlineValue}</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#d7e0eb]">
                  {copy.sync.statusDescriptions[syncStatus]}
                </p>
              </div>

              {/* Storage & Sync Diagnostics Grid */}
              <dl className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-[#2a2f37] bg-[#121417] px-3 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#878e99]">
                    {copy.sync.lastSyncedLabel}
                  </dt>
                  <dd className="mt-0.5 truncate font-mono-tc text-xs font-semibold text-white">
                    {formatSyncTimestamp(lastSyncedAt, language)}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#2a2f37] bg-[#121417] px-3 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#878e99]">
                    {copy.sync.cachedItemsLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono-tc text-xs font-semibold text-[#ba956e]">
                    {offlineRecordsCount}
                    {storageBreakdown.cachedEntriesCount > 0
                      ? ` (+${storageBreakdown.cachedEntriesCount} CMS)`
                      : ''}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#2a2f37] bg-[#121417] px-3 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#878e99]">
                    {copy.sync.snapshotSizeLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono-tc text-xs font-semibold text-white">
                    {formatStorageBytes(storageBreakdown.localSnapshotBytes, language)}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#2a2f37] bg-[#121417] px-3 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#878e99]">
                    {copy.sync.browserUsageLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono-tc text-xs font-semibold text-white">
                    {formatStorageBytes(storageBreakdown.usageBytes, language)}
                  </dd>
                </div>

                <div className="col-span-2 flex items-center justify-between rounded-xl border border-[#2a2f37] bg-[#121417] px-3 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#878e99]">
                    {copy.sync.offlineShellLabel}
                  </dt>
                  <dd className="font-mono-tc text-[11px] font-semibold text-[#c4cfde]">
                    {serviceWorkerReady
                      ? copy.sync.offlineShellReady
                      : copy.sync.offlineShellPending}
                  </dd>
                </div>

                {pendingSyncCount > 0 && (
                  <div className="col-span-2 flex items-center justify-between rounded-xl border border-[#ba956e]/35 bg-[#ba956e]/10 px-3 py-2">
                    <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#e3c39e]">
                      {copy.sync.pendingWritesLabel}
                    </dt>
                    <dd className="font-mono-tc text-xs font-bold text-[#ba956e]">
                      {pendingSyncCount}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Persistent Browser Storage Management */}
              <div className="rounded-xl border border-[#2a2f37] bg-[#14171b] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {storageBreakdown.persisted ? (
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <HardDrive className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden="true" />
                    )}
                    <span className="text-xs font-semibold text-white">
                      {copy.sync.persistenceLabel}
                    </span>
                  </div>
                  <span className="font-mono-tc text-[11px] font-semibold text-[#ba956e]">
                    {storageBreakdown.persisted
                      ? copy.sync.persistenceEnabled
                      : storageBreakdown.supported
                        ? copy.sync.persistenceStandard
                        : copy.sync.persistenceUnsupported}
                  </span>
                </div>

                {storageBreakdown.supported && !storageBreakdown.persisted && (
                  <button
                    type="button"
                    onClick={() => void handleRequestPersist()}
                    disabled={isRequestingPersist}
                    data-testid="request-persistent-storage-btn"
                    className="mt-2.5 inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#ba956e]/40 bg-[#ba956e]/10 px-3 py-1.5 text-xs font-semibold text-[#e3c39e] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e]/20 disabled:opacity-50"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isRequestingPersist
                        ? copy.sync.enablingPersistenceBtn
                        : copy.sync.enablePersistenceBtn}
                    </span>
                  </button>
                )}
              </div>

              {actionFeedback && (
                <p
                  role="status"
                  className="rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2 text-[11.5px] text-[#c4cfde]"
                >
                  {actionFeedback}
                </p>
              )}

              {!isOnline && (
                <p className="text-center text-[11px] text-amber-300/90">
                  {copy.sync.offlineNotice}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => void handleManualSync()}
                  disabled={
                    isSyncing ||
                    (typeof navigator !== 'undefined' && navigator.onLine === false)
                  }
                  data-testid="sync-now-btn"
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ba956e] px-3.5 py-2 text-xs font-bold text-[#121417] transition-colors hover:bg-[#cca982] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSyncing ? copy.sync.syncingBtn : copy.sync.syncNowBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleClearCache()}
                  disabled={isClearingCache}
                  data-testid="clear-offline-cache-btn"
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#2f343b] bg-[#121417] px-3.5 py-2 text-xs font-semibold text-[#c4cfde] transition-colors hover:border-rose-500/50 hover:text-rose-200 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isClearingCache
                      ? copy.sync.clearingCacheBtn
                      : copy.sync.clearCacheBtn}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        data-testid={testId}
        data-sync-status={syncStatus}
        aria-label={`${copy.sync.openPanelAria} (${statusLabel})`}
        title={statusLabel}
        className={`inline-flex items-center gap-1.5 rounded-md border bg-[#1c1f24] transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] whitespace-nowrap shrink-0 ${
          compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
        } font-medium ${badgeStyle.border} ${badgeStyle.text} ${className}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${badgeStyle.dot}`} aria-hidden="true" />
        <StatusIcon status={syncStatus} className="h-3.5 w-3.5 shrink-0" />
        <span className={labelClassName}>{statusLabel}</span>
      </button>

      {typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null}
    </>
  );
}
