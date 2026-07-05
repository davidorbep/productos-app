import { Image, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { Product } from '@/constants/products';

type Props = {
  producto: Product;
};

export function ProductCard({ producto }: Props) {
  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <Image source={{ uri: producto.imagen }} style={styles.imagen} />
      <ThemedView style={styles.info}>
        <ThemedText type="defaultSemiBold" numberOfLines={2}>
          {producto.nombre}
        </ThemedText>
        <ThemedText type="code" style={styles.precio}>
          ${producto.precio.toFixed(2)}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.four,
  },
  imagen: {
    width: 72,
    height: 72,
    borderRadius: Spacing.three,
  },
  info: {
    flex: 1,
    gap: Spacing.one,
  },
  precio: {
    textTransform: 'none',
  },
});
