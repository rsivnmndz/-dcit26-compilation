import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

// Small reusable row so the details don't look like raw JSON
function DetailRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function ProfileScreen({ route }) {
  const { user } = route.params;
  const birthday = new Date(user.dob.date).toLocaleDateString();
  const street = `${user.location.street.number} ${user.location.street.name}`;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: user.picture.large }} style={styles.avatar} />
        <Text style={styles.name}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
        <Text style={styles.subtitle}>
          {user.gender} · {user.nat}
        </Text>
      </View>

      <Section title="Contact">
        <DetailRow label="Email" value={user.email} />
        <DetailRow label="Phone" value={user.phone} />
        <DetailRow label="Cell" value={user.cell} />
      </Section>

      <Section title="Personal">
        <DetailRow label="Username" value={user.login.username} />
        <DetailRow label="Date of Birth" value={birthday} />
        <DetailRow label="Age" value={String(user.dob.age)} />
        <DetailRow label="Nationality" value={user.nat} />
      </Section>

      <Section title="Location">
        <DetailRow label="Street" value={street} />
        <DetailRow label="City" value={user.location.city} />
        <DetailRow label="State" value={user.location.state} />
        <DetailRow label="Country" value={user.location.country} />
        <DetailRow label="Postcode" value={String(user.location.postcode)} />
        <DetailRow label="Timezone" value={user.location.timezone.description} />
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f4f6fa',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#1b1b1f',
  },
  subtitle: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
    textTransform: 'capitalize',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2d6cdf',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 13,
    color: '#888',
    flex: 1,
  },
  value: {
    fontSize: 13,
    color: '#1b1b1f',
    flex: 2,
    textAlign: 'right',
  },
});