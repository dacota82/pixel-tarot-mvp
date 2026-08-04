import type { TarotCard } from '../types';

/**
 * MVP Major Arcana — 8 cards, upright only.
 * image: local asset key (placeholder until licensed pixel art is confirmed)
 */
export const TAROT_CARDS: TarotCard[] = [
  {
    id: 'the-fool',
    nameEn: 'The Fool',
    nameKo: '바보',
    image: 'the-fool',
    keywords: ['시작', '자유', '모험'],
    baseMeaning:
      '새로운 출발과 열린 마음이 지금 상황을 바라보는 중요한 배경이 됩니다.',
    actionAdvice: '작은 첫걸음을 정해 오늘 안에 한 번만 실행해 보세요.',
  },
  {
    id: 'the-magician',
    nameEn: 'The Magician',
    nameKo: '마법사',
    image: 'the-magician',
    keywords: ['의지', '자원', '집중'],
    baseMeaning:
      '이미 가진 능력과 자원을 어떻게 쓰느냐가 흐름을 바꾸는 열쇠입니다.',
    actionAdvice: '지금 쓸 수 있는 자원 하나를 골라 구체적으로 활용해 보세요.',
  },
  {
    id: 'the-high-priestess',
    nameEn: 'The High Priestess',
    nameKo: '여사제',
    image: 'the-high-priestess',
    keywords: ['직관', '침묵', '통찰'],
    baseMeaning:
      '겉으로 드러난 정보보다, 내면의 감각과 여유 있는 관찰이 필요합니다.',
    actionAdvice: '결정 전에 10분만 조용히 생각하며 진짜 감정을 적어 보세요.',
  },
  {
    id: 'the-empress',
    nameEn: 'The Empress',
    nameKo: '여황제',
    image: 'the-empress',
    keywords: ['돌봄', '풍요', '성장'],
    baseMeaning:
      '자신을 돌보고 환경을 가꾸는 태도가 안정과 성장의 토대가 됩니다.',
    actionAdvice: '몸과 마음에 도움이 되는 작은 돌봄 행동을 하나 실천해 보세요.',
  },
  {
    id: 'the-chariot',
    nameEn: 'The Chariot',
    nameKo: '전차',
    image: 'the-chariot',
    keywords: ['추진', '방향', '결단'],
    baseMeaning:
      '목표를 향한 분명한 방향과 꾸준한 추진력이 현재 흐름을 이끕니다.',
    actionAdvice: '오늘 우선순위 하나를 정하고, 방해 요소를 잠시 치워 보세요.',
  },
  {
    id: 'strength',
    nameEn: 'Strength',
    nameKo: '힘',
    image: 'strength',
    keywords: ['인내', '용기', '부드러운 힘'],
    baseMeaning:
      '강압보다 차분한 인내와 자기 신뢰가 상황을 다루는 힘이 됩니다.',
    actionAdvice: '불편한 감정을 억누르지 말고, 친절한 말로 스스로에게 말해 보세요.',
  },
  {
    id: 'the-hermit',
    nameEn: 'The Hermit',
    nameKo: '은둔자',
    image: 'the-hermit',
    keywords: ['성찰', '거리', '지혜'],
    baseMeaning:
      '잠시 물러나 스스로에게 질문하는 시간이 더 깊은 이해를 만듭니다.',
    actionAdvice: '혼자만의 짧은 시간을 확보하고, 핵심 질문을 한 문장으로 적어 보세요.',
  },
  {
    id: 'the-star',
    nameEn: 'The Star',
    nameKo: '별',
    image: 'the-star',
    keywords: ['희망', '회복', '영감'],
    baseMeaning:
      '어려움 뒤에도 회복과 희망의 여지를 바라보는 관점이 열려 있습니다.',
    actionAdvice: '오늘 감사하거나 기대하는 점 하나를 기록하며 마음을 환기해 보세요.',
  },
];

export function getTarotCardById(id: string): TarotCard | undefined {
  return TAROT_CARDS.find((card) => card.id === id);
}

export function getAllTarotCards(): TarotCard[] {
  return [...TAROT_CARDS];
}
