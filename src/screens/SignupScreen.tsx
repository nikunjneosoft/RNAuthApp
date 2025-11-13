import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import { AuthContext } from '../context/AuthContext';
import { isValidEmail } from '../utils/validation';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export default function SignupScreen({ navigation }: any) {
  const auth = useContext(AuthContext)!;
  const { signup } = auth;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);

  const onSignup = async () => {
    setError(null);
    if (!name || !email || !password) {
      setError('Please complete all fields.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Invalid email format.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    try {
      setLoading(true);
      await signup({ name, email, password });
    } catch (e: any) {
      setError(e.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.inner}>
        <Text style={styles.title}>Create account</Text>
        <FormInput label="Name" value={name} onChangeText={setName} placeholder="Your full name" autoCapitalize="words" />
        <FormInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <View style={{ position: 'relative' }}>
          <FormInput label="Password" value={password} onChangeText={setPassword} placeholder="Choose a password" secureTextEntry={secure} autoCapitalize="none" />
          <TouchableOpacity onPress={() => setSecure(s => !s)} style={styles.eyeBtn}>
            <Ionicons name={secure ? 'eye-off' : 'eye'} size={22} />
          </TouchableOpacity>
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title={loading ? 'Signing up...' : 'Signup'} onPress={onSignup} disabled={loading} />
        <View style={styles.row}>
          <Text>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.link}> Go to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8fb' },
  inner: { padding: 20, marginTop: 100 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 20 },
  row: { flexDirection: 'row', marginTop: 18, justifyContent: 'center' },
  link: { color: '#2f80ed', fontWeight: '600' },
  error: { color: '#e74c3c', marginTop: 12, textAlign: 'center' },
  eyeBtn: { position: 'absolute', right: 12, top: 43 }
});