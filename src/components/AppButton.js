import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

export default function AppButton({ title, onPress, variant = 'primary', disabled = false, style }) {
  const v = variantStyles[variant] || variantStyles.primary;
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[styles.base, v.container, disabled && styles.disabled, style]}
    >
      <Text style={[styles.text, v.text]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
  disabled: { opacity: 0.35 },
});

const variantStyles = {
  primary: {
    container: { backgroundColor: colors.green },
    text: { color: colors.navyText },
  },
  outline: {
    container: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.green },
    text: { color: colors.green },
  },
  ghost: {
    container: { backgroundColor: colors.surface2, borderWidth: 1, borderColor: colors.border },
    text: { color: colors.white },
  },
  review: {
    container: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.amber },
    text: { color: colors.amber },
  },
  danger: {
    container: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.danger },
    text: { color: colors.danger },
  },
};
