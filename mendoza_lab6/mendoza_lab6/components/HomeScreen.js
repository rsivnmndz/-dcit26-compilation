import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const PRODUCTS = [
  {
    key: '1',
    title: 'Xbox',
    rating: '5/5',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Microsoft flagship console with Game Pass and backwards compatibility.',
  },
  {
    key: '2',
    title: 'PS5',
    rating: '5/5',
    description:
      'Sed do eiusmod tempor incididunt ut labore. Sony console known for its exclusive titles and the DualSense controller.',
  },
  {
    key: '3',
    title: 'Nintendo Switch',
    rating: '4/5',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation. Hybrid console that works both docked to a TV and as a handheld.',
  },
];

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Product', { product: item })}
    >
      <Text style={styles.itemText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList data={PRODUCTS} renderItem={renderItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f2f2f2',
  },
  item: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 14,
    marginBottom: 10,
  },
  itemText: {
    fontSize: 15,
  },
});