import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, spacing, typography } from '../../constants/theme';

type CardSize = 'sm' | 'md' | 'lg';

const SIZE_MAP: Record<CardSize, number> = {
  sm: 44,
  md: 96,
  lg: 140,
};

interface CardBackPlaceholderProps {
  label?: string;
  size?: CardSize;
  selected?: boolean;
  selectionOrder?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Dev-only card back placeholder — not a production tarot face asset.
 */
export function CardBackPlaceholder({
  label = 'BACK',
  size = 'lg',
  selected = false,
  selectionOrder,
  style,
}: CardBackPlaceholderProps) {
  const width = SIZE_MAP[size];

  return (
    <View
      style={[
        styles.card,
        { width },
        selected && styles.selected,
        style,
      ]}
      accessibilityLabel="개발용 카드 뒷면 플레이스홀더"
    >
      <View style={styles.inner}>
        <Text style={[styles.star, size === 'sm' && styles.starSm]}>✦</Text>
        {size !== 'sm' ? <Text style={styles.dev}>{label}</Text> : null}
      </View>
      {selectionOrder != null ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{selectionOrder}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    aspectRatio: 2 / 3,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceLowest,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  selected: {
    borderColor: colors.secondarySoft,
    borderWidth: 2,
  },
  inner: {
    ...StyleSheet.absoluteFill,
    margin: spacing.xs,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  star: {
    fontSize: 22,
    color: colors.secondary,
  },
  starSm: {
    fontSize: 12,
  },
  dev: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    ...typography.caption,
    color: colors.onPrimary,
    fontWeight: '700',
    fontSize: 11,
  },
});
