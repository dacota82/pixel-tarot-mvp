import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import type { TarotCard } from '../../types';
import { colors, radii, spacing, typography } from '../../constants/theme';

interface TarotCardFacePlaceholderProps {
  card: TarotCard;
  style?: StyleProp<ViewStyle>;
}

/**
 * Temporary face placeholder until licensed pixel art is approved.
 * Must not be mistaken for a final production asset.
 */
export function TarotCardFacePlaceholder({
  card,
  style,
}: TarotCardFacePlaceholderProps) {
  return (
    <View
      style={[styles.card, style]}
      accessibilityLabel={`${card.nameKo} 플레이스홀더 앞면`}
    >
      <Text style={styles.badge}>PLACEHOLDER</Text>
      <Text style={styles.nameEn} numberOfLines={2}>
        {card.nameEn}
      </Text>
      <Text style={styles.nameKo}>{card.nameKo}</Text>
      <View style={styles.keywords}>
        {card.keywords.slice(0, 3).map((keyword) => (
          <Text key={keyword} style={styles.keyword}>
            {keyword}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surfaceLowest,
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  badge: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  nameEn: {
    ...typography.label,
    color: colors.primary,
    textAlign: 'center',
    fontWeight: '700',
  },
  nameKo: {
    ...typography.body,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  keywords: {
    marginTop: spacing.sm,
    gap: 2,
    alignItems: 'center',
  },
  keyword: {
    ...typography.caption,
    color: colors.secondary,
  },
});
