import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CardInterpretation } from '../../utils/interpretation';
import { CARD_POSITION_LABELS } from '../../types';
import { colors, radii, spacing, typography } from '../../constants/theme';
import { TarotCardFacePlaceholder } from '../tarot';

interface CardInterpretationBlockProps {
  item: CardInterpretation;
  highlight?: boolean;
}

export function CardInterpretationBlock({
  item,
  highlight = false,
}: CardInterpretationBlockProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={[styles.wrap, highlight && styles.highlight]}>
      <TarotCardFacePlaceholder card={item.card} style={styles.card} />
      <Text style={styles.position}>{CARD_POSITION_LABELS[item.position]}</Text>
      <Text style={styles.nameKo}>{item.card.nameKo}</Text>
      <Text style={styles.nameEn}>{item.card.nameEn}</Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => setExpanded((prev) => !prev)}
        style={styles.toggle}
      >
        <Text style={styles.toggleLabel}>
          {expanded ? '접기' : '키워드·해석'}
        </Text>
      </Pressable>

      {expanded ? (
        <View style={styles.detail}>
          <Text style={styles.keywords}>{item.keywords.join(' · ')}</Text>
          <Text style={styles.sentence}>{item.sentence}</Text>
          <Text style={styles.advice}>{item.actionAdvice}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
  },
  highlight: {
    transform: [{ translateY: -6 }],
  },
  card: {
    width: '100%',
    aspectRatio: 2 / 3,
  },
  position: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  nameKo: {
    ...typography.label,
    color: colors.primary,
    fontWeight: '700',
    textAlign: 'center',
  },
  nameEn: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  toggle: {
    marginTop: spacing.xs,
    minHeight: 32,
    justifyContent: 'center',
  },
  toggleLabel: {
    ...typography.caption,
    color: colors.secondary,
  },
  detail: {
    marginTop: spacing.xs,
    gap: spacing.xs,
    width: '100%',
  },
  keywords: {
    ...typography.caption,
    color: colors.secondary,
    textAlign: 'center',
  },
  sentence: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  advice: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
