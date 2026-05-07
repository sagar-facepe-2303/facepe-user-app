/**
 * GradientButton Component
 * Reusable button with linear gradient background
 * Supports loading state and disabled state
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, Shadow } from '../constants/addCardStyles';

const GradientButton = React.memo(({
  title,
  onPress,
  disabled = false,
  loading = false,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.button,
          disabled && styles.buttonDisabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.background} size="small" />
        ) : (
          <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>
            {title}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: Spacing.margin.xl,
  },
  button: {
    paddingVertical: Spacing.padding.md,
    borderRadius: Spacing.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.button,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.background,
  },
  buttonTextDisabled: {
    opacity: 0.7,
  },
});

export default GradientButton;
