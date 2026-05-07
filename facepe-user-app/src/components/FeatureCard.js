/**
 * FeatureCard Component
 * Reusable component for displaying feature cards with icons
 * Used for showcasing app features like Identity Management, Glance to Pay
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Shadow, Layout } from '../constants/theme';

const FeatureCard = React.memo(({ feature, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.container, Shadow.md]}
      onPress={() => onPress && onPress(feature.id)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: `${feature.color}15` }]}>
        <Ionicons name={feature.icon} size={28} color={feature.color} />
      </View>
      <Text style={styles.title}>{feature.title}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {feature.description}
      </Text>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={Colors.textTertiary}
        style={styles.chevron}
      />
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Spacing.borderRadius.md,
    padding: Spacing.padding.lg,
    marginBottom: Spacing.margin.md,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: Spacing.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.margin.md,
  },
  title: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  description: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: Typography.lineHeight.tight,
  },
  chevron: {
    position: 'absolute',
    right: Spacing.padding.lg,
  },
});

export default FeatureCard;
