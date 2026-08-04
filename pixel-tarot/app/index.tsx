import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AppButton, Screen, Spacer } from '../src/components/common';
import { CardBackPlaceholder } from '../src/components/tarot';
import { COPY } from '../src/constants/copy';
import { colors, radii, spacing, typography } from '../src/constants/theme';
import { readingService } from '../src/services/readingService';
import { storageService } from '../src/services/storageService';
import type { Reading } from '../src/types';
import { QUESTION_CATEGORY_LABELS } from '../src/types';

export default function HomeScreen() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [latest, setLatest] = useState<Reading | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        try {
          const done = await storageService.getOnboardingCompleted();
          if (!active) return;
          if (!done) {
            router.replace('/onboarding');
            return;
          }
          try {
            const reading = await readingService.getLatest();
            if (active) setLatest(reading);
          } catch {
            if (active) setLatest(null);
          }
          setChecking(false);
        } catch {
          if (active) setChecking(false);
        }
      })();
      return () => {
        active = false;
      };
    }, [router]),
  );

  if (checking) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.top}>
        <Text style={styles.brand}>{COPY.brand}</Text>
        <Text style={styles.tagline}>{COPY.tagline}</Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.headline}>{COPY.homeHeadline}</Text>
        <Text style={styles.subtitle}>{COPY.homeSubtitle}</Text>
        <Spacer size={spacing.lg} />
        <CardBackPlaceholder label="PLACEHOLDER" />
      </View>

      <View style={styles.actions}>
        <AppButton
          label={COPY.startReading}
          onPress={() => router.push('/question')}
        />
        <Spacer size={spacing.sm} />
        <AppButton
          label={COPY.pastReadings}
          variant="secondary"
          onPress={() => router.push('/readings')}
        />
      </View>

      <Pressable
        style={styles.recent}
        disabled={!latest}
        onPress={() => {
          if (latest) router.push(`/readings/${latest.id}`);
        }}
      >
        <Text style={styles.recentTitle}>{COPY.recentReading}</Text>
        {latest ? (
          <>
            <Text style={styles.recentMeta}>
              {QUESTION_CATEGORY_LABELS[latest.category]}
              {latest.question ? ` · ${latest.question}` : ''}
            </Text>
            <Text style={styles.recentSummary} numberOfLines={2}>
              {latest.summary}
            </Text>
          </>
        ) : (
          <Text style={styles.recentEmpty}>{COPY.noRecentReading}</Text>
        )}
      </Pressable>

      <View style={styles.tabBar}>
        <Pressable style={styles.tabActive} accessibilityRole="button">
          <Text style={styles.tabActiveLabel}>{COPY.navHome}</Text>
        </Pressable>
        <Pressable
          style={styles.tab}
          accessibilityRole="button"
          onPress={() => router.push('/readings')}
        >
          <Text style={styles.tabLabel}>{COPY.navHistory}</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    justifyContent: 'space-between',
  },
  top: {
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  brand: {
    ...typography.brand,
    color: colors.primary,
  },
  tagline: {
    ...typography.caption,
    color: colors.secondary,
    marginTop: spacing.xs,
    letterSpacing: 1,
  },
  hero: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  headline: {
    ...typography.title,
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  actions: {
    width: '100%',
  },
  recent: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  recentTitle: {
    ...typography.label,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  recentMeta: {
    ...typography.caption,
    color: colors.secondary,
    marginBottom: spacing.xs,
  },
  recentSummary: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  recentEmpty: {
    ...typography.caption,
    color: colors.textMuted,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.md,
  },
  tabActive: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.md,
    backgroundColor: colors.primary,
  },
  tabLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  tabActiveLabel: {
    ...typography.caption,
    color: colors.onPrimary,
    fontWeight: '700',
  },
});
