import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, typography, radius } from '../theme';

const BUTTON_HEIGHT = 56;

type Props = {
  label: string;
  onPress?: () => void;
  backgroundColor?: string;
  textColor?: string;
  height?: number;
  disabled?: boolean;
  style?: ViewStyle;
};

export default function PrimaryButton({
  label,
  onPress,
  backgroundColor = colors.action.primary,
  textColor = colors.text.onPrimary,
  height = BUTTON_HEIGHT,
  disabled,
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor, height },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  text: { ...typography.button },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.85 },
});