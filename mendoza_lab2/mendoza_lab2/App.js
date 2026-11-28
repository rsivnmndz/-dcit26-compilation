import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, StatusBar, Platform } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Student Profile</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Roise Ivan Medina Mendoza</Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Age:</Text>
          <Text style={styles.value}>20</Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Course/Year/Section:</Text>
          <Text style={styles.value}>BSCS 3-5</Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>About me:</Text>
          <Text style={styles.value}>
            Computer Science student passionate about full-stack web development, IoT systems, and 3D modeling.
          </Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Achievements:</Text>
          <Text style={styles.value}>
            AWS Knowledge: Cloud Essentials & AWS for Games certifications; active student leader and tech community volunteer.
          </Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Skills:</Text>
          <Text style={styles.value}>
            JavaScript, React Native, HTML/CSS, Python, Java, C++, PHP, MySQL/Supabase, Blender
          </Text>
        </View>
      </ScrollView>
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
    padding: 20,
    flexGrow: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
    color: '#111827',
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});