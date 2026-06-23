import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare custom components
import UserBottomNav from '../../src/components/UserBottomNav';
import UserHeader from '../../src/components/UserHeader';

export default function UserDiet() {
  const [activeTab, setActiveTab] = useState('Meal Plan');

  // Premium Dark Theme matching your reference
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', blue: '#3B82F6', 
    yellow: '#FACC15', border: '#1F2937'
  };

  // Dummy Meals Data
  const TODAY_MEALS = [
    { id: '1', type: 'Breakfast', name: 'Oats with Banana & Nuts', kcal: '450 kcal', icon: 'bowl-mix', color: theme.orange },
    { id: '2', type: 'Lunch', name: 'Grilled Chicken with Rice', kcal: '550 kcal', icon: 'food-drumstick', color: theme.blue },
    { id: '3', type: 'Snack', name: 'Greek Yogurt with Berries', kcal: '200 kcal', icon: 'cupcake', color: theme.purple },
    { id: '4', type: 'Dinner', name: 'Salmon with Vegetables', kcal: '450 kcal', icon: 'fish', color: theme.green },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header Component */}
      <UserHeader title="Diet Plan" rightIcon="notification" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}>
        
        {/* 2. Date Selector Strip */}
        <View style={styles.dateStrip}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={20} color={theme.textSub} />
          </TouchableOpacity>
          <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Today, 18 Jun</Text>
          <TouchableOpacity>
            <Ionicons name="chevron-forward" size={20} color={theme.textSub} />
          </TouchableOpacity>
        </View>

        {/* 3. Top Macros Tracker */}
        <View style={[styles.macrosContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          <View style={styles.macroItem}>
            <View style={[styles.macroRing, { borderColor: theme.green }]}>
              <Ionicons name="flame" size={18} color={theme.green} />
            </View>
            <Text style={[styles.macroValue, { color: theme.textMain }]}>1,060</Text>
            <Text style={{ color: theme.textSub, fontSize: 10 }}>/ 2,200 kcal</Text>
          </View>

          <View style={styles.macroItem}>
            <View style={[styles.macroRing, { borderColor: theme.blue }]}>
              <MaterialCommunityIcons name="food-steak" size={18} color={theme.blue} />
            </View>
            <Text style={[styles.macroValue, { color: theme.textMain }]}>120</Text>
            <Text style={{ color: theme.textSub, fontSize: 10 }}>/ 150 g</Text>
          </View>

          <View style={styles.macroItem}>
            <View style={[styles.macroRing, { borderColor: theme.orange }]}>
              <MaterialCommunityIcons name="bread-slice" size={18} color={theme.orange} />
            </View>
            <Text style={[styles.macroValue, { color: theme.textMain }]}>140</Text>
            <Text style={{ color: theme.textSub, fontSize: 10 }}>/ 220 g</Text>
          </View>

          <View style={styles.macroItem}>
            <View style={[styles.macroRing, { borderColor: theme.yellow }]}>
              <MaterialCommunityIcons name="peanut" size={18} color={theme.yellow} />
            </View>
            <Text style={[styles.macroValue, { color: theme.textMain }]}>80</Text>
            <Text style={{ color: theme.textSub, fontSize: 10 }}>/ 70 g</Text>
          </View>

        </View>

        {/* 4. Tabs: Meal Plan vs AI Generated */}
        <View style={[styles.tabsContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          {['Meal Plan', 'AI Generated'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity 
                key={tab} 
                onPress={() => setActiveTab(tab)}
                style={[styles.tabBtn, isActive && { backgroundColor: theme.purple }]}
              >
                <Text style={{ color: isActive ? '#FFF' : theme.textSub, fontWeight: isActive ? 'bold' : '600', fontSize: 13 }}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 5. Today's Meals List */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Today's Meals</Text>

        {TODAY_MEALS.map((meal) => (
          <View key={meal.id} style={[styles.mealCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            {/* Meal Icon */}
            <View style={[styles.mealIconBox, { backgroundColor: meal.color + '15' }]}>
              <MaterialCommunityIcons name={meal.icon as any} size={28} color={meal.color} />
            </View>

            {/* Meal Details */}
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: 'bold', marginBottom: 4 }}>{meal.type}</Text>
              <Text style={{ color: theme.textSub, fontSize: 13 }}>{meal.name}</Text>
            </View>

            {/* Calories */}
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold' }}>{meal.kcal}</Text>

          </View>
        ))}

        {/* 6. Add Meal Button */}
        <TouchableOpacity style={[styles.addMealBtn, { backgroundColor: theme.purple + '20', borderColor: theme.purple }]}>
          <Ionicons name="add" size={20} color={theme.purple} style={{ marginRight: 6 }} />
          <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 15 }}>Add Meal</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* 7. Bottom Navigation Component */}
      <UserBottomNav />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  dateStrip: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 5,
    marginBottom: 20,
  },

  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 25,
  },
  macroItem: {
    alignItems: 'center',
  },
  macroRing: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  macroValue: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 2,
  },

  tabsContainer: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 25,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginBottom: 15,
  },

  mealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 15,
  },
  mealIconBox: {
    width: 55,
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  addMealBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginTop: 10,
  }
});