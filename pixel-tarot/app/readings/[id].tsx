import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AppButton, InlineMessage, Screen, Spacer } from '../../src/components/common';
import { TarotCardFacePlaceholder } from '../../src/components/tarot';
import { COPY } from '../../src/constants/copy';
import { colors, radii, spacing, typography } from '../../src/constants/theme';
import { getTarotCardById } from '../../src/data/tarotCards';
import { readingService } from '../../src/services/readingService';
import { ShareError, shareService } from '../../src/services/shareService';
import { StorageError } from '../../src/services/storageService';
import type { Reading } from '../../src/types';
import {
  CARD_POSITION_LABELS,
  QUESTION_CATEGORY_LABELS,
} from '../../src/types';
import { formatReadingDateTime } from '../../src/utils/dateFormat';

export default function ReadingDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const readingId = Array.isArray(id) ? id[0] : id;

  const [reading, setReading] = useState<Reading | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [infoTone, setInfoTone] = useState<'ok' | 'error' | 'info'>('info');
  const [deleting, setDeleting] = useState(false);
  const [sharing, setSharing] = useState(false);

  const load = useCallback(async () => {
    if (!readingId) {
      setReading(null);
      setError(COPY.readingsNotFound);
      setLoading(false);
      return;
    }

    setError(null);
    try {
      const found = await readingService.getById(readingId);
      if (!found) {
        setReading(null);
        setError(COPY.readingsNotFound);
      } else {
        setReading(found);
      }
    } catch (e) {
      setReading(null);
      setError(
        e instanceof StorageError ? e.message : COPY.readingsLoadFailed,
      );
    } finally {
      setLoading(false);
    }
  }, [readingId]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void load();
    }, [load]),
  );

  const handleDelete = () => {
    if (!reading) return;

    Alert.alert(COPY.readingsDeleteTitle, COPY.readingsDeleteMessage, [
      { text: COPY.readingsDeleteCancel, style: 'cancel' },
      {
        text: COPY.readingsDeleteConfirm,
        style: 'destructive',
        onPress: async () => {
          setDeleting(true);
          setError(null);
          setInfo(null);
          try {
            await readingService.remove(reading.id);
            router.replace('/readings');
          } catch (e) {
            setError(
              e instanceof StorageError
                ? e.message
                : COPY.readingsDeleteFailed,
            );
          } finally {
            setDeleting(false);
          }
        },
      },
    ]);
  };

  const handleShare = async () => {
    if (!reading) return;
    setSharing(true);
    setInfo(null);
    setError(null);
    try {
      const outcome = await shareService.shareReading({
        category: reading.category,
        question: reading.question,
        selectedCards: reading.selectedCards,
        summary: reading.summary,
      });
      if (outcome === 'dismissed') {
        setInfo(COPY.resultShareDismissed);
        setInfoTone('info');
      } else {
        setInfo(COPY.resultShareOk);
        setInfoTone('ok');
      }
    } catch (e) {
      setError(
        e instanceof ShareError ? e.message : COPY.resultShareFailed,
      );
    } finally {
      setSharing(false);
    }
  };

  if (loading) {
    return (
      <Screen contentStyle={styles.centered}>
        <ActivityIndicator color={colors.primary} />
      </Screen>
    );
  }

  if (!reading) {
    return (
      <Screen contentStyle={styles.centered}>
        <Text style={styles.error}>{error ?? COPY.readingsNotFound}</Text>
        <Spacer />
        <AppButton
          label={COPY.navHistory}
          onPress={() => router.replace('/readings')}
        />
        <Spacer size={spacing.sm} />
        <AppButton
          label={COPY.navHome}
          variant="secondary"
          onPress={() => router.replace('/')}
        />
      </Screen>
    );
  }

  return (
    <Screen scroll contentStyle={styles.content}>
      <Text style={styles.meta}>{formatReadingDateTime(reading.createdAt)}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {QUESTION_CATEGORY_LABELS[reading.category]}
        </Text>
      </View>

      {reading.question ? (
        <Text style={styles.question}>{reading.question}</Text>
      ) : (
        <Text style={styles.questionMuted}>작성된 질문이 없습니다.</Text>
      )}

      <View style={styles.cardsRow}>
        {reading.selectedCards.map((selected) => {
          const card = getTarotCardById(selected.cardId);
          return (
            <View key={selected.position} style={styles.cardCol}>
              <Text style={styles.position}>
                {CARD_POSITION_LABELS[selected.position]}
              </Text>
              {card ? (
                <TarotCardFacePlaceholder card={card} style={styles.card} />
              ) : (
                <View style={styles.missingCard}>
                  <Text style={styles.error}>카드 없음</Text>
                </View>
              )}
              {card ? (
                <Text style={styles.cardName}>{card.nameKo}</Text>
              ) : null}
            </View>
          );
        })}
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>{COPY.resultSynthesis}</Text>
        <Text style={styles.panelBody}>{reading.summary}</Text>
      </View>

      <InlineMessage text={error} tone="error" />
      <InlineMessage text={info} tone={infoTone} />

      <AppButton
        label={COPY.resultShare}
        variant="secondary"
        loading={sharing}
        disabled={deleting}
        onPress={handleShare}
      />
      <Spacer size={spacing.sm} />
      <AppButton
        label={COPY.readingsDelete}
        variant="secondary"
        loading={deleting}
        disabled={sharing}
        onPress={handleDelete}
      />
      <Spacer size={spacing.sm} />
      <AppButton
        label={COPY.navHistory}
        variant="ghost"
        onPress={() => router.replace('/readings')}
      />
      <AppButton
        label={COPY.navHome}
        variant="ghost"
        onPress={() => router.replace('/')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.tertiarySoft,
    borderRadius: radii.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
  question: {
    ...typography.title,
    fontSize: 20,
    color: colors.primary,
  },
  questionMuted: {
    ...typography.body,
    color: colors.textMuted,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cardCol: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  position: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    aspectRatio: 2 / 3,
  },
  missingCard: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardName: {
    ...typography.label,
    color: colors.primary,
    textAlign: 'center',
  },
  panel: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  panelTitle: {
    ...typography.title,
    fontSize: 18,
    color: colors.primary,
  },
  panelBody: {
    ...typography.body,
    color: colors.textPrimary,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
    textAlign: 'center',
  },
});
