/**
 * CardCarousel Component
 * Horizontal swipeable carousel with animated scaling effect
 * Uses Animated.FlatList for smooth scrolling and pagination
 */

import React, { useRef } from 'react';
import { View, StyleSheet, Animated, FlatList } from 'react-native';
import { useCarousel } from '../hooks/useCarousel';
import BankCard from './BankCard';
import PaginationDots from './PaginationDots';
import { Spacing, Layout } from '../constants/theme';

const CardCarousel = React.memo(({ cards, onRemoveCard }) => {
  const {
    currentIndex,
    scrollX,
    flatListRef,
    handleScroll,
    onScrollEnd,
    scrollToIndex,
  } = useCarousel(cards.length);

  // Calculate item width with spacing
  const itemWidth = Layout.cardWidth + Layout.cardSpacing;

  // Render individual card with animated scaling effect
  const renderItem = ({ item, index }) => {
    const inputRange = [
      (index - 1) * itemWidth,
      index * itemWidth,
      (index + 1) * itemWidth,
    ];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1, 0.9],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.6, 1, 0.6],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={[
          styles.cardWrapper,
          {
            transform: [{ scale }],
            opacity,
          },
        ]}
      >
        <BankCard
          card={item}
          onRemove={onRemoveCard}
          isActive={index === currentIndex}
        />
      </Animated.View>
    );
  };


  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={cards}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={itemWidth}
        decelerationRate="fast"
        onScroll={handleScroll}
        onMomentumScrollEnd={onScrollEnd}
        scrollEventThrottle={16}
        contentContainerStyle={styles.listContent}
        initialNumToRender={3}
        maxToRenderPerBatch={3}
        windowSize={5}
        getItemLayout={(data, index) => ({
          length: itemWidth,
          offset: itemWidth * index,
          index,
        })}
      />
      <PaginationDots count={cards.length} activeIndex={currentIndex} />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.margin.lg,
  },
  listContent: {
    paddingHorizontal: Spacing.padding.md,
  },
  cardWrapper: {
    width: Layout.cardWidth,
    marginRight: Layout.cardSpacing,
  },
});

export default CardCarousel;
