import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/product-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import products, { Product } from '@/constants/products';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Nuestros Productos
        </ThemedText>

        <FlatList
          data={products}
          keyExtractor={(item: Product) => item.id}
          renderItem={({ item }) => <ProductCard producto={item} />}
          contentContainerStyle={styles.lista}
          style={styles.list}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    marginVertical: Spacing.four,
  },
  list: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  lista: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.four,
  },
});
