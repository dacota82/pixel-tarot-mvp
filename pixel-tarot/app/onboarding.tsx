import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton, InlineMessage, Screen, Spacer } from '../src/components/common';
import { COPY } from '../src/constants/copy';
import { colors, spacing, typography } from '../src/constants/theme';
import { StorageError, storageService } from '../src/services/storageService';

export default function OnboardingScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStart = async () => {
    setError(null);
    setLoading(true);
    try {
      await storageService.setOnboardingCompleted(true);
      router.replace('/');
    } catch (e) {
      const message =
        e instanceof StorageError
          ? e.message
          : '시작 상태를 저장하지 못했습니다. 다시 시도해 주세요.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.brand}>{COPY.onboardingTitle}</Text>
        <Text style={styles.tagline}>{COPY.tagline}</Text>
      </View>

      <View style={styles.steps}>
        {COPY.onboardingSteps.map((step, index) => (
          <View key={step} style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepIndex}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <InlineMessage text={error} tone="error" />
        <Spacer size={spacing.sm} />
        <AppButton
          label={COPY.onboardingCta}
          loading={loading}
          onPress={handleStart}
        />
        {error ? (
          <>
            <Spacer size={spacing.sm} />
            <AppButton
              label="저장 없이 계속"
              variant="ghost"
              onPress={() => router.replace('/')}
            />
          </>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'space-between',
  },
  hero: {
    marginTop: spacing.xxl,
    alignItems: 'center',
  },
  brand: {
    ...typography.brand,
    color: colors.primary,
  },
  tagline: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  steps: {
    gap: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIndex: {
    ...typography.label,
    color: colors.onPrimary,
    fontWeight: '700',
  },
  stepText: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  footer: {
    marginBottom: spacing.lg,
  },
});
