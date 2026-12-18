import { FlatList, StyleSheet } from 'react-native';

import { layout } from '@/theme';
import type { Product } from '@/types';

import { ProductCard } from './ProductCard';

type Props = { products: Product[]; showMargin?: boolean; cardWidth?: number };

export function ProductRail({ products, showMargin, cardWidth }: Props) {
  return (
    <FlatList
      horizontal
      data={products}
      keyExtractor={(p) => p.id}
      renderItem={({ item }) => <ProductCard product={item} showMargin={showMargin} width={cardWidth} />}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      initialNumToRender={4}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: layout.gutter, paddingVertical: 4, gap: layout.gap },
});
