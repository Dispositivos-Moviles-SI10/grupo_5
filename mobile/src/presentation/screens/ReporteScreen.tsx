import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MessageCircle, ChevronDown, ChevronUp } from 'lucide-react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, typography, spacing, radius, shadow } from '../theme';
import { useCreatorAnalysis } from '../hooks/useCreatorAnalysis';
import type { AudienceAudit } from '../../domain/audience-audit/AudienceAudit';
import {
  DEFAULT_AUDIT_DISCLAIMER,
  MIN_AUDIT_SAMPLE_SIZE,
} from '../../domain/audience-audit/AudienceAudit';

type Props = { onNext: () => void };

const AUDIT_SHORT_NOTE = 'Indicador estadístico. No prueba fraude ni autenticidad.';

const ICON_BOX_SIZE = 48;
const TONE_ICON_SIZE = 24;
const CHEVRON_SIZE = 18;
const TOGGLE_HEIGHT = 44;
const CHIP_PADDING_VERTICAL = 6;

function textoMuestra(audit: AudienceAudit): string {
  if (audit.sampleSize === null) return 'No se pudo determinar el tamaño de la muestra.';
  const total = audit.totalRecords !== null ? ` de ${audit.totalRecords} registros` : '';
  return `${audit.sampleSize} valores válidos${total} (mínimo recomendado: ${MIN_AUDIT_SAMPLE_SIZE}).`;
}

export default function ReporteScreen({ onNext }: Props) {
  const { creator } = useCreatorAnalysis();
  const [detallesAbiertos, setDetallesAbiertos] = useState(false);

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

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={{ gap: spacing.xs }}>
          <Text style={styles.title}>Reporte de concordancia</Text>
          <Text style={styles.sub}>Perfil comercial de @{creator.username}</Text>
        </View>

        <View style={[styles.block, styles.toneRow]}>
          <View style={styles.iconWrap}>
            <MessageCircle size={TONE_ICON_SIZE} color={colors.action.primary} />
          </View>
          <View style={styles.highlightText}>
            <Text style={styles.highlightTitle}>Tono de comunicación</Text>
            <Text style={styles.highlightBody}>
              {creator.communicationTone ?? 'La IA no identificó un tono de comunicación.'}
            </Text>
          </View>
        </View>

        <View style={[styles.block, { gap: spacing.lg }]}>
          <Text style={styles.blockTitle}>Intereses</Text>
          {creator.interests.length === 0 ? (
            <Text style={styles.body}>La IA no identificó intereses para este perfil.</Text>
          ) : (
            <View style={styles.chips}>
              {creator.interests.map((interes, i) => (
                <View key={`${interes}-${i}`} style={styles.chip}>
                  <Text style={styles.chipText}>{interes}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={[styles.block, { gap: spacing.md }]}>
          <Text style={styles.blockTitle}>Auditoría de audiencia</Text>
          {score !== null ? (
            <Text style={styles.organic}>Puntaje orgánico: {Math.round(score)}/100</Text>
          ) : (
            <Text style={styles.noScore}>Sin puntaje</Text>
          )}
          <Text style={styles.note}>{AUDIT_SHORT_NOTE}</Text>
          <Pressable
            style={styles.toggle}
            onPress={() => setDetallesAbiertos((v) => !v)}
            accessibilityRole="button"
            accessibilityState={{ expanded: detallesAbiertos }}
          >
            <Text style={styles.metric}>Ver detalles técnicos</Text>
            {detallesAbiertos ? (
              <ChevronUp size={CHEVRON_SIZE} color={colors.text.secondary} />
            ) : (
              <ChevronDown size={CHEVRON_SIZE} color={colors.text.secondary} />
            )}
          </Pressable>
          {detallesAbiertos && (
            <>
              {!audit ? (
                <Text style={styles.body}>El análisis no incluye la auditoría de audiencia.</Text>
              ) : (
                <>
                  <View style={{ gap: spacing.xs }}>
                    <Text style={styles.metric}>Tamaño de la muestra</Text>
                    <Text style={styles.body}>{textoMuestra(audit)}</Text>
                  </View>
                  <View style={{ gap: spacing.xs }}>
                    <Text style={styles.metric}>Advertencias</Text>
                    {audit.warnings.length === 0 ? (
                      <Text style={styles.body}>Sin advertencias.</Text>
                    ) : (
                      audit.warnings.map((w, i) => (
                        <Text key={i} style={styles.body}>
                          • {w}
                        </Text>
                      ))
                    )}
                  </View>
                </>
              )}
              <Text style={styles.note}>{audit?.disclaimer ?? DEFAULT_AUDIT_DISCLAIMER}</Text>
            </>
          )}
        </View>

        <PrimaryButton label="Ver Sectores Compatibles" onPress={onNext} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.page },
  content: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
    gap: spacing.xl,
  },
  title: { ...typography.titleLarge, color: colors.text.primary },
  sub: { ...typography.secondary, color: colors.text.secondary },
  block: {
    backgroundColor: colors.bg.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radius.lg,
    padding: spacing.xl,
    ...shadow.soft,
  },
  toneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  iconWrap: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    borderRadius: radius.md,
    backgroundColor: colors.bg.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightText: { flex: 1, gap: spacing.xs },
  highlightTitle: { ...typography.bodyStrong, color: colors.text.primary },
  highlightBody: { ...typography.secondary, color: colors.text.secondary },
  blockTitle: { ...typography.titleMedium, color: colors.text.primary },
  organic: { ...typography.bodyStrong, color: colors.text.success },
  noScore: { ...typography.bodyStrong, color: colors.text.secondary },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: TOGGLE_HEIGHT,
    gap: spacing.sm,
  },
  metric: { ...typography.secondaryStrong, color: colors.text.secondary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    backgroundColor: colors.bg.soft,
    borderRadius: radius.full,
    paddingVertical: CHIP_PADDING_VERTICAL,
    paddingHorizontal: spacing.md,
  },
  chipText: { ...typography.secondaryStrong, color: colors.text.accent },
  body: { ...typography.secondary, color: colors.text.primary },
  note: { ...typography.note, color: colors.text.muted },
});
