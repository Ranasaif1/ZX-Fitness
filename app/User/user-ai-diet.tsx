import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserAiDiet() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', border: '#1F2937', blue: '#3B82F6'
  };

  // Form States
  const [goal, setGoal] = useState('Weight Loss');
  const [dietType, setDietType] = useState('Non-Veg');
  
  // AI Generation States
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const GOALS = ['Weight Loss', 'Muscle Gain', 'Maintain Weight'];
  const DIET_TYPES = ['Non-Veg', 'Vegetarian', 'Vegan', 'Keto'];

  const generateDietPlan = () => {
    setIsGenerating(true);
    setGeneratedPlan(null);

    // Fake AI Delay (3 seconds) to give a realistic generation feel
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedPlan({
        calories: goal === 'Weight Loss' ? '1,800' : goal === 'Muscle Gain' ? '2,800' : '2,200',
        protein: goal === 'Muscle Gain' ? '160g' : '120g',
        meals: [
          { time: 'Breakfast', name: dietType === 'Vegetarian' ? 'Oats with Almonds & Banana' : '3 Scrambled Eggs with Toast', kcal: '450 kcal', icon: 'food-apple' },
          { time: 'Lunch', name: dietType === 'Vegetarian' ? 'Lentils (Dal) with Brown Rice' : 'Grilled Chicken Breast & Quinoa', kcal: '600 kcal', icon: 'food-drumstick' },
          { time: 'Snack', name: 'Greek Yogurt & Mixed Berries', kcal: '250 kcal', icon: 'cupcake' },
          { time: 'Dinner', name: dietType === 'Vegan' ? 'Tofu Salad with Olive Oil' : 'Baked Salmon with Asparagus', kcal: '500 kcal', icon: 'fish' },
        ]
      });
    }, 2500);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header with Back Button */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 15 }}>
          <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginRight: 8 }}>AI Diet Generator</Text>
          <Ionicons name="sparkles" size={20} color={theme.purple} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        <Text style={{ color: theme.textSub, fontSize: 14, marginBottom: 25, marginTop: 5 }}>
          Let our smart AI create a personalized meal plan tailored to your body goals and food preferences.
        </Text>

        {/* 2. Select Goal */}
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>What is your primary goal?</Text>
        <View style={styles.optionsContainer}>
          {GOALS.map((g) => (
            <TouchableOpacity 
              key={g} 
              style={[styles.optionChip, goal === g ? { backgroundColor: theme.purple, borderColor: theme.purple } : { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => setGoal(g)}
            >
              <Text style={{ color: goal === g ? '#FFF' : theme.textSub, fontWeight: 'bold' }}>{g}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 3. Select Diet Type */}
        <Text style={[styles.sectionTitle, { color: theme.textMain, marginTop: 10 }]}>Dietary Preference</Text>
        <View style={styles.optionsContainer}>
          {DIET_TYPES.map((dt) => (
            <TouchableOpacity 
              key={dt} 
              style={[styles.optionChip, dietType === dt ? { backgroundColor: theme.purple, borderColor: theme.purple } : { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => setDietType(dt)}
            >
              <Text style={{ color: dietType === dt ? '#FFF' : theme.textSub, fontWeight: 'bold' }}>{dt}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 4. Generate Button */}
        <TouchableOpacity 
          style={[styles.generateBtn, { backgroundColor: isGenerating ? theme.cardBg : theme.purple, borderColor: isGenerating ? theme.purple : 'transparent', borderWidth: 1 }]} 
          onPress={generateDietPlan} 
          disabled={isGenerating}
          activeOpacity={0.8}
        >
          {isGenerating ? (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <ActivityIndicator color={theme.purple} size="small" style={{ marginRight: 10 }} />
              <Text style={{ color: theme.purple, fontSize: 16, fontWeight: 'bold' }}>Crafting your plan...</Text>
            </View>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="sparkles" size={20} color="#FFF" style={{ marginRight: 8 }} />
              <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }}>GENERATE DIET PLAN</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* 5. AI Generated Result Section */}
        {generatedPlan && (
          <View style={styles.resultContainer}>
            <View style={[styles.successBanner, { backgroundColor: theme.green + '20', borderColor: theme.green }]}>
              <Ionicons name="checkmark-circle" size={20} color={theme.green} style={{ marginRight: 8 }} />
              <Text style={{ color: theme.green, fontWeight: 'bold', fontSize: 14 }}>Plan Generated Successfully!</Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
              <View style={[styles.macroBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>Daily Target</Text>
                <Text style={{ color: theme.orange, fontSize: 20, fontWeight: 'bold' }}>{generatedPlan.calories}</Text>
              </View>
              <View style={[styles.macroBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>Protein Goal</Text>
                <Text style={{ color: theme.blue, fontSize: 20, fontWeight: 'bold' }}>{generatedPlan.protein}</Text>
              </View>
            </View>

            <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Your Menu</Text>
            
            {generatedPlan.meals.map((meal: any, index: number) => (
              <View key={index} style={[styles.mealCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <View style={[styles.mealIconBox, { backgroundColor: theme.purple + '15' }]}>
                  <MaterialCommunityIcons name={meal.icon} size={24} color={theme.purple} />
                </View>
                <View style={{ flex: 1, marginLeft: 15 }}>
                  <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold', marginBottom: 2 }}>{meal.time}</Text>
                  <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: '600' }}>{meal.name}</Text>
                </View>
                <Text style={{ color: theme.orange, fontSize: 14, fontWeight: 'bold' }}>{meal.kcal}</Text>
              </View>
            ))}

            <TouchableOpacity style={[styles.saveBtn, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="bookmark-outline" size={20} color={theme.textMain} style={{ marginRight: 8 }} />
              <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: 'bold' }}>Save to My Meals</Text>
            </TouchableOpacity>

          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 15 },
  
  sectionTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 12, letterSpacing: 0.5 },
  
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 25 },
  optionChip: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 20, borderWidth: 1, marginRight: 10, marginBottom: 10 },

  generateBtn: {
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    elevation: 5,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },

  resultContainer: { marginTop: 25, borderTopWidth: 1, borderTopColor: '#1F2937', paddingTop: 25 },
  successBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  
  macroBox: { flex: 1, padding: 15, borderRadius: 16, borderWidth: 1, marginHorizontal: 5, alignItems: 'center' },

  mealCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  mealIconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },

  saveBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 15, borderRadius: 12, borderWidth: 1, marginTop: 10 }
});