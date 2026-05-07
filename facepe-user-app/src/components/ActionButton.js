/**
 * ActionButton Component
 * Reusable button component for primary and outline actions
 * Supports both filled and outline variants
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Shadow, Layout } from '../constants/theme';

const ActionButton = React.memo(({ button, onPress }) => {
  const isFilled = button.variant === 'filled';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isFilled ? styles.filledButton : styles.outlineButton,
      ]}
      onPress={() => onPress && onPress(button.id)}
      activeOpacity={0.7}
    >
      <Ionicons
        name={button.icon}
        size={20}
        color={isFilled ? Colors.white : Colors.primary}
        style={styles.icon}
      />
      <Text
        style={[
          styles.buttonText,
          isFilled ? styles.filledButtonText : styles.outlineButtonText,
        ]}
      >
        {button.title}
      </Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.padding.md,
    paddingHorizontal: Spacing.padding.lg,
    borderRadius: Spacing.borderRadius.md,
    marginHorizontal: Spacing.margin.sm,
    minHeight: 50,
  },
  filledButton: {
    backgroundColor: Colors.primary,
    ...Shadow.sm,
  },
  outlineButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  icon: {
    marginRight: Spacing.margin.sm,
  },
  buttonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  filledButtonText: {
    color: Colors.white,
  },
  outlineButtonText: {
    color: Colors.primary,
  },
});

export default ActionButton;
