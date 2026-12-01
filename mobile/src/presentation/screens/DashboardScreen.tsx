import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Line } from 'react-native-svg';
import { User } from 'lucide-react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, typography, spacing, radius, shadow } from '../theme';
import { useCreatorAnalysis } from '../hooks/useCreatorAnalysis';
import type { AudienceAudit } from '../../domain/audience-audit/AudienceAudit';
import { MIN_AUDIT_SAMPLE_SIZE } from '../../domain/audience-audit/AudienceAudit';
import type { BigFiveTrait } from '../../domain/creator-profiling/BigFiveProfile';
import { BIG_FIVE_TRAITS } from '../../domain/creator-profiling/BigFiveProfile';
import { computeBigFiveDistribution } from '../../domain/creator-profiling/BigFiveDistribution';

type Props = { onNext: () => void };

const AUDIT_SHORT_NOTE = 'Indicador estadístico. No prueba fraude ni autenticidad.';
const BIG_FIVE_DISTRIBUTION_NOTE = 'Distribución relativa entre los rasgos con evidencia.';

const TRAIT_LABELS: Record<BigFiveTrait, string> = {
  openness: 'Apertura',
  conscientiousness: 'Responsabilidad',
  extraversion: 'Extraversión',
  agreeableness: 'Amabilidad',
  neuroticism: 'Neuroticismo',
};

// Área del gráfico (viewBox 313 x 160), con margen para que la curva no se corte.
const CHART_W = 313;
const CHART_H = 160;
const CHART_PAD = 12;

const AVATAR_SIZE = 48;
const AVATAR_ICON_SIZE = 24;
const TRACK_HEIGHT = 8;
const LEGEND_LINE_W = 16;
const LEGEND_LINE_H = 3;
const LEGEND_ITEM_GAP = 6;
const LEGEND_LINE_RADIUS = 2;
const PERFIL_PADDING_VERTICAL = 14;
const PERFIL_GAP = 6;

function suave(p: [number, number][]) {
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x} ${c1y} ${c2x} ${c2y} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** Curvas observada y esperada (en % por dígito 1-9), o null si no hay distribución completa. */
function benfordPaths(audit: AudienceAudit | null) {
  const digits = [...(audit?.distribution ?? [])]
    .filter((d) => d.digit >= 1 && d.digit <= 9)
    .sort((a, b) => a.digit - b.digit);
  if (digits.length < 2) return null;
  const max = Math.max(...digits.flatMap((d) => [d.observedPercent, d.expectedPercent]), 1);
  const toPoints = (pick: (d: (typeof digits)[number]) => number): [number, number][] =>
    digits.map((d) => [
      ((d.digit - 1) / 8) * CHART_W,
      CHART_H - CHART_PAD - (pick(d) / max) * (CHART_H - 2 * CHART_PAD),
    ]);
  return {
    observed: suave(toPoints((d) => d.observedPercent)),
    expected: suave(toPoints((d) => d.expectedPercent)),
  };
}

/** Explica por qué no hay puntaje orgánico. */
function motivoSinPuntaje(audit: AudienceAudit | null): string {
  if (!audit) return 'El análisis no incluye la auditoría de audiencia.';
  if (audit.sampleSize === null) {
    return `No se pudo determinar cuántos valores válidos hay; se necesitan ${MIN_AUDIT_SAMPLE_SIZE}.`;
  }
  if (audit.sampleSize < MIN_AUDIT_SAMPLE_SIZE) {
    return `Muestra insuficiente: ${audit.sampleSize} valores válidos de ${MIN_AUDIT_SAMPLE_SIZE} necesarios.`;
  }
  return audit.warnings[0] ?? 'La muestra no permite calcular el puntaje.';
}

function Avatar({ uri }: { uri: string | null }) {
  // Las URLs de TikTok caducan: si la imagen falla, se muestra el ícono.
  const [failed, setFailed] = useState(false);
  return (
    <View style={styles.avatar}>
      {uri && !failed ? (
        <Image source={{ uri }} style={styles.avatarImg} onError={() => setFailed(true)} />
      ) : (
        <User size={AVATAR_ICON_SIZE} color={colors.text.accent} />
      )}
    </View>
  );
}

export default function DashboardScreen({ onNext }: Props) {
  const { creator } = useCreatorAnalysis();

  if (!creator) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <Text style={styles.sub}>No hay un análisis cargado.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const audit = creator.audit;
  const score = audit?.organicScore ?? null;
  const curvas = benfordPaths(audit);
  // Las barras muestran el reparto relativo (suma 100 %) solo entre los rasgos con puntaje.
  const distribucion = computeBigFiveDistribution(creator.bigFive);
  const rasgos = BIG_FIVE_TRAITS.map((t) => ({
    key: t,
    label: TRAIT_LABELS[t],
    scored: creator.bigFive.traits[t].score !== null,
    v: distribucion?.[t] ?? null,
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.hello} numberOfLines={1}>
              @{creator.username}
            </Text>
            <Text style={styles.sub}>Resultado del análisis</Text>
          </View>
          <Avatar uri={creator.profile.avatarUrl} />
        </View>

        <View style={styles.card}>
          <View style={{ gap: spacing.xs }}>
            <Text style={styles.cardTitle}>Autenticidad de Audiencia (Ley de Benford)</Text>
            {score !== null ? (
              <Text style={styles.organic}>Puntaje orgánico: {Math.round(score)}/100</Text>
            ) : (
              <>
                <Text style={styles.noScore}>Sin puntaje</Text>
                <Text style={styles.note}>{motivoSinPuntaje(audit)}</Text>
              </>
            )}
          </View>
          <View style={styles.chart}>
            {curvas ? (
              <Svg
                width="100%"
                height={CHART_H}
                viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                preserveAspectRatio="none"
              >
                {[0.5, CHART_H / 2, CHART_H - 0.5].map((y) => (
                  <Line
                    key={y}
                    x1={0}
                    x2={CHART_W}
                    y1={y}
                    y2={y}
                    stroke={colors.border.default}
                    strokeWidth={1}
                    strokeDasharray="4 4"
                  />
                ))}
                <Path
                  d={curvas.expected}
                  stroke={colors.chart.expected}
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  fill="none"
                />
                <Path
                  d={curvas.observed}
                  stroke={colors.chart.observed}
                  strokeWidth={3}
                  strokeLinecap="round"
                  fill="none"
                />
              </Svg>
            ) : (
              <View style={styles.chartEmpty}>
                <Text style={styles.note}>Sin datos de distribución por dígito.</Text>
              </View>
            )}
          </View>
          <View style={styles.axis}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <Text key={n} style={styles.axisText}>
                {n}
              </Text>
            ))}
          </View>
          {curvas && (
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendLine, { backgroundColor: colors.chart.observed }]} />
                <Text style={styles.legendText}>Observado</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendLine, { backgroundColor: colors.chart.expected }]} />
                <Text style={styles.legendText}>Esperado (Benford)</Text>
              </View>
              <Text style={styles.note}>% por primer dígito</Text>
            </View>
          )}
          <Text style={styles.note}>{AUDIT_SHORT_NOTE}</Text>
        </View>

        <View style={[styles.card, { gap: spacing.md }]}>
          <Text style={styles.cardTitle}>Análisis Psicológico (Big Five)</Text>
          <View style={{ gap: spacing.md }}>
            {rasgos.map((r) => (
              <View key={r.key} style={{ gap: spacing.sm }}>
                <View style={styles.row}>
                  <Text style={styles.rasgo}>{r.label}</Text>
                  {r.v !== null ? (
                    <Text style={styles.rasgoValue}>{r.v}%</Text>
                  ) : r.scored ? (
                    <Text style={styles.rasgoValue}>0%</Text>
                  ) : (
                    <Text style={styles.rasgoMissing}>Evidencia insuficiente</Text>
                  )}
                </View>
                <View style={styles.track}>
                  {r.v !== null && <View style={[styles.fill, { width: `${r.v}%` }]} />}
                </View>
              </View>
            ))}
            {distribucion && <Text style={styles.note}>{BIG_FIVE_DISTRIBUTION_NOTE}</Text>}
            <View style={styles.perfil}>
              <Text style={styles.perfilLabel}>Resumen generado por IA, no verificado</Text>
              <Text style={styles.perfilText}>
                {creator.bigFive.summary ?? 'La IA no generó un resumen para este perfil.'}
              </Text>
            </View>
          </View>
        </View>

        <PrimaryButton
          label="Ver Concordancia con Marcas"
          onPress={onNext}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.page },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.lg, gap: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  headerText: { flex: 1, gap: spacing.xs },
  hello: { ...typography.titleLarge, color: colors.text.primary },
  sub: { ...typography.secondary, color: colors.text.secondary },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.bg.soft,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImg: { width: AVATAR_SIZE, height: AVATAR_SIZE },
  card: {
    backgroundColor: colors.bg.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.lg,
    ...shadow.soft,
  },
  cardTitle: { ...typography.titleMedium, color: colors.text.primary },
  organic: { ...typography.bodyStrong, color: colors.text.success },
  noScore: { ...typography.bodyStrong, color: colors.text.secondary },
  note: { ...typography.note, color: colors.text.muted },
  chartEmpty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    backgroundColor: colors.bg.page,
    borderRadius: radius.md,
  },
  legend: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: spacing.sm, columnGap: spacing.lg },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: LEGEND_ITEM_GAP },
  legendLine: { width: LEGEND_LINE_W, height: LEGEND_LINE_H, borderRadius: LEGEND_LINE_RADIUS },
  legendText: { ...typography.note, color: colors.text.secondary },
  chart: {
    height: CHART_H,
    overflow: 'hidden',
  },
  axis: { flexDirection: 'row', justifyContent: 'space-between' },
  axisText: { ...typography.label, color: colors.text.muted },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  rasgo: { ...typography.secondaryStrong, color: colors.text.primary },
  rasgoValue: { ...typography.bodyStrong, color: colors.text.accent },
  rasgoMissing: { ...typography.note, color: colors.text.muted },
  track: {
    height: TRACK_HEIGHT,
    borderRadius: radius.full,
    backgroundColor: colors.bg.subtle,
    overflow: 'hidden',
  },
  fill: { height: TRACK_HEIGHT, borderRadius: radius.full, backgroundColor: colors.chart.observed },
  perfil: {
    backgroundColor: colors.bg.page,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: PERFIL_PADDING_VERTICAL,
    gap: PERFIL_GAP,
  },
  perfilLabel: { ...typography.note, color: colors.text.muted },
  perfilText: { ...typography.secondary, color: colors.text.primary },
});
