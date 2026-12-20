import type { StudyMode, ThemeMode } from '@lib/types/common.types';
import { readStorage, writeStorage } from '@lib/utils/storage';

interface StoredPreferences {
  theme: ThemeMode;
  studyMode: StudyMode;
}

const DEFAULT_PREFS: StoredPreferences = {
  theme: 'light',
  studyMode: 'study',
};

function getInitialTheme(): ThemeMode {
  const stored = readStorage<StoredPreferences>('preferences', DEFAULT_PREFS);
  if (stored.theme === 'dark' || stored.theme === 'light') {
    return stored.theme;
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

function applyThemeToDom(theme: ThemeMode): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.setAttribute('data-theme', theme);
}

class PreferencesState {
  #theme = $state<ThemeMode>(getInitialTheme());
  #studyMode = $state<StudyMode>(readStorage<StoredPreferences>('preferences', DEFAULT_PREFS).studyMode);

  constructor() {
    applyThemeToDom(this.#theme);
  }

  get theme(): ThemeMode {
    return this.#theme;
  }

  get studyMode(): StudyMode {
    return this.#studyMode;
  }

  toggleTheme(): void {
    this.#theme = this.#theme === 'light' ? 'dark' : 'light';
    applyThemeToDom(this.#theme);
    this.#persist();
  }

  setStudyMode(mode: StudyMode): void {
    this.#studyMode = mode;
    this.#persist();
  }

  #persist(): void {
    writeStorage<StoredPreferences>('preferences', {
      theme: this.#theme,
      studyMode: this.#studyMode,
    });
  }
}

export const preferences = new PreferencesState();
