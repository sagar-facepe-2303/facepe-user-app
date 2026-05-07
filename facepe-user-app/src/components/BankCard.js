/**
 * BankCard Component
 * Reusable component for displaying individual bank cards
 * Features gradient background, card details, and remove button
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Shadow, Layout } from '../constants/theme';

const BankCard = React.memo(({ card, onRemove, isActive }) => {
  return (
    <LinearGradient
      colors={['#F3F3FF', '#BAB8FE', '#EAE9FE']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.3 }}
      style={[
        styles.cardContainer,
        isActive && styles.activeCard,
        Shadow.card,
      ]}
    >
      {/* Card Type */}
      <View style={styles.header}>
        <Text style={styles.cardType}>{card.cardType}</Text>
      </View>

      {/* Card Number */}
      <View style={styles.cardNumberContainer}>
        <Ionicons name="card" size={20} color="#A368FF" style={styles.cardIcon} />
        <Text style={styles.cardNumber}>Via Discover it ••• {card.cardNumber.slice(-3)}</Text>
      </View>

      {/* Balance Section */}
      <View style={styles.balanceSection}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={styles.balance}>{card.balance}</Text>
      </View>

      {/* Bottom Section: Valid Date */}
      <View style={styles.footer}>
        <View style={styles.validDateSection}>
          <Text style={styles.validDateLabel}>Valid thru</Text>
          <Text style={styles.validDate}>{card.validDate}</Text>
        </View>
      </View>

      {/* Payment Message Section */}
      <View style={styles.paymentMessageContainer}>
        <Text style={styles.paymentMessageText}>You've successfully made over 1k+ secure payments.</Text>
        <TouchableOpacity
          onPress={() => onRemove && onRemove(card.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
});

const styles = StyleSheet.create({
  cardContainer: {
    width: Layout.cardWidth,
    height: Layout.cardHeight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F5F5F5',
    padding: Spacing.padding.lg,
    marginRight: Spacing.margin.lg,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    paddingBottom: 0,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: 16,
  },
  activeCard: {
    transform: [{ scale: 1.02 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  cardType: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.textPrimary,
    opacity: 0.9,
  },
  cardNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 0.2,
    borderColor: 'rgba(163, 104, 255, 0.40)',
    backgroundColor: 'rgba(250, 248, 255, 0.20)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  cardIcon: {
    marginRight: 5,
  },
  cardNumber: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
  },
  balanceSection: {
    marginTop: Spacing.margin.sm,
  },
  balanceLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    opacity: 0.8,
  },
  balance: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: Spacing.margin.sm,
  },
  validDateSection: {
    alignItems: 'flex-end',
  },
  validDate: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  validDateLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    opacity: 0.7,
  },
  paymentMessageContainer: {
    width: Layout.cardWidth,
    height: 51,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.padding.lg,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  paymentMessageText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textPrimary,
    flex: 1,
  },
  removeText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.error,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default BankCard;
