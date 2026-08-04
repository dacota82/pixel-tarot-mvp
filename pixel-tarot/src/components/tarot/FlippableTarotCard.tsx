import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { TarotCard } from '../../types';
import { colors, radii, spacing, typography } from '../../constants/theme';
import { TarotCardFacePlaceholder } from './TarotCardFacePlaceholder';

interface FlippableTarotCardProps {
  card: TarotCard;
  flipped: boolean;
  onFlip: () => void;
  positionLabel: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Flip via scaleX (cross-platform safe). No complex physics.
 */
export function FlippableTarotCard({
  card,
  flipped,
  onFlip,
  positionLabel,
  style,
}: FlippableTarotCardProps) {
  const scaleX = useRef(new Animated.Value(1)).current;
  const [showFront, setShowFront] = useState(flipped);
  const animating = useRef(false);

  useEffect(() => {
    if (flipped === showFront) return;
    if (animating.current) return;

    animating.current = true;
    Animated.timing(scaleX, {
      toValue: 0,
      duration: 160,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (!finished) {
        animating.current = false;
        return;
      }
      setShowFront(flipped);
      Animated.timing(scaleX, {
        toValue: 1,
        duration: 160,
        useNativeDriver: true,
      }).start(() => {
        animating.current = false;
      });
    });
  }, [flipped, scaleX, showFront]);

  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.positionBadge}>
        <Text style={styles.positionText}>{positionLabel}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          showFront
            ? `${positionLabel} ${card.nameKo} 공개됨`
            : `${positionLabel} 카드 공개하기`
        }
        disabled={showFront}
        onPress={onFlip}
        style={styles.pressable}
      >
        <Animated.View style={[styles.cardFrame, { transform: [{ scaleX }] }]}>
          {showFront ? (
            <TarotCardFacePlaceholder card={card} />
          ) : (
            <View style={styles.backFill}>
              <Text style={styles.star}>✦</Text>
              <Text style={styles.tapHint}>탭하여 공개</Text>
              <Text style={styles.devMark}>PLACEHOLDER</Text>
            </View>
          )}
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  positionBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.backgroundSecondary,
  },
  positionText: {
    ...typography.label,
    color: colors.textSecondary,
  },
  pressable: {
    width: '100%',
    aspectRatio: 2 / 3,
  },
  cardFrame: {
    flex: 1,
    borderRadius: radii.card,
    overflow: 'hidden',
  },
  backFill: {
    flex: 1,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.sm,
  },
  star: {
    fontSize: 22,
    color: colors.secondary,
  },
  tapHint: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  devMark: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1,
    marginTop: spacing.xs,
  },
});
