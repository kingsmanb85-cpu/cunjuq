import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../../src/LanguageContext';
import { challengeQuestions, type ChallengeId } from '../../src/locales';
import { colors, radii, spacing, typography } from '../../src/theme';

const challengeOptions: { id: ChallengeId; title: 'gameSkill' | 'gameProblem' | 'gameCareer'; description: 'gameSkillDescription' | 'gameProblemDescription' | 'gameCareerDescription' }[] = [
  { id: 'skill', title: 'gameSkill', description: 'gameSkillDescription' },
  { id: 'problem', title: 'gameProblem', description: 'gameProblemDescription' },
  { id: 'career', title: 'gameCareer', description: 'gameCareerDescription' },
];

export default function ChallengeScreen() {
  const { t, language } = useLanguage();
  const [activeChallenge, setActiveChallenge] = useState<ChallengeId | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const questions = activeChallenge ? challengeQuestions[language][activeChallenge] : [];
  const finished = activeChallenge !== null && questionIndex >= questions.length;

  const start = (id: ChallengeId) => {
    setActiveChallenge(id);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
  };

  const selectAnswer = (answer: number) => {
    if (selectedAnswer !== null || finished) return;
    setSelectedAnswer(answer);
    if (answer === questions[questionIndex].answer) setScore((current) => current + 1);
  };

  const next = () => {
    setSelectedAnswer(null);
    setQuestionIndex((current) => current + 1);
  };

  if (!activeChallenge) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={typography.title}>{t.challengeTitle}</Text>
          <Text style={typography.muted}>{t.challengeBody}</Text>
          {challengeOptions.map((option) => (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              onPress={() => start(option.id)}
              style={styles.gameCard}
            >
              <Text style={styles.gameTitle}>{t[option.title]}</Text>
              <Text style={typography.muted}>{t[option.description]}</Text>
              <Text style={styles.startText}>{t.gameStart} →</Text>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  const titleKey = challengeOptions.find((option) => option.id === activeChallenge)?.title ?? 'gameSkill';
  if (finished) {
    const resultText = score === questions.length
      ? t.gamePerfect
      : score >= Math.ceil(questions.length / 2)
        ? t.gameStrong
        : t.gameKeepGoing;
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={typography.title}>{t.gameResult}</Text>
          <Text style={typography.heading}>{t[titleKey]}</Text>
          <Text style={styles.score}>{t.gameScore}: {score} / {questions.length}</Text>
          <Text style={typography.body}>{resultText}</Text>
          <Pressable accessibilityRole="button" onPress={() => start(activeChallenge)} style={styles.primaryButton}>
            <Text style={styles.primaryText}>{t.gameRestart}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => setActiveChallenge(null)} style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>{t.gameBack}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const question = questions[questionIndex];
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.heading}>{t[titleKey]}</Text>
        <Text style={typography.muted}>{t.gameQuestion} {questionIndex + 1} / {questions.length}</Text>
        <Text style={styles.question}>{question.question}</Text>
        <View style={styles.choices}>
          {question.choices.map((choice, index) => {
            const isSelected = selectedAnswer === index;
            const correct = selectedAnswer !== null && index === question.answer;
            return (
              <Pressable
                key={`${questionIndex}-${index}`}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => selectAnswer(index)}
                style={[
                  styles.choice,
                  isSelected && styles.choiceSelected,
                  correct && styles.choiceCorrect,
                  isSelected && !correct && styles.choiceIncorrect,
                ]}
              >
                <Text style={styles.choiceText}>{choice}</Text>
              </Pressable>
            );
          })}
        </View>
        {selectedAnswer !== null ? (
          <>
            <Text style={selectedAnswer === question.answer ? styles.correct : styles.incorrect}>
              {selectedAnswer === question.answer ? t.gameCorrect : t.gameIncorrect}
            </Text>
            <Text style={typography.muted}>{question.explanation}</Text>
            <Pressable accessibilityRole="button" onPress={next} style={styles.primaryButton}>
              <Text style={styles.primaryText}>{questionIndex === questions.length - 1 ? t.gameFinish : t.gameNext}</Text>
            </Pressable>
          </>
        ) : null}
        <Text style={typography.muted}>{t.gameScore}: {score}</Text>
        <Pressable accessibilityRole="button" onPress={() => setActiveChallenge(null)} style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>{t.gameBack}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.md },
  gameCard: { padding: spacing.lg, gap: spacing.sm, backgroundColor: colors.surface, borderRadius: radii.lg },
  gameTitle: { ...typography.heading },
  startText: { color: colors.primary, fontWeight: '800', marginTop: spacing.xs },
  question: { ...typography.heading, marginVertical: spacing.sm },
  choices: { gap: spacing.sm },
  choice: { padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  choiceSelected: { borderColor: colors.primary },
  choiceCorrect: { backgroundColor: '#E8F5EC', borderColor: '#248A48' },
  choiceIncorrect: { backgroundColor: '#FCEDEC', borderColor: colors.danger },
  choiceText: { ...typography.body },
  correct: { color: '#18743A', fontWeight: '800' },
  incorrect: { color: colors.danger, fontWeight: '800' },
  score: { ...typography.heading, color: colors.primary },
  primaryButton: { minHeight: 52, borderRadius: radii.md, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.md },
  primaryText: { color: colors.surface, fontWeight: '800' },
  secondaryButton: { minHeight: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.md },
  secondaryText: { color: colors.primary, fontWeight: '700' },
});
