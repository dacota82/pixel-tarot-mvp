import {
  Image,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { TarotCard } from '../../types';
import { getCardImageSource } from '../../data/cardImages';
import { colors, radii, spacing, typography } from '../../constants/theme';

interface TarotCardFaceProps {
  card: TarotCard;
  style?: StyleProp<ViewStyle>;
  showLabels?: boolean;
}

/**
 * Card face artwork. Falls back to labeled placeholder if image key is missing.
 */
export function TarotCardFace({
  card,
  style,
  showLabels = true,
}: TarotCardFaceProps) {
  const source = getCardImageSource(card.image) ?? getCardImageSource(card.id);

  return (
    <View
      style={[styles.card, style]}
      accessibilityLabel={`${card.nameKo} 카드`}
    >
      {source ? (
        <Image source={source} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.fallback}>
          <Text style={styles.badge}>NO ART</Text>
          <Text style={styles.nameEn} numberOfLines={2}>
            {card.nameEn}
          </Text>
          <Text style={styles.nameKo}>{card.nameKo}</Text>
        </View>
      )}
      {showLabels && source ? (
        <View style={styles.caption}>
          <Text style={styles.captionKo}>{card.nameKo}</Text>
          <Text style={styles.captionEn}>{card.nameEn}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** @deprecated Use TarotCardFace — kept as alias during transition */
export const TarotCardFacePlaceholder = TarotCardFace;

const styles = StyleSheet.create({
  card: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surfaceLowest,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  badge: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1,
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
  caption: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    backgroundColor: 'rgba(251, 249, 245, 0.92)',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  captionKo: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    textAlign: 'center',
  },
  captionEn: {
    ...typography.caption,
    fontSize: 10,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
