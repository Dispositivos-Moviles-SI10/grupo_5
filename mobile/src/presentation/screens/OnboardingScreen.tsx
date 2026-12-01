import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../theme';

const INPUT_HEIGHT = 52;

type Props = { onSubmit: (usuario: string) => void };

export default function OnboardingScreen({ onSubmit }: Props) {
  const [usuario, setUsuario] = useState('');
  const limpio = usuario.trim().replace(/^@/, '');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.content}>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Analiza al influencer ideal para tu campaña</Text>
            <Text style={styles.help}>
              Ingresa el usuario para validar su audiencia y personalidad.
            </Text>
          </View>

          <View style={styles.group}>
            <Text style={styles.label}>Usuario de redes sociales</Text>
            <TextInput
              value={usuario}
              onChangeText={setUsuario}
              placeholder="@usuario_tiktok"
              placeholderTextColor={colors.text.muted}
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
            />
          </View>

          <View style={styles.flex} />

          <PrimaryButton
            label="Cargar Datos"
            disabled={!limpio}
            onPress={() => onSubmit(limpio)}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.page },
  flex: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
    gap: spacing.xl,
  },
  title: { ...typography.titleLarge, color: colors.text.primary },
  titleBlock: { gap: spacing.sm },
  help: { ...typography.secondary, color: colors.text.secondary },
  group: { gap: spacing.sm },
  label: { ...typography.secondaryStrong, color: colors.text.primary },
  input: {
    backgroundColor: colors.bg.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radius.md,
    height: INPUT_HEIGHT,
    paddingHorizontal: spacing.lg,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.text.primary,
  },
});