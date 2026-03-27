import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProductListScreen } from './src/screens/ProductListScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Catalog" 
          component={ProductListScreen} 
          options={{ title: 'Apple Store' }} 
        />
        <Stack.Screen 
          name="Details" 
          component={ProductDetailScreen} 
          options={({ route }: any) => ({ title: route.params.product.name })} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}