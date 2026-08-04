import { StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';

interface InlineMessageProps {
  text: string | null | undefined;
  tone?: 'ok' | 'error' | 'info';
}

export function InlineMessage({ text, tone = 'info' }: InlineMessageProps) {
  if (!text) return null;

  return (
    <Text
      style={[
        styles.base,
        tone === 'ok' && styles.ok,
        tone === 'error' && styles.error,
        tone === 'info' && styles.info,
      ]}
    >
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    ...typography.caption,
    textAlign: 'center',
    marginVertical: spacing.xs,
  },
  ok: {
    color: colors.success,
  },
  error: {
    color: colors.danger,
  },
  info: {
    color: colors.textSecondary,
  },
});
