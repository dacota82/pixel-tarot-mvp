import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton, InlineMessage, Screen } from '../src/components/common';
import { FlippableTarotCard } from '../src/components/tarot';
import { COPY } from '../src/constants/copy';
import { colors, spacing, typography } from '../src/constants/theme';
import { getTarotCardById } from '../src/data/tarotCards';
import { useReadingDraft } from '../src/store/ReadingDraftContext';
import type { CardPosition } from '../src/types';
import {
  REQUIRED_CARD_COUNT,
  validateSelectedCards,
} from '../src/utils/validation';

const ORDER: CardPosition[] = ['past', 'present', 'advice'];

export default function ConfirmScreen() {
  const router = useRouter();
  const { category, selectedCards } = useReadingDraft();
  const [revealed, setRevealed] = useState<Record<CardPosition, boolean>>({
    past: false,
    present: false,
    advice: false,
  });
  const [inlineError, setInlineError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!category) {
        router.replace('/question');
        return;
      }
      if (validateSelectedCards(selectedCards)) {
        router.replace('/draw');
        return;
      }
      setRevealed({ past: false, present: false, advice: false });
      setInlineError(null);
    }, [category, router, selectedCards]),
  );

  const cardsByPosition = useMemo(() => {
    return ORDER.map((position) => {
      const selected = selectedCards.find((item) => item.position === position);
      const card = selected ? getTarotCardById(selected.cardId) : undefined;
      return { position, card };
    });
  }, [selectedCards]);

  const revealedCount = ORDER.filter((position) => revealed[position]).length;
  const allRevealed = revealedCount === REQUIRED_CARD_COUNT;

  const handleFlip = (position: CardPosition) => {
    if (revealed[position]) return;
    setInlineError(null);
    setRevealed((prev) => ({ ...prev, [position]: true }));
  };

  const handleViewReading = () => {
    if (!allRevealed) {
      setInlineError(COPY.confirmNeedReveal);
      return;
    }
    router.push('/result');
  };

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>{COPY.confirmProgress}</Text>
        <Text style={styles.progressValue}>
          {revealedCount}/{REQUIRED_CARD_COUNT} 장 선택됨
        </Text>
      </View>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${(revealedCount / REQUIRED_CARD_COUNT) * 100}%` },
          ]}
        />
      </View>

      <Text style={styles.hint}>{COPY.confirmHint}</Text>

      <View style={styles.row}>
        {cardsByPosition.map(({ position, card }) => {
          if (!card) {
            return <View key={position} style={styles.missing} />;
          }
          return (
            <FlippableTarotCard
              key={position}
              card={card}
              positionLabel={COPY.positionShort[position]}
              flipped={revealed[position]}
              onFlip={() => handleFlip(position)}
            />
          );
        })}
      </View>

      <InlineMessage text={inlineError} tone="error" />

      <View style={styles.footer}>
        <AppButton
          label={COPY.confirmViewReading}
          disabled={!allRevealed}
          onPress={handleViewReading}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'flex-start',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    ...typography.label,
    color: colors.textSecondary,
  },
  progressValue: {
    ...typography.label,
    color: colors.textPrimary,
  },
  progressTrack: {
    height: 4,
    backgroundColor: colors.surface,
    borderRadius: 2,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  hint: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  missing: {
    flex: 1,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
});
