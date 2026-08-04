import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { createContext, useContext } from 'react';
import type { QuestionCategory, SelectedCard } from '../types';

export interface ReadingDraftState {
  category: QuestionCategory | null;
  question: string;
  selectedCards: SelectedCard[];
  setCategory: (category: QuestionCategory) => void;
  setQuestion: (question: string) => void;
  setSelectedCards: (cards: SelectedCard[]) => void;
  reset: () => void;
}

const ReadingDraftContext = createContext<ReadingDraftState | null>(null);

export function ReadingDraftProvider({ children }: { children: ReactNode }) {
  const [category, setCategoryState] = useState<QuestionCategory | null>(null);
  const [question, setQuestionState] = useState('');
  const [selectedCards, setSelectedCardsState] = useState<SelectedCard[]>([]);

  const setCategory = useCallback((next: QuestionCategory) => {
    setCategoryState(next);
  }, []);

  const setQuestion = useCallback((next: string) => {
    setQuestionState(next);
  }, []);

  const setSelectedCards = useCallback((cards: SelectedCard[]) => {
    setSelectedCardsState(cards);
  }, []);

  const reset = useCallback(() => {
    setCategoryState(null);
    setQuestionState('');
    setSelectedCardsState([]);
  }, []);

  const value = useMemo(
    () => ({
      category,
      question,
      selectedCards,
      setCategory,
      setQuestion,
      setSelectedCards,
      reset,
    }),
    [
      category,
      question,
      selectedCards,
      setCategory,
      setQuestion,
      setSelectedCards,
      reset,
    ],
  );

  return (
    <ReadingDraftContext.Provider value={value}>
      {children}
    </ReadingDraftContext.Provider>
  );
}

export function useReadingDraft(): ReadingDraftState {
  const ctx = useContext(ReadingDraftContext);
  if (!ctx) {
    throw new Error('useReadingDraft must be used within ReadingDraftProvider');
  }
  return ctx;
}
