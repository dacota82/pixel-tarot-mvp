import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReadingListItem } from '../../src/components/reading';
import { COPY } from '../../src/constants/copy';
import { colors, layout, radii, spacing, typography } from '../../src/constants/theme';
import { readingService } from '../../src/services/readingService';
import { StorageError } from '../../src/services/storageService';
import type { Reading } from '../../src/types';
import { formatReadingDate } from '../../src/utils/dateFormat';

type ListRow =
  | { type: 'header'; key: string; label: string }
  | { type: 'item'; key: string; reading: Reading };

export default function ReadingsScreen() {
  const router = useRouter();
  const [readings, setReadings] = useState<Reading[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const list = await readingService.list();
      setReadings(list);
    } catch (e) {
      const message =
        e instanceof StorageError ? e.message : COPY.readingsLoadFailed;
      setError(message);
      setReadings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void load();
    }, [load]),
  );

  const rows = useMemo(() => {
    const grouped = new Map<string, Reading[]>();
    for (const reading of readings) {
      const label = formatReadingDate(reading.createdAt);
      const bucket = grouped.get(label) ?? [];
      bucket.push(reading);
      grouped.set(label, bucket);
    }

    const next: ListRow[] = [];
    for (const [label, items] of grouped) {
      next.push({ type: 'header', key: `h-${label}`, label });
      for (const reading of items) {
        next.push({ type: 'item', key: reading.id, reading });
      }
    }
    return next;
  }, [readings]);

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={rows}
          keyExtractor={(item) => item.key}
          contentContainerStyle={[
            styles.listContent,
            rows.length === 0 && styles.listEmptyContent,
          ]}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.empty}>{COPY.readingsEmpty}</Text>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <Pressable
                style={styles.retry}
                onPress={() => {
                  setLoading(true);
                  void load();
                }}
              >
                <Text style={styles.retryText}>다시 불러오기</Text>
              </Pressable>
            </View>
          }
          renderItem={({ item }) => {
            if (item.type === 'header') {
              return <Text style={styles.section}>{item.label}</Text>;
            }
            return (
              <View style={styles.itemWrap}>
                <ReadingListItem
                  reading={item.reading}
                  onPress={() => router.push(`/readings/${item.reading.id}`)}
                />
              </View>
            );
          }}
        />
      )}

      <View style={styles.tabBar}>
        <Pressable
          style={styles.tab}
          accessibilityRole="button"
          onPress={() => router.replace('/')}
        >
          <Text style={styles.tabLabel}>{COPY.navHome}</Text>
        </Pressable>
        <Pressable style={styles.tabActive} accessibilityRole="button">
          <Text style={styles.tabActiveLabel}>{COPY.navHistory}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  listEmptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  section: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  itemWrap: {
    marginBottom: spacing.md,
  },
  emptyWrap: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  empty: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  error: {
    ...typography.caption,
    color: colors.danger,
    textAlign: 'center',
  },
  retry: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  retryText: {
    ...typography.label,
    color: colors.secondary,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
    backgroundColor: colors.background,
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
