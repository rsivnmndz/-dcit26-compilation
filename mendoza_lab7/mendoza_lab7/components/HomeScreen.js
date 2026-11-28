import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://randomuser.me/api');
      if (!response.ok) {
        throw new Error('Request failed: ' + response.status);
      }

      const json = await response.json();
      setUser(json.results[0]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch once when the screen first mounts
  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2d6cdf" />
        <Text style={styles.loadingText}>Fetching a random user...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Button title="Try Again" onPress={fetchUser} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Profile', { user })}
        activeOpacity={0.7}
      >
        <Image source={{ uri: user.picture.large }} style={styles.avatar} />
      </TouchableOpacity>

      <Text style={styles.name}>
        {user.name.title} {user.name.first} {user.name.last}
      </Text>
      <Text style={styles.hint}>Tap the photo to see the full profile</Text>

      <View style={styles.buttonWrapper}>
        <Button title="Load Another User" onPress={fetchUser} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6fa',
    padding: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6fa',
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: '#fff',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 18,
    color: '#1b1b1f',
  },
  hint: {
    fontSize: 13,
    color: '#777',
    marginTop: 6,
    marginBottom: 24,
  },
  buttonWrapper: {
    width: '70%',
  },
  loadingText: {
    marginTop: 12,
    color: '#555',
  },
  errorText: {
    color: '#c0392b',
    marginBottom: 12,
    paddingHorizontal: 24,
    textAlign: 'center',
  },
});