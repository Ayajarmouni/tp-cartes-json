// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CardList } from './components/CardList';
import CardDetails from './components/CardDetails';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Catalogue">
        <Stack.Screen
          name="Catalogue"
          component={CardList}
          options={{ title: '📚 Catalogue de Cartes' }}
        />
        <Stack.Screen
          name="Details"
          component={CardDetails}
          options={{ title: '📝 Détails de la carte' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}