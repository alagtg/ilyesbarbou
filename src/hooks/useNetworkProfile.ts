import { useEffect, useState } from 'react';
import {
  classifyNetworkConnection,
  extractExternalVideoWarmupOrigins,
  type NetworkConnectionSnapshot,
  type NetworkProfile,
} from '../utils/videoPerformance';

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkConnectionSnapshot & {
    addEventListener?: (type: 'change', listener: () => void) => void;
    removeEventListener?: (type: 'change', listener: () => void) => void;
  };
  mozConnection?: NetworkConnectionSnapshot;
  webkitConnection?: NetworkConnectionSnapshot;
}

const warmedOrigins = new Set<string>();

function readNavigatorConnection(): NetworkConnectionSnapshot | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const nav = navigator as NavigatorWithConnection;
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
}

export function warmUpVideoOrigins(url?: string | null): void {
  if (typeof document === 'undefined' || !url) return;
  const origins = extractExternalVideoWarmupOrigins(url);
  for (const origin of origins) {
    if (!origin || warmedOrigins.has(origin)) continue;
    warmedOrigins.add(origin);

    const existing = document.head.querySelector(`link[rel="preconnect"][href="${origin}"]`);
    if (existing) continue;

    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = origin;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }
}

export function useNetworkProfile(): NetworkProfile {
  const [profile, setProfile] = useState<NetworkProfile>(() =>
    classifyNetworkConnection(readNavigatorConnection())
  );

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const nav = navigator as NavigatorWithConnection;
    const conn = nav.connection;
    if (!conn || typeof conn.addEventListener !== 'function') return;

    const handleChange = () => {
      setProfile(classifyNetworkConnection(readNavigatorConnection()));
    };

    conn.addEventListener('change', handleChange);
    return () => {
      conn.removeEventListener?.('change', handleChange);
    };
  }, []);

  return profile;
}
