import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, StatusBar, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Logo from '../components/Logo';
import PrimaryButton from '../components/PrimaryButton';
import { useCreatorAnalysis } from '../hooks/useCreatorAnalysis';
import { colors, typography, spacing, radius } from '../theme';

type Props = { usuario: string; onDone: () => void; onBack: () => void };

const STEPS = [
  'Leyendo videos recientes de TikTok...',
  'Aplicando Ley de Benford...',
  'Analizando rasgos Big Five (IA)...',
];

const SPINNER_SIZE = 180;
const STROKE = 14;
const LOGO_SIZE = 96;
const DOT_SIZE = 6;
const USER_PILL_PADDING_VERTICAL = 6;
const PROGRESS_GAP = 40;
const R = (SPINNER_SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export default function LoadingScreen({ usuario, onDone, onBack }: Props) {
  const [active, setActive] = useState(0);
  const spin = useRef(new Animated.Value(0)).current;
  const { status, errorMessage, analyze } = useCreatorAnalysis();
  const failed = status === 'error';

  // Lanza el análisis real y navega al Dashboard solo cuando termina bien.
  useEffect(() => {
    let mounted = true;
    analyze(usuario).then((ok) => {
      if (ok && mounted) onDone();
    });
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario]);

  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1600,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
    const t1 = setInterval(
      () => setActive((a) => Math.min(a + 1, STEPS.length - 1)),
      1500
    );
    return () => {
      clearInterval(t1);
      spin.stopAnimation();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Analizando a</Text>
          <View style={styles.userBlock}>
            <Text style={styles.userText}>@{usuario}</Text>
          </View>
        </View>

        {failed ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>No se pudo completar el análisis</Text>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : (
        <View style={styles.progress}>
          <View style={styles.spinner}>
            <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ rotate }] }]}>
              <Svg width={SPINNER_SIZE} height={SPINNER_SIZE} viewBox={`0 0 ${SPINNER_SIZE} ${SPINNER_SIZE}`}>
                <Defs>
                  <LinearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor={colors.text.onBrandAccent} />
                    <Stop offset="0.5" stopColor={colors.action.positive} />
                    <Stop offset="1" stopColor={colors.action.primary} />
                  </LinearGradient>
                </Defs>
                <Circle cx={SPINNER_SIZE / 2} cy={SPINNER_SIZE / 2} r={R} stroke={colors.bg.brandCard} strokeWidth={STROKE} fill="none" />
                <Circle
                  cx={SPINNER_SIZE / 2}
                  cy={SPINNER_SIZE / 2}
                  r={R}
                  stroke="url(#g)"
                  strokeWidth={STROKE}
                  fill="none"
                  strokeDasharray={`${C * 0.75} ${C}`}
                  strokeLinecap="round"
                />
              </Svg>
            </Animated.View>
            <Logo size={LOGO_SIZE} />
          </View>

          <View style={styles.steps}>
            {STEPS.map((s, i) => (
              <View key={s} style={styles.step}>
                <View style={styles.dot} />
                <Text
                  style={[
                    styles.stepText,
                    i <= active && styles.stepTextReached,
                    i === active && styles.stepTextActive,
                  ]}
                >
                  {s}
                </Text>
              </View>
            ))}
          </View>
        </View>
        )}

        <View style={styles.flex} />
        {failed ? (
          <PrimaryButton label="Volver" onPress={onBack} />
        ) : (
          <Text style={styles.footer}>
            Si no hay un análisis guardado, puede tardar varios minutos...
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.brand },
  flex: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
    gap: spacing.xl,
  },
  header: { gap: spacing.md },
  title: { ...typography.titleLarge, color: colors.text.onBrand },
  userBlock: {
    alignSelf: 'flex-start',
    backgroundColor: colors.bg.brandCard,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: USER_PILL_PADDING_VERTICAL,
  },
  userText: { ...typography.secondaryStrong, color: colors.text.onBrandAccent },
  progress: { alignItems: 'center', gap: PROGRESS_GAP, paddingVertical: spacing.xl },
  spinner: { width: SPINNER_SIZE, height: SPINNER_SIZE, alignItems: 'center', justifyContent: 'center' },
  steps: { alignSelf: 'stretch', gap: spacing.xs, paddingHorizontal: spacing.xl },
  step: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  dot: { width: DOT_SIZE, height: DOT_SIZE, borderRadius: radius.full, backgroundColor: colors.text.onBrandAccent },
  stepText: { flex: 1, ...typography.secondary, color: colors.chart.expected },
  stepTextReached: { color: colors.text.onBrand },
  stepTextActive: { ...typography.secondaryStrong },
  errorBox: {
    backgroundColor: colors.bg.brandCard,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  errorTitle: { ...typography.bodyStrong, color: colors.text.onBrand },
  errorText: { ...typography.secondary, color: colors.chart.expected },
  footer: { ...typography.note, color: colors.chart.expected, textAlign: 'center' },
});