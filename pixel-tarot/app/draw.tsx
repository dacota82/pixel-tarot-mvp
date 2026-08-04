import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../src/components/common';
import { InlineMessage } from '../src/components/common/InlineMessage';
import { CardBackPlaceholder } from '../src/components/tarot';
import { COPY } from '../src/constants/copy';
import { colors, layout, radii, spacing, typography } from '../src/constants/theme';
import { getAllTarotCards } from '../src/data/tarotCards';
import { useReadingDraft } from '../src/store/ReadingDraftContext';
import type { CardPosition, TarotCard } from '../src/types';
import { shuffle } from '../src/utils/shuffle';
import {
  REQUIRED_CARD_COUNT,
  validateSelectedCards,
} from '../src/utils/validation';

const POSITIONS: CardPosition[] = ['past', 'present', 'advice'];

export default function DrawScreen() {
  const router = useRouter();
  const { category, selectedCards, setSelectedCards } = useReadingDraft();
  const [deck, setDeck] = useState<TarotCard[]>([]);
  const [shuffling, setShuffling] = useState(true);
  const [inlineError, setInlineError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!category) {
        router.replace('/question');
        return;
      }

      setShuffling(true);
      setInlineError(null);
      setSelectedCards([]);

      const timer = setTimeout(() => {
        setDeck(shuffle(getAllTarotCards()));
        setShuffling(false);
      }, 450);

      return () => clearTimeout(timer);
    }, [category, router, setSelectedCards]),
  );

  const selectedIds = useMemo(
    () => selectedCards.map((item) => item.cardId),
    [selectedCards],
  );

  const canComplete = selectedCards.length === REQUIRED_CARD_COUNT;

  const toggleCard = (cardId: string) => {
    setInlineError(null);
    const existingIndex = selectedCards.findIndex((item) => item.cardId === cardId);

    if (existingIndex >= 0) {
      const remaining = selectedCards.filter((item) => item.cardId !== cardId);
      setSelectedCards(
        remaining.map((item, index) => ({
          cardId: item.cardId,
          position: POSITIONS[index],
        })),
      );
      return;
    }

    if (selectedCards.length >= REQUIRED_CARD_COUNT) {
      return;
    }

    setSelectedCards([
      ...selectedCards,
      { cardId, position: POSITIONS[selectedCards.length] },
    ]);
  };

  const handleComplete = () => {
    const error = validateSelectedCards(selectedCards);
    if (error) {
      setInlineError(error);
      return;
    }
    router.push('/confirm');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>{COPY.drawTitle}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.instruction}>
          {COPY.drawInstruction1}
          {'\n'}
          {COPY.drawInstruction2}
        </Text>

        <View style={styles.selectionBox}>
          <Text style={styles.selectionLabel}>{COPY.drawSelectionLabel}</Text>
          <Text style={styles.selectionCount}>
            <Text style={styles.selectionCountStrong}>{selectedCards.length}</Text>
            {' / '}
            {REQUIRED_CARD_COUNT}
          </Text>

          <View style={styles.slotRow}>
            {POSITIONS.map((position, index) => {
              const selected = selectedCards[index];
              return (
                <View key={position} style={styles.slot}>
                  <Text style={styles.slotLabel}>
                    {COPY.positionShort[position]}
                  </Text>
                  {selected ? (
                    <CardBackPlaceholder
                      size="sm"
                      selected
                      selectionOrder={index + 1}
                    />
                  ) : (
                    <View style={styles.slotEmpty} />
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {shuffling ? (
          <Text style={styles.shuffling}>{COPY.drawShuffling}</Text>
        ) : (
          <View style={styles.grid}>
            {deck.map((card) => {
              const orderIndex = selectedIds.indexOf(card.id);
              const selected = orderIndex >= 0;
              const locked =
                !selected && selectedCards.length >= REQUIRED_CARD_COUNT;

              return (
                <Pressable
                  key={card.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected, disabled: locked }}
                  disabled={locked}
                  onPress={() => toggleCard(card.id)}
                  style={[
                    styles.gridItem,
                    selected && styles.gridItemSelected,
                    locked && styles.gridItemLocked,
                  ]}
                >
                  <CardBackPlaceholder
                    size="md"
                    label="BACK"
                    selected={selected}
                    selectionOrder={selected ? orderIndex + 1 : undefined}
                    style={styles.gridCard}
                  />
                </Pressable>
              );
            })}
          </View>
        )}

        {inlineError ? <InlineMessage text={inlineError} tone="error" /> : null}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.footer}>
        <AppButton
          label={`${COPY.drawComplete} →`}
          variant="inverse"
          disabled={!canComplete}
          onPress={handleComplete}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  header: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(201, 197, 206, 0.35)',
  },
  title: {
    ...typography.title,
    fontSize: 20,
    color: colors.onPrimary,
  },
  scroll: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  instruction: {
    ...typography.body,
    color: 'rgba(255,255,255,0.78)',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  selectionBox: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(201, 197, 206, 0.3)',
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  selectionLabel: {
    ...typography.caption,
    color: colors.secondarySoft,
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  selectionCount: {
    ...typography.title,
    color: colors.onPrimary,
  },
  selectionCountStrong: {
    fontWeight: '700',
  },
  slotRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  slot: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  slotLabel: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.7)',
  },
  slotEmpty: {
    width: 44,
    aspectRatio: 2 / 3,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
  shuffling: {
    ...typography.body,
    color: colors.secondarySoft,
    textAlign: 'center',
    marginVertical: spacing.xxl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  gridItem: {
    width: '31%',
    alignItems: 'center',
  },
  gridItemSelected: {
    transform: [{ translateY: -6 }],
  },
  gridItemLocked: {
    opacity: 0.45,
  },
  gridCard: {
    width: '100%',
  },
  bottomSpacer: {
    height: 88,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: 'rgba(24, 21, 52, 0.92)',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(201, 197, 206, 0.2)',
  },
});
