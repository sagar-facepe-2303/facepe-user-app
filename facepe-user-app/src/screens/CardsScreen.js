/**
 * CardsScreen Component
 * Main screen displaying "Your Cards" with carousel, actions, and features
 * Implements the complete UI as shown in the design mockup
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Shadow } from '../constants/theme';
import { cardsData, featureCardsData, actionButtonsData } from '../data/cards';
import CardCarousel from '../components/CardCarousel';
import ActionButton from '../components/ActionButton';
import FeatureCard from '../components/FeatureCard';
import BottomSheetModal from '../components/BottomSheetModal';
import AddCardForm from '../components/AddCardForm';

const CardsScreen = () => {
  const insets = useSafeAreaInsets();
  const [cards, setCards] = useState(cardsData);
  const [showAddCardModal, setShowAddCardModal] = useState(false);

  // Handle card removal
  const handleRemoveCard = useCallback((cardId) => {
    setCards((prevCards) => prevCards.filter((card) => card.id !== cardId));
  }, []);

  // Handle action button press
  const handleActionPress = useCallback((buttonId) => {
    console.log('Action button pressed:', buttonId);
    // Open add card modal for "Add new card" button
    if (buttonId === '2') {
      setShowAddCardModal(true);
    }
  }, []);

  // Handle feature card press
  const handleFeaturePress = useCallback((featureId) => {
    console.log('Feature card pressed:', featureId);
    // Add navigation or feature logic
  }, []);

console.log('CardsScreen rendered with cards:', actionButtonsData);

  // Handle card form submission
  const handleCardSubmit = useCallback(async (formData) => {
    console.log('Card submitted:', formData);
    // Add new card to the list
    const newCard = {
      id: Date.now().toString(),
      bankName: 'New Card',
      bankLogo: 'NC',
      cardNumber: formData.cardNumber,
      balance: '$0.00',
      validDate: formData.expiry,
      status: 'Active',
      gradientStart: '#6B4C9A',
      gradientEnd: '#8B6FB8',
      cardType: 'Visa',
    };
    setCards((prevCards) => [...prevCards, newCard]);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      <View style={[styles.content, { paddingBottom: insets.bottom + 60 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Section */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <View style={styles.headerText}>
              <Text style={styles.title}>Your cards</Text>
              <Text style={styles.subtitle}>
                Managing {cards.length} active card{cards.length !== 1 ? 's' : ''}
              </Text>
            </View>
          </View>

          {/* Card Carousel Section */}
          <CardCarousel cards={cards} onRemoveCard={handleRemoveCard} />

          {/* Action Buttons Section */}
          <View style={styles.actionsContainer}>
            {actionButtonsData.map((button) => (
              <ActionButton
                key={button.id}
                button={button}
                onPress={handleActionPress}
              />
            ))}
          </View>

          {/* Feature Cards Section */}
          <View style={styles.featuresSection}>
            <Text style={styles.sectionTitle}>Features</Text>
            {featureCardsData.map((feature) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                onPress={handleFeaturePress}
              />
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Add Card Bottom Sheet Modal */}
      <BottomSheetModal
        visible={showAddCardModal}
        onClose={() => setShowAddCardModal(false)}
        snapPoints={['60%']}
      >
        <AddCardForm
          onSubmit={handleCardSubmit}
          onClose={() => setShowAddCardModal(false)}
        />
      </BottomSheetModal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.padding.lg,
    paddingTop: Spacing.padding.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.margin.lg,
  },
  backButton: {
    padding: Spacing.padding.sm,
    marginRight: Spacing.margin.md,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.margin.xl,
    marginBottom: Spacing.margin.xl,
  },
  featuresSection: {
    marginTop: Spacing.margin.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.margin.md,
  },
});

export default CardsScreen;
