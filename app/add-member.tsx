import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddMember() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [plan, setPlan] = useState('1 Month');

  const theme = {
    bg: '#0B0F19',         
    cardBg: '#151C2C',     
    textMain: '#FFFFFF',
    textSub: '#8A94A6',
    purple: '#7C3AED',
    border: '#1F2937'
  };

  const handleSave = () => {
    if (!name || !phone) {
      Alert.alert("Missing Details", "Please enter member's name and phone number.");
      return;
    }
    
    Alert.alert("Success", `${name} has been successfully registered!`);
    router.back(); 
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: theme.cardBg }]}>
          <Ionicons name="arrow-back" size={20} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textMain }]}>Add New Member</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>PERSONAL DETAILS</Text>
        
        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.textMain }]}>Full Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.textMain }]}
            placeholder="e.g. Aman Verma"
            placeholderTextColor={theme.textSub}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.textMain }]}>Phone Number</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.textMain }]}
            placeholder="e.g. 0300 1234567"
            placeholderTextColor={theme.textSub}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.textMain }]}>Age</Text>
          <TextInput
            style={[styles.input, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.textMain }]}
            placeholder="e.g. 24"
            placeholderTextColor={theme.textSub}
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textSub, marginTop: 10 }]}>MEMBERSHIP PLAN</Text>

        <View style={styles.planContainer}>
          {['1 Month', '3 Months', '6 Months'].map((item) => {
            const isActive = plan === item;
            return (
              <TouchableOpacity 
                key={item}
                onPress={() => setPlan(item)}
                style={[
                  styles.planButton, 
                  { 
                    backgroundColor: isActive ? theme.purple : theme.cardBg, 
                    borderColor: isActive ? theme.purple : theme.border 
                  }
                ]}
              >
                <Text style={{ 
                  color: isActive ? '#ffffff' : theme.textSub, 
                  fontWeight: isActive ? 'bold' : 'normal',
                  fontSize: 13
                }}>
                  {item}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity style={[styles.saveButton, { backgroundColor: theme.purple }]} onPress={handleSave}>
          <Ionicons name="checkmark-circle-outline" size={24} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.saveButtonText}>Register Member</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  backButton: { padding: 10, borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scroll: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
  
  sectionTitle: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 16, marginTop: 8 },
  
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 14, marginBottom: 8, fontWeight: '500' },
  input: { borderWidth: 1, borderRadius: 16, padding: 16, fontSize: 16 },
  
  planContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 },
  planButton: { flex: 1, borderWidth: 1, paddingVertical: 16, alignItems: 'center', borderRadius: 16, marginHorizontal: 4 },
  
  saveButton: { flexDirection: 'row', padding: 18, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 40, elevation: 4, shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  saveButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});