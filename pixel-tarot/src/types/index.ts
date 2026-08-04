export interface TarotCard {
  id: string;
  nameEn: string;
  nameKo: string;
  image: string;
  keywords: string[];
  baseMeaning: string;
  actionAdvice: string;
}

export type QuestionCategory =
  | 'love'
  | 'career'
  | 'money'
  | 'relationship'
  | 'daily';

export type CardPosition = 'past' | 'present' | 'advice';

export interface SelectedCard {
  position: CardPosition;
  cardId: string;
}

export interface Reading {
  id: string;
  category: QuestionCategory;
  question?: string;
  selectedCards: SelectedCard[];
  summary: string;
  createdAt: string;
}

export const QUESTION_CATEGORY_LABELS: Record<QuestionCategory, string> = {
  love: '연애',
  career: '직장·진로',
  money: '금전',
  relationship: '인간관계',
  daily: '오늘의 조언',
};

export const CARD_POSITION_LABELS: Record<CardPosition, string> = {
  past: '과거의 영향',
  present: '현재의 상태',
  advice: '앞으로의 조언',
};
