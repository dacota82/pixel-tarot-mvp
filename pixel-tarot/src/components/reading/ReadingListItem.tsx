import { Pressable, StyleSheet, Text, View, Image } from 'react-native';
import type { Reading } from '../../types';
import { QUESTION_CATEGORY_LABELS } from '../../types';
import { getTarotCardById } from '../../data/tarotCards';
import { getCardImageSource } from '../../data/cardImages';
import { colors, radii, spacing, typography } from '../../constants/theme';
import { formatReadingTime } from '../../utils/dateFormat';

interface ReadingListItemProps {
  reading: Reading;
  onPress: () => void;
}

export function ReadingListItem({ reading, onPress }: ReadingListItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {QUESTION_CATEGORY_LABELS[reading.category]}
          </Text>
        </View>
        <Text style={styles.time}>{formatReadingTime(reading.createdAt)}</Text>
      </View>

      {reading.question ? (
        <Text style={styles.question} numberOfLines={1}>
          {reading.question}
        </Text>
      ) : null}

      <Text style={styles.summary} numberOfLines={2}>
        {reading.summary}
      </Text>

      <View style={styles.thumbs}>
        {reading.selectedCards.slice(0, 3).map((selected) => {
          const card = getTarotCardById(selected.cardId);
          const source = card
            ? getCardImageSource(card.image) ?? getCardImageSource(card.id)
            : undefined;
          return (
            <View key={`${reading.id}-${selected.position}`} style={styles.thumb}>
              {source ? (
                <Image
                  source={source}
                  style={styles.thumbImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.thumbEmpty} />
              )}
              <Text style={styles.thumbName} numberOfLines={1}>
                {card?.nameKo ?? '—'}
              </Text>
            </View>
          );
        })}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceLowest,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.9,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryBadge: {
    backgroundColor: colors.tertiarySoft,
    borderRadius: radii.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  time: {
    ...typography.caption,
    color: colors.textMuted,
  },
  question: {
    ...typography.label,
    color: colors.textPrimary,
  },
  summary: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  thumbs: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  thumb: {
    alignItems: 'center',
    gap: 2,
    width: 48,
  },
  thumbImage: {
    width: 44,
    aspectRatio: 2 / 3,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  thumbEmpty: {
    width: 44,
    aspectRatio: 2 / 3,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  thumbName: {
    ...typography.caption,
    fontSize: 10,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
