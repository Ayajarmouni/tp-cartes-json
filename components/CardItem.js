// components/CardItem.js
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function CardItem({ id, title, description, image, onDelete, onDetails }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.detailsButton} onPress={onDetails}>
            <Text style={styles.buttonText}>Détails</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(id)}>
            <Text style={styles.buttonText}>Supprimer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cover: { 
    width: '100%', 
    height: 150,
    resizeMode: 'cover'
  },
  body: { 
    padding: 12 
  },
  title: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginBottom: 6 
  },
  desc: { 
    color: '#555', 
    marginBottom: 8 
  },
  btnRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    marginTop: 10
  },
  detailsButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
});