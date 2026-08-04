import type { QuestionCategory, SelectedCard } from '../types';

export const MAX_QUESTION_LENGTH = 80;
export const REQUIRED_CARD_COUNT = 3;

export function isValidCategory(
  value: string | null | undefined,
): value is QuestionCategory {
  return (
    value === 'love' ||
    value === 'career' ||
    value === 'money' ||
    value === 'relationship' ||
    value === 'daily'
  );
}

export function validateQuestionText(question: string): string | null {
  if (question.length > MAX_QUESTION_LENGTH) {
    return `질문은 ${MAX_QUESTION_LENGTH}자까지 입력할 수 있습니다.`;
  }
  return null;
}

export function validateSelectedCards(
  selected: SelectedCard[],
): string | null {
  if (selected.length < REQUIRED_CARD_COUNT) {
    return '카드를 세 장 선택해 주세요.';
  }
  if (selected.length > REQUIRED_CARD_COUNT) {
    return '카드는 세 장만 선택할 수 있습니다.';
  }

  const ids = selected.map((s) => s.cardId);
  if (new Set(ids).size !== ids.length) {
    return '같은 카드는 중복으로 선택할 수 없습니다.';
  }

  const positions = selected.map((s) => s.position);
  const expected = ['past', 'present', 'advice'];
  if (expected.some((p) => !positions.includes(p as SelectedCard['position']))) {
    return '과거·현재·조언 순서로 카드를 선택해 주세요.';
  }

  return null;
}
