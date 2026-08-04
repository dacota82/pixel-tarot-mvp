import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { AppButton, InlineMessage, Screen, Spacer } from '../src/components/common';
import { CardInterpretationBlock } from '../src/components/reading';
import { COPY } from '../src/constants/copy';
import { colors, radii, spacing, typography } from '../src/constants/theme';
import { readingService } from '../src/services/readingService';
import { ShareError, shareService } from '../src/services/shareService';
import { StorageError } from '../src/services/storageService';
import { useReadingDraft } from '../src/store/ReadingDraftContext';
import { buildReadingInterpretation } from '../src/utils/interpretation';
import { validateSelectedCards } from '../src/utils/validation';

export default function ResultScreen() {
  const router = useRouter();
  const { category, question, selectedCards, reset } = useReadingDraft();
  const [message, setMessage] = useState<string | null>(null);
  const [messageTone, setMessageTone] = useState<'ok' | 'error' | 'info'>('info');
  const [saving, setSaving] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      setSavedId(null);
      if (!category || validateSelectedCards(selectedCards)) {
        setMessage(COPY.resultMissing);
        setMessageTone('error');
      } else {
        setMessage(null);
      }
    }, [category, selectedCards]),
  );

  const interpretation = useMemo(() => {
    if (!category || validateSelectedCards(selectedCards)) return null;
    return buildReadingInterpretation(category, selectedCards);
  }, [category, selectedCards]);

  const showMessage = (text: string, tone: 'ok' | 'error' | 'info') => {
    setMessage(text);
    setMessageTone(tone);
  };

  const handleSave = async () => {
    if (!category || !interpretation) {
      showMessage(COPY.resultMissing, 'error');
      return;
    }
    if (savedId) {
      showMessage(COPY.resultSaved, 'ok');
      return;
    }

    setSaving(true);
    try {
      const reading = await readingService.create({
        category,
        question,
        selectedCards,
        summary: interpretation.summary,
      });
      setSavedId(reading.id);
      showMessage(COPY.resultSaved, 'ok');
    } catch (error) {
      const text =
        error instanceof StorageError ? error.message : COPY.resultSaveFailed;
      showMessage(text, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleShare = async () => {
    if (!category || !interpretation) {
      showMessage(COPY.resultMissing, 'error');
      return;
    }

    setSharing(true);
    try {
      const outcome = await shareService.shareReading({
        category,
        question,
        selectedCards,
        summary: interpretation.summary,
      });
      if (outcome === 'dismissed') {
        showMessage(COPY.resultShareDismissed, 'info');
      } else {
        showMessage(COPY.resultShareOk, 'ok');
      }
    } catch (error) {
      const text =
        error instanceof ShareError ? error.message : COPY.resultShareFailed;
      showMessage(text, 'error');
    } finally {
      setSharing(false);
    }
  };

  const handleDrawAgain = () => {
    Alert.alert(
      COPY.resultRedrawConfirmTitle,
      COPY.resultRedrawConfirmMessage,
      [
        { text: COPY.resultRedrawCancel, style: 'cancel' },
        {
          text: COPY.resultRedrawConfirm,
          style: 'destructive',
          onPress: () => {
            reset();
            router.replace('/question');
          },
        },
      ],
    );
  };

  const handleHome = () => {
    router.replace('/');
  };

  if (!interpretation) {
    return (
      <Screen contentStyle={styles.centered}>
        <Text style={styles.error}>{COPY.resultMissing}</Text>
        <Spacer />
        <AppButton label="카드 뽑기로" onPress={() => router.replace('/draw')} />
        <Spacer size={spacing.sm} />
        <AppButton
          label={COPY.resultHome}
          variant="secondary"
          onPress={handleHome}
        />
      </Screen>
    );
  }

  return (
    <Screen scroll contentStyle={styles.content}>
      <Text style={styles.brand}>{COPY.brand}</Text>
      <Text style={styles.title}>{COPY.resultTitle}</Text>
      <Text style={styles.subtitle}>{COPY.resultSubtitle}</Text>

      <View style={styles.cardsRow}>
        {interpretation.cards.map((item, index) => (
          <CardInterpretationBlock
            key={item.position}
            item={item}
            highlight={index === 1}
          />
        ))}
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>{COPY.resultSynthesis}</Text>
        <Text style={styles.panelBody}>{interpretation.summary}</Text>
      </View>

      <View style={styles.actionPanel}>
        <Text style={styles.actionTitle}>{COPY.resultDailyAction}</Text>
        <Text style={styles.panelBody}>{interpretation.dailyAction}</Text>
      </View>

      <InlineMessage text={message} tone={messageTone} />

      <View style={styles.ctaRow}>
        <AppButton
          label={COPY.resultSave}
          loading={saving}
          disabled={sharing}
          onPress={handleSave}
          style={styles.ctaHalf}
        />
        <AppButton
          label={COPY.resultShare}
          variant="secondary"
          loading={sharing}
          disabled={saving}
          onPress={handleShare}
          style={styles.ctaHalf}
        />
      </View>

      <AppButton
        label={COPY.resultDrawAgain}
        variant="ghost"
        onPress={handleDrawAgain}
      />
      <AppButton label={COPY.resultHome} variant="ghost" onPress={handleHome} />

      <Text style={styles.disclaimer}>{COPY.resultDisclaimer}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.md,
    gap: spacing.md,
    maxWidth: '100%',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  brand: {
    ...typography.brand,
    fontSize: 22,
    color: colors.primary,
    textAlign: 'center',
  },
  title: {
    ...typography.title,
    fontSize: 20,
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
    width: '100%',
  },
  panel: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    width: '100%',
  },
  actionPanel: {
    backgroundColor: colors.tertiarySoft,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    width: '100%',
  },
  panelTitle: {
    ...typography.title,
    fontSize: 18,
    color: colors.primary,
  },
  actionTitle: {
    ...typography.label,
    color: colors.primary,
  },
  panelBody: {
    ...typography.body,
    color: colors.textPrimary,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
  },
  ctaHalf: {
    flex: 1,
  },
  disclaimer: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  error: {
    ...typography.body,
    color: colors.danger,
    textAlign: 'center',
  },
});
