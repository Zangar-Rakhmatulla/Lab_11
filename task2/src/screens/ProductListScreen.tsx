import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { products } from '../data/products';
import { ProductItem } from '../components/ProductItem';

export function ProductListScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductItem 
            product={item} 
            onPress={(p) => navigation.navigate('Details', { product: p })} 
          />
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#f2f2f7' } });