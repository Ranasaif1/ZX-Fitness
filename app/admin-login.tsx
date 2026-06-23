import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const theme = {
    bg: '#0B0F19',
    cardBg: '#151C2C',
    textMain: '#FFFFFF',
    textSub: '#8A94A6',
    blue: '#3B82F6',
    border: '#1F2937'
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={theme.textMain} />
      </TouchableOpacity>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.content}>
          <View style={styles.headerContainer}>
            <View style={[styles.logoCircle, { backgroundColor: theme.blue + '20' }]}>
              <Ionicons name="shield-checkmark" size={40} color={theme.blue} />
            </View>
            <Text style={[styles.appName, { color: theme.textMain }]}>Admin Portal</Text>
            <Text style={[styles.subTitle, { color: theme.textSub }]}>Authorized Only 🔒</Text>
          </View>

          <View style={styles.formContainer}>
            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="person-outline" size={20} color={theme.textSub} style={styles.inputIcon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Admin ID" placeholderTextColor={theme.textSub} value={email} onChangeText={setEmail} />
            </View>

            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="key-outline" size={20} color={theme.textSub} style={styles.inputIcon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Password" placeholderTextColor={theme.textSub} value={password} onChangeText={setPassword} secureTextEntry />
            </View>

            <TouchableOpacity style={[styles.primaryBtn, { backgroundColor: theme.blue }]} onPress={() => router.push('/dashboard')}>
              <Text style={styles.btnText}>Access Dashboard</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: { padding: 20, position: 'absolute', top: 40, left: 0, zIndex: 10 },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  headerContainer: { alignItems: 'center', marginBottom: 40 },
  formContainer: { width: '100%' },
  logoCircle: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  appName: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subTitle: { fontSize: 15 },
  inputBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 16, paddingHorizontal: 16, marginBottom: 16, height: 56 },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 15 },
  primaryBtn: { height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  btnText: { fontSize: 16, fontWeight: 'bold', color: 'white' }
});