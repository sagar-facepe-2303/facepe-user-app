/**
 * BottomSheetModal Component
 * Reusable animated bottom sheet modal with smooth animations
 * Features drag-to-close, tap-outside-to-close, and keyboard avoidance
 * Note: Uses Modal for web platform since BottomSheet doesn't support web
 */

import React, { useRef, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, Modal, ScrollView } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { Colors } from '../constants/addCardStyles';

const BottomSheetModal = React.memo(({ 
  visible, 
  onClose, 
  children, 
  snapPoints = ['80%'],
  enablePanDownToClose = true,
}) => {
  const bottomSheetRef = useRef(null);

  // Handle changes in bottom sheet position
  const handleSheetChanges = useCallback((index) => {
    if (index === -1) {
      onClose && onClose();
    }
  }, [onClose]);

  // Show bottom sheet when visible prop changes
  React.useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.snapToIndex(0);
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  // Render backdrop for tap-to-close
  const renderBackdrop = useCallback(
    (props) => (
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={() => bottomSheetRef.current?.close()}
      />
    ),
    []
  );

  // Web platform - use Modal instead of BottomSheet
  if (Platform.OS === 'web') {
    return (
      <Modal
        visible={visible}
        onRequestClose={onClose}
        transparent
        animationType="slide"
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        >
          <View style={styles.webModalContent} onStartShouldSetResponder={() => true}>
            <View style={styles.webModalInner}>
              <View style={styles.handleIndicator} />
              <ScrollView style={styles.webScrollView}>
                {children}
              </ScrollView>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  }

  // Native platform - use BottomSheet
  const content = (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      onChange={handleSheetChanges}
      enablePanDownToClose={enablePanDownToClose}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.handleIndicator}
      keyboardBehavior={Platform.OS === 'ios' ? 'interactive' : 'interactive'}
      keyboardBlurBehavior="restore"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {children}
      </KeyboardAvoidingView>
    </BottomSheet>
  );

  return content;
});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
  },
  background: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handleIndicator: {
    backgroundColor: Colors.border,
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  content: {
    flex: 1,
  },
  webModalContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  webModalInner: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '60%',
    padding: 24,
  },
  webScrollView: {
    maxHeight: '100%',
  },
});

export default BottomSheetModal;
