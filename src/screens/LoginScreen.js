import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../config/firebase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Login success hone par dashboard par bhej dein
      router.replace('/dashboard'); 
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <View className="flex-1 justify-center p-6">
        <Text className="text-white text-3xl font-bold mb-8 text-center">Flex & Fit</Text>
        
        <TextInput
          placeholder="Email"
          placeholderTextColor="#aaa"
          className="bg-gray-800 text-white p-4 rounded-xl mb-4"
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={setEmail}
          value={email}
        />
        
        <TextInput
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry
          className="bg-gray-800 text-white p-4 rounded-xl mb-6"
          onChangeText={setPassword}
          value={password}
        />

        <TouchableOpacity 
          className="bg-blue-600 p-4 rounded-xl"
          onPress={handleLogin}
        >
          <Text className="text-white text-center font-bold">Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}