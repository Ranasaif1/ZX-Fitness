import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserReport() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', border: '#1F2937', green: '#10B981'
  };

  const [category, setCategory] = useState('Complaint');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const CATEGORIES = ['Complaint', 'Suggestion', 'Bug Report', 'Other'];

  const submitReport = () => {
    if (message.length < 10) {
      Alert.alert('Incomplete', 'Please describe your issue in at least 10 characters.');
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Submitted', 'Your report has been sent to the Admin.');
      router.back();
    }, 2000);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Report & Feedback</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        <Text style={{ color: theme.textSub, fontSize: 14, marginBottom: 25, marginTop: 5 }}>
          We value your feedback. Let us know if you're facing any issue or have a suggestion to improve FitPro.
        </Text>

        {/* Category Selector */}
        <Text style={[styles.label, { color: theme.textSub }]}>Select Category</Text>
        <View style={styles.optionsContainer}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.chip, category === cat ? { backgroundColor: theme.purple, borderColor: theme.purple } : { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => setCategory(cat)}
            >
              <Text style={{ color: category === cat ? '#FFF' : theme.textSub, fontWeight: 'bold' }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Message Input */}
        <Text style={[styles.label, { color: theme.textSub, marginTop: 10 }]}>Your Message</Text>
        <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <TextInput
            style={[styles.input, { color: theme.textMain }]}
            placeholder="Type your complaint or suggestion here..."
            placeholderTextColor={theme.textSub}
            multiline
            numberOfLines={6}
            value={message}
            onChangeText={setMessage}
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.submitBtn, { backgroundColor: loading ? theme.border : theme.purple }]} 
          onPress={submitReport}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>Submit Report</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },
  
  label: { fontSize: 13, fontWeight: 'bold', marginBottom: 10, marginLeft: 5 },
  
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  chip: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 20, borderWidth: 1, marginRight: 10, marginBottom: 10 },
  
  inputBox: { borderRadius: 16, borderWidth: 1, padding: 15, minHeight: 150 },
  input: { fontSize: 15, textAlignVertical: 'top' },
  
  submitBtn: { height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 25 }
});