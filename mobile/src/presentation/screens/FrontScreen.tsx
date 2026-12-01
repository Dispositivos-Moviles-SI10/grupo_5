import React, { useEffect } from 'react';
import { Text, StyleSheet, StatusBar, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Logo from '../components/Logo';
import { colors, typography, spacing } from '../theme';

const LOGO_SIZE = 96;

type Props = { onDone: () => void };

export default function FrontScreen({ onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <Pressable style={styles.container} onPress={onDone}>
        <StatusBar barStyle="light-content" />
        <Logo size={LOGO_SIZE} />
        <Text style={styles.title}>TrueMatch AI</Text>
        <Text style={styles.tagline}>Auditoría y Psicología de Creadores</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.brand },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  title: {
    marginTop: spacing.lg,
    ...typography.brand,
    color: colors.text.onBrand,
    textAlign: 'center',
  },
  tagline: {
    marginTop: spacing.lg,
    ...typography.secondary,
    color: colors.text.onBrandAccent,
    textAlign: 'center',
  },
});
