import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Check } from 'lucide-react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../theme';

const AVATAR_SIZE = 104;
const USER_ICON_SIZE = 52;
const BADGE_SIZE = 32;
const CHECK_ICON_SIZE = 16;
const BADGE_BORDER_WIDTH = 3;
const BADGE_OFFSET = -2;

type Props = { usuario: string; onHome: () => void };

export default function PropuestaScreen({ usuario, onHome }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.center}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <User size={USER_ICON_SIZE} color={colors.text.muted} />
            </View>
            <View style={styles.badge}>
              <Check size={CHECK_ICON_SIZE} color={colors.text.onPositive} />
            </View>
          </View>

          <Text style={styles.title}>¡Propuesta Enviada!</Text>
          <Text style={styles.desc}>
            Tu solicitud de colaboración ha sido entregada a @{usuario}. El creador revisará los
            detalles de tu campaña y se pondrá en contacto pronto.
          </Text>
        </View>

        <PrimaryButton
          label="Volver al Inicio"
          backgroundColor={colors.bg.subtle}
          textColor={colors.text.accent}
          onPress={onHome}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.page },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    gap: spacing.xl,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  avatarWrap: { width: AVATAR_SIZE, height: AVATAR_SIZE },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.bg.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    right: BADGE_OFFSET,
    bottom: BADGE_OFFSET,
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.action.positive,
    borderWidth: BADGE_BORDER_WIDTH,
    borderColor: colors.bg.page,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.titleLarge,
    color: colors.text.primary,
    textAlign: 'center',
  },
  desc: {
    ...typography.secondary,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
