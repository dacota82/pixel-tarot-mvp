import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * AsyncStorage keys — storageService only. Components must not call AsyncStorage directly.
 */
export const STORAGE_KEYS = {
  onboardingCompleted: 'pixelTarot.onboardingCompleted',
  readings: 'pixelTarot.readings',
} as const;

export class StorageError extends Error {
  readonly cause?: unknown;

  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'StorageError';
    this.cause = cause;
  }
}

export const storageService = {
  async getOnboardingCompleted(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.onboardingCompleted);
      return value === 'true';
    } catch (cause) {
      throw new StorageError('온보딩 상태를 불러오지 못했습니다.', cause);
    }
  },

  async setOnboardingCompleted(value: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.onboardingCompleted,
        value ? 'true' : 'false',
      );
    } catch (cause) {
      throw new StorageError('온보딩 상태를 저장하지 못했습니다.', cause);
    }
  },

  /** Readings CRUD — Phase 5에서 완전 구현 */
  async getReadings(): Promise<unknown[]> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.readings);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (cause) {
      throw new StorageError('리딩 목록을 불러오지 못했습니다.', cause);
    }
  },

  async saveReadings(readings: unknown[]): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.readings,
        JSON.stringify(readings),
      );
    } catch (cause) {
      throw new StorageError('리딩을 저장하지 못했습니다.', cause);
    }
  },
};
