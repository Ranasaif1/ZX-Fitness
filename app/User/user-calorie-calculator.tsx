import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserCalorieCalculator() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', blue: '#3B82F6', border: '#1F2937'
  };

  // State Variables
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activityLevel, setActivityLevel] = useState(1.2);
  const [calories, setCalories] = useState<{ maintenance: number, cut: number, bulk: number } | null>(null);

  // Activity Levels Multipliers
  const ACTIVITY_OPTIONS = [
    { label: 'Sedentary', desc: 'Little to no exercise', value: 1.2, icon: 'bed-outline' },
    { label: 'Lightly Active', desc: 'Light exercise 1-3 days/week', value: 1.375, icon: 'walk-outline' },
    { label: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week', value: 1.55, icon: 'bicycle-outline' },
    { label: 'Very Active', desc: 'Hard exercise 6-7 days/week', value: 1.725, icon: 'barbell-outline' },
  ];

  const calculateCalories = () => {
    if (!age || !weight || !height) {
      alert("Please fill all the details!");
      return;
    }

    const a = parseFloat(age);
    const w = parseFloat(weight);
    const h = parseFloat(height);

    // Mifflin-St Jeor Equation
    let bmr = 0;
    if (gender === 'male') {
      bmr = (10 * w) + (6.25 * h) - (5 * a) + 5;
    } else {
      bmr = (10 * w) + (6.25 * h) - (5 * a) - 161;
    }

    const tdee = bmr * activityLevel;

    setCalories({
      maintenance: Math.round(tdee),
      cut: Math.round(tdee - 500), // 500 calorie deficit for weight loss
      bulk: Math.round(tdee + 500), // 500 calorie surplus for muscle gain
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.bg }]}>
          <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Calorie Calculator</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
          
          <Text style={{ color: theme.textSub, fontSize: 14, marginBottom: 20, marginTop: 5 }}>
            Find out exactly how many calories you need to eat to reach your fitness goals.
          </Text>

          {/* 1. Gender Selection */}
          <View style={styles.genderRow}>
            <TouchableOpacity 
              style={[styles.genderBtn, gender === 'male' ? { backgroundColor: theme.purple, borderColor: theme.purple } : { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => setGender('male')}
            >
              <Ionicons name="man" size={24} color={gender === 'male' ? '#FFF' : theme.textSub} />
              <Text style={{ color: gender === 'male' ? '#FFF' : theme.textSub, fontWeight: 'bold', marginLeft: 8 }}>Male</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.genderBtn, gender === 'female' ? { backgroundColor: theme.purple, borderColor: theme.purple } : { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => setGender('female')}
            >
              <Ionicons name="woman" size={24} color={gender === 'female' ? '#FFF' : theme.textSub} />
              <Text style={{ color: gender === 'female' ? '#FFF' : theme.textSub, fontWeight: 'bold', marginLeft: 8 }}>Female</Text>
            </TouchableOpacity>
          </View>

          {/* 2. Stats Inputs */}
          <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.textSub }]}>Age (years)</Text>
              <View style={[styles.inputBox, { borderColor: theme.border }]}>
                <TextInput style={[styles.input, { color: theme.textMain }]} keyboardType="numeric" value={age} onChangeText={setAge} placeholder="e.g. 25" placeholderTextColor={theme.border} />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={[styles.label, { color: theme.textSub }]}>Weight (kg)</Text>
                <View style={[styles.inputBox, { borderColor: theme.border }]}>
                  <TextInput style={[styles.input, { color: theme.textMain }]} keyboardType="numeric" value={weight} onChangeText={setWeight} placeholder="e.g. 70" placeholderTextColor={theme.border} />
                </View>
              </View>

              <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                <Text style={[styles.label, { color: theme.textSub }]}>Height (cm)</Text>
                <View style={[styles.inputBox, { borderColor: theme.border }]}>
                  <TextInput style={[styles.input, { color: theme.textMain }]} keyboardType="numeric" value={height} onChangeText={setHeight} placeholder="e.g. 175" placeholderTextColor={theme.border} />
                </View>
              </View>
            </View>

          </View>

          {/* 3. Activity Level */}
          <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Activity Level</Text>
          {ACTIVITY_OPTIONS.map((opt, index) => (
            <TouchableOpacity 
              key={index}
              style={[styles.activityCard, activityLevel === opt.value ? { borderColor: theme.purple, backgroundColor: theme.purple + '15' } : { borderColor: theme.border, backgroundColor: theme.cardBg }]}
              onPress={() => setActivityLevel(opt.value)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconBox, { backgroundColor: activityLevel === opt.value ? theme.purple : theme.border }]}>
                <Ionicons name={opt.icon as any} size={20} color={activityLevel === opt.value ? '#FFF' : theme.textSub} />
              </View>
              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: 'bold' }}>{opt.label}</Text>
                <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 2 }}>{opt.desc}</Text>
              </View>
              {activityLevel === opt.value && <Ionicons name="checkmark-circle" size={24} color={theme.purple} />}
            </TouchableOpacity>
          ))}

          {/* 4. Calculate Button */}
          <TouchableOpacity style={[styles.calcBtn, { backgroundColor: theme.purple }]} onPress={calculateCalories} activeOpacity={0.8}>
            <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }}>CALCULATE MACROS</Text>
          </TouchableOpacity>

          {/* 5. Results Section */}
          {calories && (
            <View style={styles.resultsContainer}>
              <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 }}>Your Daily Targets</Text>
              
              <View style={[styles.resultCard, { borderColor: theme.green, backgroundColor: theme.green + '15' }]}>
                <View>
                  <Text style={{ color: theme.green, fontSize: 14, fontWeight: 'bold' }}>Maintain Weight</Text>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Stay at your current size</Text>
                </View>
                <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold' }}>{calories.maintenance} <Text style={{fontSize: 14, fontWeight: 'normal', color: theme.textSub}}>kcal</Text></Text>
              </View>

              <View style={[styles.resultCard, { borderColor: theme.orange, backgroundColor: theme.orange + '15' }]}>
                <View>
                  <Text style={{ color: theme.orange, fontSize: 14, fontWeight: 'bold' }}>Weight Loss (Cut)</Text>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Lose ~0.5kg per week</Text>
                </View>
                <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold' }}>{calories.cut} <Text style={{fontSize: 14, fontWeight: 'normal', color: theme.textSub}}>kcal</Text></Text>
              </View>

              <View style={[styles.resultCard, { borderColor: theme.blue, backgroundColor: theme.blue + '15' }]}>
                <View>
                  <Text style={{ color: theme.blue, fontSize: 14, fontWeight: 'bold' }}>Muscle Gain (Bulk)</Text>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Gain ~0.5kg per week</Text>
                </View>
                <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold' }}>{calories.bulk} <Text style={{fontSize: 14, fontWeight: 'normal', color: theme.textSub}}>kcal</Text></Text>
              </View>
            </View>
          )}

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 15 },
  
  genderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  genderBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, borderRadius: 12, borderWidth: 1, marginHorizontal: 5 },

  card: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8, marginLeft: 4 },
  inputBox: { height: 50, borderRadius: 12, borderWidth: 1, paddingHorizontal: 15, justifyContent: 'center' },
  input: { flex: 1, fontSize: 16 },

  sectionTitle: { fontSize: 13, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 15, marginLeft: 5 },
  
  activityCard: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  calcBtn: {
    width: '100%',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 25,
    elevation: 5,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },

  resultsContainer: { marginTop: 10, paddingBottom: 20 },
  resultCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 15 }
});
