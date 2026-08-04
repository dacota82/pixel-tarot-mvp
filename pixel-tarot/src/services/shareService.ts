import { Share } from 'react-native';
import type { QuestionCategory, SelectedCard } from '../types';
import { QUESTION_CATEGORY_LABELS, CARD_POSITION_LABELS } from '../types';
import { getTarotCardById } from '../data/tarotCards';

export class ShareError extends Error {
  constructor(message: string, readonly cause?: unknown) {
    super(message);
    this.name = 'ShareError';
  }
}

export type ShareOutcome = 'shared' | 'dismissed';

function buildShareMessage(input: {
  category: QuestionCategory;
  question?: string;
  selectedCards: SelectedCard[];
  summary: string;
}): string {
  const lines: string[] = [
    'Pixel Tarot — 오늘의 세 장',
    `주제: ${QUESTION_CATEGORY_LABELS[input.category]}`,
  ];

  if (input.question?.trim()) {
    lines.push(`질문: ${input.question.trim()}`);
  }

  lines.push('');
  for (const selected of input.selectedCards) {
    const card = getTarotCardById(selected.cardId);
    const label = CARD_POSITION_LABELS[selected.position];
    lines.push(
      `${label}: ${card ? `${card.nameKo} (${card.nameEn})` : selected.cardId}`,
    );
  }

  lines.push('');
  lines.push('종합 해석');
  lines.push(input.summary);
  lines.push('');
  lines.push('오락 및 자기성찰을 위한 콘텐츠입니다.');

  return lines.join('\n');
}

/**
 * Uses React Native Share (Expo Go compatible). No external CDN/assets.
 */
export const shareService = {
  async shareReading(input: {
    category: QuestionCategory;
    question?: string;
    selectedCards: SelectedCard[];
    summary: string;
  }): Promise<ShareOutcome> {
    const message = buildShareMessage(input);

    try {
      const result = await Share.share({
        message,
        title: 'Pixel Tarot',
      });

      if (result.action === Share.dismissedAction) {
        return 'dismissed';
      }
      return 'shared';
    } catch (cause) {
      throw new ShareError('공유에 실패했습니다. 잠시 후 다시 시도해 주세요.', cause);
    }
  },
};
