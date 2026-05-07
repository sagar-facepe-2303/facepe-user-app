/**
 * BankCard Component
 * Reusable component for displaying individual bank cards
 * Features gradient background, card details, and remove button
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Shadow, Layout } from '../constants/theme';

const BankCard = React.memo(({ card, onRemove, isActive }) => {
  return (
    <LinearGradient
      colors={[card.gradientStart, card.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.cardContainer,
        isActive && styles.activeCard,
        Shadow.card,
      ]}
    >
      {/* Bank Logo and Card Type */}
      <View style={styles.header}>
        <View style={styles.bankLogo}>
          <Text style={styles.bankLogoText}>{card.bankLogo}</Text>
        </View>
        <Text style={styles.cardType}>{card.cardType}</Text>
      </View>

      {/* Card Number */}
      <Text style={styles.cardNumber}>{card.cardNumber}</Text>

      {/* Balance Section */}
      <View style={styles.balanceSection}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={styles.balance}>{card.balance}</Text>
      </View>

      {/* Bottom Section: Valid Date, Status, Remove Button */}
      <View style={styles.footer}>
        <View style={styles.validDateSection}>
          <Text style={styles.validDateLabel}>Valid thru</Text>
          <Text style={styles.validDate}>{card.validDate}</Text>
        </View>

        <View style={styles.statusSection}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{card.status}</Text>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => onRemove && onRemove(card.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="trash-outline" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
});

const styles = StyleSheet.create({
  cardContainer: {
    width: Layout.cardWidth,
    height: Layout.cardHeight,
    borderRadius: Spacing.borderRadius.lg,
    padding: Spacing.padding.lg,
    marginRight: Spacing.margin.lg,
    justifyContent: 'space-between',
  },
  activeCard: {
    transform: [{ scale: 1.02 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankLogo: {
    width: 40,
    height: 40,
    borderRadius: Spacing.borderRadius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bankLogoText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
  cardType: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.white,
    opacity: 0.9,
  },
  cardNumber: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.white,
    letterSpacing: Typography.letterSpacing.wide,
  },
  balanceSection: {
    marginTop: Spacing.margin.sm,
  },
  balanceLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.white,
    opacity: 0.8,
  },
  balance: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.margin.sm,
  },
  validDateSection: {
    flex: 1,
  },
  validDateLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.white,
    opacity: 0.7,
  },
  validDate: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.white,
  },
  statusSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
    marginRight: 6,
  },
  statusText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.white,
  },
  removeButton: {
    padding: Spacing.padding.xs,
  },
});

export default BankCard;
