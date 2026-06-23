import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserProfile() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', border: '#1F2937'
  };

  // User details state (Aage chalkar yeh Firebase / API se aayengi)
  const [name, setName] = useState('Zohaib Ali');
  const [email, setEmail] = useState('zohaib@example.com');
  const [phone, setPhone] = useState('+92 300 1234567');
  const [age, setAge] = useState('24');
  const [weight, setWeight] = useState('72.5');
  const [height, setHeight] = useState('175');

  const handleSave = () => {
    // Yahan API call hogi data save karne ke liye
    console.log("Profile Updated:", { name, email, phone, age, weight, height });
    router.back(); // Save karne ke baad wapas pichle page par bhej dega
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        
        {/* 1. Custom Header */}
        <View style={[styles.header, { backgroundColor: theme.bg }]}>
          <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Edit Profile</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
          
          {/* 2. Profile Picture Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrapper}>
              <View style={[styles.avatar, { backgroundColor: theme.purple + '20' }]}>
                <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 36 }}>ZA</Text>
              </View>
              <TouchableOpacity style={[styles.editIconBtn, { backgroundColor: theme.purple, borderColor: theme.bg }]} activeOpacity={0.8}>
                <Ionicons name="camera" size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
            <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold', marginTop: 15 }}>Zohaib Ali</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>Premium Member</Text>
          </View>

          {/* 3. Personal Info Form */}
          <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.textSub }]}>Full Name</Text>
              <View style={[styles.inputBox, { borderColor: theme.border }]}>
                <Ionicons name="person-outline" size={20} color={theme.textSub} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: theme.textMain }]}
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your name"
                  placeholderTextColor={theme.textSub}
                />
              </View>
            </View>

            {/* Email Address (Disabled/Read-only usually, par agar allow karna ho toh theek hai) */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.textSub }]}>Email Address</Text>
              <View style={[styles.inputBox, { borderColor: theme.border, backgroundColor: 'rgba(255,255,255,0.02)' }]}>
                <Ionicons name="mail-outline" size={20} color={theme.textSub} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: theme.textSub }]}
                  value={email}
                  editable={false} // Email change nahi kar sakte
                />
                <Ionicons name="lock-closed" size={14} color={theme.border} />
              </View>
            </View>

            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.textSub }]}>Phone Number</Text>
              <View style={[styles.inputBox, { borderColor: theme.border }]}>
                <Ionicons name="call-outline" size={20} color={theme.textSub} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: theme.textMain }]}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholder="Enter phone number"
                  placeholderTextColor={theme.textSub}
                />
              </View>
            </View>

          </View>

          {/* 4. Body Stats Form (Row Layout) */}
          <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Body Stats</Text>
          <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            <View style={styles.row}>
              {/* Age */}
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={[styles.label, { color: theme.textSub }]}>Age</Text>
                <View style={[styles.inputBox, { borderColor: theme.border }]}>
                  <TextInput
                    style={[styles.input, { color: theme.textMain }]}
                    value={age}
                    onChangeText={setAge}
                    keyboardType="numeric"
                  />
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Yrs</Text>
                </View>
              </View>

              {/* Weight */}
              <View style={[styles.inputGroup, { flex: 1, marginHorizontal: 5 }]}>
                <Text style={[styles.label, { color: theme.textSub }]}>Weight</Text>
                <View style={[styles.inputBox, { borderColor: theme.border }]}>
                  <TextInput
                    style={[styles.input, { color: theme.textMain }]}
                    value={weight}
                    onChangeText={setWeight}
                    keyboardType="numeric"
                  />
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Kg</Text>
                </View>
              </View>

              {/* Height */}
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                <Text style={[styles.label, { color: theme.textSub }]}>Height</Text>
                <View style={[styles.inputBox, { borderColor: theme.border }]}>
                  <TextInput
                    style={[styles.input, { color: theme.textMain }]}
                    value={height}
                    onChangeText={setHeight}
                    keyboardType="numeric"
                  />
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>cm</Text>
                </View>
              </View>
            </View>

          </View>

          {/* 5. Save Button */}
          <TouchableOpacity style={[styles.saveBtn, { backgroundColor: theme.purple }]} onPress={handleSave} activeOpacity={0.8}>
            <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 }}>Save Changes</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },
  
  avatarSection: { alignItems: 'center', marginVertical: 20 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center' },
  editIconBtn: { position: 'absolute', bottom: 0, right: 0, width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', borderWidth: 3 },
  
  sectionTitle: { fontSize: 13, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 10, marginLeft: 5, marginTop: 10 },
  
  card: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8, marginLeft: 4 },
  inputBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, height: 50, borderRadius: 12, borderWidth: 1 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, height: '100%' },

  saveBtn: {
    width: '100%',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 5,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  }
});