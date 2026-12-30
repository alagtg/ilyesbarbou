export const HOME_ENTRY_STORAGE_KEY = 'portfolio-home-entry-chosen';

export type HomeEntryDestination = 'home' | 'portfolio';

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function shouldShowHomeEntryOnMount(
  storage: Pick<StorageLike, 'getItem'> | null | undefined
): boolean {
  try {
    return storage?.getItem(HOME_ENTRY_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export function persistHomeEntryChosen(
  storage: Pick<StorageLike, 'setItem'> | null | undefined
): void {
  try {
    storage?.setItem(HOME_ENTRY_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota or private-browsing access errors
  }
}

export function resolveAfterEntryChoice(
  destination: HomeEntryDestination,
  shouldOpenTutorial: boolean
): {
  closeEntry: true;
  openTutorial: boolean;
  navigateTo: 'portfolio' | null;
} {
  if (destination === 'portfolio') {
    return {
      closeEntry: true,
      openTutorial: false,
      navigateTo: 'portfolio',
    };
  }

  return {
    closeEntry: true,
    openTutorial: shouldOpenTutorial,
    navigateTo: null,
  };
}
