import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Firebase Imports (Connection check karne ke liye)
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export default function UserLogin() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  // Hamara Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', border: '#1F2937'
  };

  // ✅ FIREBASE TEST FUNCTION
  const testConnection = async () => {
    try {
      const docRef = await addDoc(collection(db, "test_connection"), {
        message: "Saif bhai, Database bilkul successfully connect ho gaya hai!",
        time: new Date()
      });
      Alert.alert("MUBARAK HO! 🎉", "Database connect ho gaya.");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      Alert.alert("Error Aagaya ❌", errorMessage);
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, justifyContent: 'center' }}>
        
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 30 }}>
          
          {/* Logo / Header */}
          <View style={{ alignItems: 'center', marginBottom: 40, marginTop: 20 }}>
            {/* ✅ Naya Logo Image Component */}
            <Image 
              source={require('../assets/images/logo.png')}
              style={styles.logo} 
              resizeMode="contain"
            />
            {/* ✅ Naya Brand Name */}
            <Text style={[styles.title, { color: theme.textMain }]}>ZX Fitness</Text>
            <Text style={[styles.subtitle, { color: theme.textSub }]}>Member Portal</Text>
          </View>

          {/* Email Input */}
          <Text style={[styles.label, { color: theme.textSub }]}>Email Address</Text>
          <View style={[styles.inputContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Ionicons name="mail-outline" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
            <TextInput 
              style={[styles.input, { color: theme.textMain }]} 
              placeholder="member@gmail.com" 
              placeholderTextColor={theme.border}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <Text style={[styles.label, { color: theme.textSub, marginTop: 20 }]}>Password</Text>
          <View style={[styles.inputContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
            <TextInput 
              style={[styles.input, { color: theme.textMain }]} 
              placeholder="••••••••" 
              placeholderTextColor={theme.border}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color={theme.textSub} />
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 15 }}>
            <Text style={{ color: theme.purple, fontSize: 13, fontWeight: '600' }}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* User Login Button */}
          <TouchableOpacity style={[styles.loginBtn, { backgroundColor: theme.purple }]} onPress={() => router.push('./User/user-dashboard')}>
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }}>LOGIN</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={{ marginLeft: 10 }} />
          </TouchableOpacity>

          {/* Register Button */}
          <View style={styles.registerContainer}>
            <Text style={{ color: theme.textSub, fontSize: 14 }}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('./register')}>
              <Text style={{ color: theme.purple, fontSize: 14, fontWeight: 'bold' }}>Register</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>

        {/* Admin Portal Link (Bottom Sticky) */}
        <View style={[styles.adminLinkContainer, { borderTopColor: theme.border }]}>
          <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 5 }}>Are you an administrator?</Text>
          <TouchableOpacity onPress={() => router.push('/admin-login')} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="shield-checkmark-outline" size={16} color={theme.textMain} style={{ marginRight: 6 }} />
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold' }}>Admin Portal Login</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  // ✅ Nayi Logo Styling
  logo: { width: 120, height: 120, alignSelf: 'center', marginBottom: 15 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 5 },
  subtitle: { fontSize: 14, letterSpacing: 1 },
  
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8, marginLeft: 4 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 15, height: 55 },
  input: { flex: 1, fontSize: 15 },
  
  loginBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', height: 55, borderRadius: 14, marginTop: 30, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 5 },
  
  registerContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 25 },
  
  adminLinkContainer: { alignItems: 'center', paddingVertical: 20, borderTopWidth: 1, marginTop: 'auto' }
});