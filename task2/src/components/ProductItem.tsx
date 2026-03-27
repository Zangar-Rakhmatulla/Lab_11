import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Product } from '../data/products';

export function ProductItem({ product, onPress }: { product: Product, onPress: (p: Product) => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(product)}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 16, marginVertical: 8, borderRadius: 12, padding: 12, elevation: 4 },
  image: { width: 80, height: 80, borderRadius: 8 },
  details: { marginLeft: 16, justifyContent: 'center' },
  name: { fontSize: 18, fontWeight: 'bold' },
  category: { color: '#888', fontSize: 14 },
  price: { fontSize: 16, fontWeight: '600', color: '#007AFF', marginTop: 4 }
});