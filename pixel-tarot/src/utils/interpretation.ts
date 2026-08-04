import type {
  CardPosition,
  QuestionCategory,
  SelectedCard,
  TarotCard,
} from '../types';
import { QUESTION_CATEGORY_LABELS } from '../types';
import { getTarotCardById } from '../data/tarotCards';

export interface CardInterpretation {
  position: CardPosition;
  card: TarotCard;
  keywords: string[];
  sentence: string;
  actionAdvice: string;
}

export interface ReadingInterpretation {
  cards: CardInterpretation[];
  summary: string;
  dailyAction: string;
}

const CATEGORY_LENS: Record<QuestionCategory, string> = {
  love: '연애와 감정의 흐름',
  career: '직장·진로에서의 선택',
  money: '금전과 자원 운용',
  relationship: '사람과의 관계',
  daily: '오늘의 마음가짐',
};

const POSITION_FOCUS: Record<CardPosition, string> = {
  past: '과거의 영향으로, 지금의 배경을 만든 흐름을 살펴보면',
  present: '현재의 상태에서 주목할 감정·환경·선택은',
  advice: '앞으로의 조언으로는, 단정 대신 이렇게 움직여 보면 좋습니다.',
};

function resolveOrderedCards(
  selectedCards: SelectedCard[],
): Array<{ position: CardPosition; card: TarotCard } | null> {
  const order: CardPosition[] = ['past', 'present', 'advice'];
  return order.map((position) => {
    const selected = selectedCards.find((item) => item.position === position);
    if (!selected) return null;
    const card = getTarotCardById(selected.cardId);
    if (!card) return null;
    return { position, card };
  });
}

/**
 * Category × position × base meaning → individual reading (local rules, no AI).
 * Avoids definitive fate / health / legal / financial judgments.
 */
export function interpretCard(
  card: TarotCard,
  position: CardPosition,
  category: QuestionCategory,
): { sentence: string; actionAdvice: string } {
  const lens = CATEGORY_LENS[category];

  if (position === 'past') {
    return {
      sentence: `${POSITION_FOCUS.past} ${card.baseMeaning} 이는 ${lens}을(를) 이해하는 단서가 됩니다.`,
      actionAdvice: card.actionAdvice,
    };
  }

  if (position === 'present') {
    return {
      sentence: `${POSITION_FOCUS.present} ${card.baseMeaning} ${lens} 맥락에서 스스로에게 질문을 던져 보세요.`,
      actionAdvice: card.actionAdvice,
    };
  }

  return {
    sentence: `${POSITION_FOCUS.advice} ${card.baseMeaning}`,
    actionAdvice: card.actionAdvice,
  };
}

export function buildSummary(
  category: QuestionCategory,
  selectedCards: SelectedCard[],
): string {
  const resolved = resolveOrderedCards(selectedCards);
  if (resolved.some((item) => item == null)) {
    return '세 장의 카드를 모두 선택한 뒤 종합 해석을 확인할 수 있습니다.';
  }

  const [past, present, advice] = resolved as Array<{
    position: CardPosition;
    card: TarotCard;
  }>;
  const lens = CATEGORY_LENS[category];
  const label = QUESTION_CATEGORY_LABELS[category];

  return (
    `${past.card.nameKo}이(가) 남긴 흐름 위에서, ` +
    `지금은 ${present.card.nameKo}의 관점으로 ${lens}을(를) 바라보는 것이 도움이 됩니다. ` +
    `${advice.card.nameKo}이(가) 제안하듯, 미래를 단정하기보다 ` +
    `${label} 영역에서 실행 가능한 작은 행동 하나로 다음 걸음을 정해 보세요. ` +
    `이 리딩은 가능성을 비추는 자기성찰의 도구입니다.`
  );
}

export function buildDailyAction(
  category: QuestionCategory,
  selectedCards: SelectedCard[],
): string {
  const advice = selectedCards.find((item) => item.position === 'advice');
  const card = advice ? getTarotCardById(advice.cardId) : undefined;
  if (card) {
    return `${card.actionAdvice} (${QUESTION_CATEGORY_LABELS[category]}에 맞춰 오늘 안에 실천해 보세요.)`;
  }
  return '오늘 할 수 있는 작은 행동 하나를 정해, 판단보다 실행에 무게를 두어 보세요.';
}

export function buildReadingInterpretation(
  category: QuestionCategory,
  selectedCards: SelectedCard[],
): ReadingInterpretation | null {
  const resolved = resolveOrderedCards(selectedCards);
  if (resolved.some((item) => item == null)) {
    return null;
  }

  const cards = (resolved as Array<{ position: CardPosition; card: TarotCard }>).map(
    ({ position, card }) => {
      const interpreted = interpretCard(card, position, category);
      return {
        position,
        card,
        keywords: card.keywords.slice(0, 3),
        sentence: interpreted.sentence,
        actionAdvice: interpreted.actionAdvice,
      };
    },
  );

  return {
    cards,
    summary: buildSummary(category, selectedCards),
    dailyAction: buildDailyAction(category, selectedCards),
  };
}
