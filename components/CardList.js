// components/CardList.js
import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CardItem from './CardItem';
import cardsData from '../data/cards.json';

export function CardList() {
  const [cards, setCards] = useState(cardsData);
  const navigation = useNavigation();

  const handleDelete = (id) => {
    Alert.alert(
      "Confirmation",
      "Êtes-vous sûr de vouloir supprimer cette carte ?",
      [
        {
          text: "Annuler",
          style: "cancel"
        },
        { 
          text: "Supprimer", 
          onPress: () => {
            setCards(cards.filter((item) => item.id !== id));
          },
          style: "destructive"
        }
      ]
    );
  };

  const handleDetails = (card) => {
    navigation.navigate('Details', { 
      cardId: card.id,
      cardTitle: card.title,
      cardDescription: card.description,
      cardImage: card.image
    });
  };

  const renderItem = ({ item }) => (
    <CardItem
      id={item.id}
      title={item.title}
      description={item.description}
      image={item.image}
      onDelete={handleDelete}
      onDetails={() => handleDetails(item)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
});