import type { QuestionCategory, Reading, SelectedCard } from '../types';
import { StorageError, storageService } from './storageService';

function createId(): string {
  return `reading_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function isReading(value: unknown): value is Reading {
  if (!value || typeof value !== 'object') return false;
  const reading = value as Reading;
  return (
    typeof reading.id === 'string' &&
    typeof reading.category === 'string' &&
    typeof reading.summary === 'string' &&
    typeof reading.createdAt === 'string' &&
    Array.isArray(reading.selectedCards)
  );
}

export const readingService = {
  async list(): Promise<Reading[]> {
    const raw = await storageService.getReadings();
    return raw.filter(isReading).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  },

  async getById(id: string): Promise<Reading | null> {
    const readings = await this.list();
    return readings.find((reading) => reading.id === id) ?? null;
  },

  async getLatest(): Promise<Reading | null> {
    const readings = await this.list();
    return readings[0] ?? null;
  },

  async create(input: {
    category: QuestionCategory;
    question?: string;
    selectedCards: SelectedCard[];
    summary: string;
  }): Promise<Reading> {
    const reading: Reading = {
      id: createId(),
      category: input.category,
      question: input.question?.trim() ? input.question.trim() : undefined,
      selectedCards: input.selectedCards,
      summary: input.summary,
      createdAt: new Date().toISOString(),
    };

    try {
      const readings = await this.list();
      await storageService.saveReadings([reading, ...readings]);
      return reading;
    } catch (error) {
      if (error instanceof StorageError) throw error;
      throw new StorageError('리딩을 저장하지 못했습니다.', error);
    }
  },

  async remove(id: string): Promise<void> {
    try {
      const readings = await this.list();
      await storageService.saveReadings(
        readings.filter((reading) => reading.id !== id),
      );
    } catch (error) {
      if (error instanceof StorageError) throw error;
      throw new StorageError('리딩을 삭제하지 못했습니다.', error);
    }
  },
};
