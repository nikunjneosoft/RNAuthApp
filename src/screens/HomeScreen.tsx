import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen() {
  const auth = useContext(AuthContext)!;
  const { user, logout } = auth;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, {user?.name}</Text>
      <Text style={styles.subtitle}>{user?.email}</Text>
      <PrimaryButton title="Logout" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f6f8fb' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 20 }
});