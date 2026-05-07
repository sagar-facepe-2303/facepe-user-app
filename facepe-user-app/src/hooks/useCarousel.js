/**
 * Custom Hook: useCarousel
 * Reusable hook for managing carousel index tracking and scroll logic
 * Provides state and handlers for horizontal carousel with pagination
 */

import { useState, useCallback, useRef } from 'react';
import { Animated } from 'react-native';

export const useCarousel = (itemCount = 3) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);

  // Handle scroll event to update current index
  const handleScroll = useCallback(
    Animated.event(
      [{ nativeEvent: { contentOffset: { x: scrollX } } }],
      { useNativeDriver: true }
    ),
    [scrollX]
  );

  // Calculate current index based on scroll position
  const onScrollEnd = useCallback(() => {
    const index = Math.round(scrollX._value / 336); // cardWidth + spacing
    setCurrentIndex(index);
  }, [scrollX]);

  // Scroll to specific index
  const scrollToIndex = useCallback(
    (index) => {
      if (flatListRef.current && index >= 0 && index < itemCount) {
        flatListRef.current.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0.5,
        });
        setCurrentIndex(index);
      }
    },
    [itemCount]
  );

  // Scroll to next item
  const scrollToNext = useCallback(() => {
    const nextIndex = Math.min(currentIndex + 1, itemCount - 1);
    scrollToIndex(nextIndex);
  }, [currentIndex, itemCount, scrollToIndex]);

  // Scroll to previous item
  const scrollToPrevious = useCallback(() => {
    const prevIndex = Math.max(currentIndex - 1, 0);
    scrollToIndex(prevIndex);
  }, [currentIndex, scrollToIndex]);

  return {
    currentIndex,
    scrollX,
    flatListRef,
    handleScroll,
    onScrollEnd,
    scrollToIndex,
    scrollToNext,
    scrollToPrevious,
  };
};

export default useCarousel;
