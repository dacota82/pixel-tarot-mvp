import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AppButton, InlineMessage, Screen, Spacer } from '../src/components/common';
import { COPY } from '../src/constants/copy';
import { colors, radii, spacing, touchTarget, typography } from '../src/constants/theme';
import { useReadingDraft } from '../src/store/ReadingDraftContext';
import type { QuestionCategory } from '../src/types';
import { QUESTION_CATEGORY_LABELS } from '../src/types';
import {
  MAX_QUESTION_LENGTH,
  validateQuestionText,
} from '../src/utils/validation';

const CATEGORIES: QuestionCategory[] = [
  'love',
  'career',
  'money',
  'relationship',
  'daily',
];

const CATEGORY_ICONS: Record<QuestionCategory, string> = {
  love: '♥',
  career: '◆',
  money: '¥',
  relationship: '◎',
  daily: '✦',
};

export default function QuestionScreen() {
  const router = useRouter();
  const { category, question, setCategory, setQuestion, setSelectedCards } =
    useReadingDraft();
  const [inlineError, setInlineError] = useState<string | null>(null);

  const questionError = useMemo(
    () => validateQuestionText(question),
    [question],
  );

  const handleShuffle = () => {
    if (!category) {
      setInlineError(COPY.categoryRequired);
      return;
    }
    if (questionError) {
      setInlineError(questionError);
      return;
    }
    setInlineError(null);
    setSelectedCards([]);
    router.push('/draw');
  };

  return (
    <Screen scroll contentStyle={styles.content}>
      <Text style={styles.title}>{COPY.questionTitle}</Text>
      <Text style={styles.subtitle}>{COPY.questionSubtitle}</Text>

      <Spacer size={spacing.lg} />

      <View style={styles.grid}>
        {CATEGORIES.map((key) => {
          const selected = category === key;
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => {
                setCategory(key);
                setInlineError(null);
              }}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipIcon, selected && styles.chipIconSelected]}>
                {CATEGORY_ICONS[key]}
              </Text>
              <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
                {QUESTION_CATEGORY_LABELS[key]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Spacer size={spacing.xl} />

      <Text style={styles.inputLabel}>{COPY.questionInputLabel}</Text>
      <TextInput
        value={question}
        onChangeText={(text) => {
          if (text.length <= MAX_QUESTION_LENGTH) {
            setQuestion(text);
          }
        }}
        placeholder={COPY.questionPlaceholder}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        multiline={false}
        maxLength={MAX_QUESTION_LENGTH}
        returnKeyType="done"
      />
      <Text style={styles.counter}>
        {question.length}/{MAX_QUESTION_LENGTH}
      </Text>

      <InlineMessage text={inlineError ?? questionError} tone="error" />

      <Spacer size={spacing.xl} />

      <AppButton label={COPY.shuffleCta} onPress={handleShuffle} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.md,
  },
  title: {
    ...typography.title,
    color: colors.primary,
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    width: '48%',
    minHeight: touchTarget.minHeight + 16,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  chipSelected: {
    backgroundColor: colors.tertiarySoft,
    borderColor: colors.primary,
  },
  chipIcon: {
    fontSize: 18,
    color: colors.secondary,
  },
  chipIconSelected: {
    color: colors.primary,
  },
  chipLabel: {
    ...typography.label,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  chipLabelSelected: {
    fontWeight: '700',
    color: colors.primary,
  },
  inputLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    borderBottomWidth: 2,
    borderBottomColor: colors.tertiarySoft,
    paddingVertical: spacing.sm,
    minHeight: touchTarget.minHeight,
  },
  counter: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
});
