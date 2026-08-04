import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors, radii, spacing, touchTarget, typography } from '../../constants/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse';

interface AppButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function AppButton({
  label,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  ...rest
}: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        variant === 'inverse' && styles.inverse,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === 'primary' || variant === 'inverse'
              ? variant === 'inverse'
                ? colors.primary
                : colors.onPrimary
              : colors.primary
          }
        />
      ) : (
        <Text
          style={[
            styles.label,
            variant === 'primary' && styles.labelOnPrimary,
            variant === 'secondary' && styles.labelSecondary,
            variant === 'ghost' && styles.labelGhost,
            variant === 'inverse' && styles.labelInverse,
            isDisabled && styles.labelDisabled,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: touchTarget.minHeight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.secondary,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  inverse: {
    backgroundColor: colors.surfaceLowest,
  },
  disabled: {
    backgroundColor: colors.disabled,
    borderColor: colors.disabled,
  },
  pressed: {
    opacity: 0.88,
  },
  label: {
    ...typography.button,
  },
  labelOnPrimary: {
    color: colors.onPrimary,
  },
  labelSecondary: {
    color: colors.secondary,
  },
  labelGhost: {
    color: colors.primary,
  },
  labelInverse: {
    color: colors.primary,
  },
  labelDisabled: {
    color: colors.disabledText,
  },
});

/** Simple spacer helper for screens */
export function Spacer({ size = spacing.md }: { size?: number }) {
  return <View style={{ height: size }} />;
}
