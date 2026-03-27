import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Platform, TouchableOpacity } from 'react-native';

export function ProductDetailScreen({ route }: any) {
  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.description}>{product.description}</Text>
        
        {/* Платформаға тән стиль: Android-та көк, iOS-та қара батырма */}
        <TouchableOpacity style={[styles.button, Platform.OS === 'ios' ? styles.iosBtn : styles.androidBtn]}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>

        <Text style={styles.osTag}>Device: {Platform.OS.toUpperCase()}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 350 },
  info: { padding: 20 },
  name: { fontSize: 28, fontWeight: 'bold', color: '#1c1c1e' },
  price: { fontSize: 22, color: '#007AFF', marginVertical: 10, fontWeight: '600' },
  description: { fontSize: 16, color: '#48484a', lineHeight: 24, marginBottom: 20 },
  button: { padding: 16, borderRadius: 12, alignItems: 'center' },
  iosBtn: { backgroundColor: '#000' },
  androidBtn: { backgroundColor: '#007AFF' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  osTag: { marginTop: 20, textAlign: 'center', color: '#8e8e93' }
});