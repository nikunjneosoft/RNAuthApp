import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import { AuthContext } from '../context/AuthContext';
import { isValidEmail } from '../utils/validation';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export default function LoginScreen({ navigation }: any) {
  const auth = useContext(AuthContext)!;
  const { login } = auth;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);

  const onLogin = async () => {
    setError(null);
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Invalid email format.');
      return;
    }
    try {
      setLoading(true);
      await login({ email, password });
    } catch (e: any) {
      setError(e.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.inner}>
        <Text style={styles.title}>Welcome back</Text>
        <FormInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <View style={{ position: 'relative' }}>
          <FormInput label="Password" value={password} onChangeText={setPassword} placeholder="Enter password" secureTextEntry={secure} autoCapitalize="none" />
          <TouchableOpacity onPress={() => setSecure(s => !s)} style={styles.eyeBtn}>
            <Ionicons name={secure ? 'eye-off' : 'eye'} size={22} />
          </TouchableOpacity>
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title={loading ? 'Logging in...' : 'Login'} onPress={onLogin} disabled={loading} />
        <View style={styles.row}>
          <Text>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.link}> Go to Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8fb' },
  inner: { padding: 20, marginTop: 120 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 20 },
  row: { flexDirection: 'row', marginTop: 18, justifyContent: 'center' },
  link: { color: '#2f80ed', fontWeight: '600' },
  error: { color: '#e74c3c', marginTop: 12, textAlign: 'center' },
  eyeBtn: { position: 'absolute', right: 12, top: 46 }
});