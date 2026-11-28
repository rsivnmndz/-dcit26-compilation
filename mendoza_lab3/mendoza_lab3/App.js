import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

export default function App() {
  const [itemText, setItemText] = useState('');
  const [items, setItems] = useState([
    { id: '1', title: 'First Item' },
    { id: '2', title: 'Second Item' },
  ]);

  const handleAddItem = () => {
    const trimmed = itemText.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now().toString(),
      title: trimmed,
    };

    setItems((prevItems) => [...prevItems, newItem]);
    setItemText('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter Item"
            placeholderTextColor="#9CA3AF"
            value={itemText}
            onChangeText={setItemText}
            onSubmitEditing={handleAddItem}
            returnKeyType="done"
          />
          <View style={styles.buttonWrapper}>
            <Button title="ADD" color="#2589BD" onPress={handleAddItem} />
          </View>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item, index }) => (
            <View
              style={[
                styles.listItem,
                index % 2 === 1 && styles.listItemAlt,
              ]}
            >
              <Text style={styles.listItemText}>{item.title}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1.5,
    borderColor: '#A3A3A3',
    paddingHorizontal: 10,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  buttonWrapper: {
    justifyContent: 'center',
  },
  listContainer: {
    gap: 8,
  },
  listItem: {
    backgroundColor: '#7A7A7A',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#2589BD',
  },
  listItemAlt: {
    backgroundColor: '#636363',
    borderLeftColor: '#38BDF8',
  },
  listItemText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});