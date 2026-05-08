/**
 * AddCardForm Component
 * Complete form for adding new card with all UI elements
 * Includes security badge, form fields, security info card, and submit button
 */

import React, { useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Shadow } from '../constants/addCardStyles';
import Input from './Input';
import GradientButton from './GradientButton';
import { formatCardNumber, formatExpiryDate, validateCardForm } from '../utils/validation';

const AddCardForm = React.memo(({ onSubmit, onClose }) => {
  // Form state
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // Loading state
  const [loading, setLoading] = useState(false);

  // CVV visibility toggle
  const [cvvSecure, setCvvSecure] = useState(true);

  // Refs for auto-focus
  const expiryRef = useRef(null);
  const cvvRef = useRef(null);

  // Handle card number change with formatting
  const handleCardNumberChange = useCallback((text) => {
    const formatted = formatCardNumber(text);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
    
    // Clear error when user types
    if (errors.cardNumber) {
      setErrors(prev => ({ ...prev, cardNumber: '' }));
    }
    
    // Auto-focus to expiry when card number is complete (16 digits without spaces)
    if (formatted.replace(/\s/g, '').length === 16) {
      expiryRef.current?.focus();
    }
  }, [errors]);

  // Handle expiry date change with formatting
  const handleExpiryChange = useCallback((text) => {
    const formatted = formatExpiryDate(text);
    setFormData(prev => ({ ...prev, expiry: formatted }));
    
    // Clear error when user types
    if (errors.expiry) {
      setErrors(prev => ({ ...prev, expiry: '' }));
    }
    
    // Auto-focus to CVV when expiry is complete (5 characters MM/YY)
    if (formatted.length === 5) {
      cvvRef.current?.focus();
    }
  }, [errors]);

  // Handle CVV change
  const handleCvvChange = useCallback((text) => {
    const numericOnly = text.replace(/[^0-9]/g, '');
    setFormData(prev => ({ ...prev, cvv: numericOnly }));
    
    // Clear error when user types
    if (errors.cvv) {
      setErrors(prev => ({ ...prev, cvv: '' }));
    }
  }, [errors]);

  // Toggle CVV visibility
  const toggleCvvVisibility = useCallback(() => {
    setCvvSecure(prev => !prev);
  }, []);

  // Validate form
  const validateForm = useCallback(() => {
    const validation = validateCardForm(formData);
    setErrors(validation.errors);
    return validation.isValid;
  }, [formData]);

  // Handle form submission
  const handleSubmit = useCallback(async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Call onSubmit callback with form data
      await onSubmit(formData);
      
      // Close modal on success
      onClose();
    } catch (error) {
      console.error('Error submitting card:', error);
    } finally {
      setLoading(false);
    }
  }, [formData, validateForm, onSubmit, onClose]);

  // Check if form is valid for button disable state
  const isFormValid = formData.cardNumber.replace(/\s/g, '').length >= 13 &&
                       formData.expiry.length === 5 &&
                       formData.cvv.length >= 3;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Security Badge */}
        <View style={styles.securityBadge}>
          <Ionicons name="shield-checkmark" size={16} color={Colors.securityBadge} />
          <Text style={styles.securityBadgeText}>PCI/DSS certified for secure transactions.</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>Fill your card details</Text>

        {/* Card Number Input */}
        <Input
          label="Card Number"
          placeholder="1234 5678 9012 3456"
          value={formData.cardNumber}
          onChangeText={handleCardNumberChange}
          keyboardType="numeric"
          maxLength={19} // 16 digits + 3 spaces
          error={errors.cardNumber}
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* Expiry Date and CVV in Row */}
        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Input
              label="Expiry Date"
              placeholder="MM / YY"
              value={formData.expiry}
              onChangeText={handleExpiryChange}
              keyboardType="numeric"
              maxLength={5}
              error={errors.expiry}
              inputRef={expiryRef}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          <View style={styles.halfWidth}>
            <Input
              label="CVV"
              placeholder="•••"
              value={formData.cvv}
              onChangeText={handleCvvChange}
              keyboardType="numeric"
              secureTextEntry={cvvSecure}
              maxLength={4}
              error={errors.cvv}
              rightIcon={cvvSecure ? 'eye-outline' : 'eye-off-outline'}
              onRightIconPress={toggleCvvVisibility}
              inputRef={cvvRef}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Security Info Card */}
        <View style={styles.securityInfoCard}>
          <View style={styles.securityIconContainer}>
            <Ionicons name="shield-checkmark" size={24} color="#5F15EE" />
          </View>
          <Text style={styles.securityInfoText}>
            Bank-level encryption keeps your data hidden.
          </Text>
        </View>

        {/* Submit Button */}
        <GradientButton
          title="Link Card"
          onPress={handleSubmit}
          disabled={!isFormValid || loading}
          loading={loading}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.padding.xl,
    paddingBottom: Spacing.padding.xxl,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.margin.md,
  },
  securityBadgeText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.securityBadge,
    marginLeft: Spacing.margin.xs,
  },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.margin.xl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.margin.md,
  },
  halfWidth: {
    flex: 1,
  },
  securityInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.securityBg,
    borderRadius: Spacing.borderRadius.md,
    padding: Spacing.padding.lg,
    marginTop: Spacing.margin.md,
    marginBottom: Spacing.margin.md,
  },
  securityIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.margin.md,
  },
  securityInfoText: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    color: Colors.textPrimary,
    // lineHeight: Typography.lineHeight.normal,
    fontWeight: Typography.fontWeight.medium,
    maxWidth: '75%',
  },
});

export default AddCardForm;
