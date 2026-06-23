import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare custom components
import UserBottomNav from '../../src/components/UserBottomNav';
import UserHeader from '../../src/components/UserHeader';

export default function UserSchedules() {
  const [activeTab, setActiveTab] = useState('Reminders');

  // Premium Dark Theme matching your reference
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', blue: '#3B82F6', 
    border: '#1F2937'
  };

  // Dummy Schedule/Reminders Data
  const REMINDERS = [
    { id: '1', title: 'Workout', subtitle: 'Push Day', time: 'Today, 07:00 AM', icon: 'dumbbell', color: theme.green, type: 'material' },
    { id: '2', title: 'Meal', subtitle: 'Breakfast', time: 'Today, 08:00 AM', icon: 'food-apple', color: theme.orange, type: 'material' },
    { id: '3', title: 'Meal', subtitle: 'Lunch', time: 'Today, 01:00 PM', icon: 'food-fork-drink', color: theme.orange, type: 'material' },
    { id: '4', title: 'Meal', subtitle: 'Snack', time: 'Today, 04:00 PM', icon: 'cupcake', color: theme.orange, type: 'material' },
    { id: '5', title: 'Meal', subtitle: 'Dinner', time: 'Today, 08:00 PM', icon: 'room-service', color: theme.orange, type: 'material' },
    { id: '6', title: 'Water', subtitle: 'Drink Water', time: 'Every 2 Hours', icon: 'water-outline', color: theme.blue, type: 'ionicon' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header Component */}
      <UserHeader title="Schedule & Reminders" rightIcon="notification" />

      <View style={{ flex: 1 }}>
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

          {/* 3. Tabs: Schedule vs Reminders */}
          <View style={[styles.tabsContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            {['Schedule', 'Reminders'].map((tab) => {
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

          {/* 4. Upcoming Reminders List */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, marginTop: 10 }}>
            <Text style={[styles.sectionTitle, { color: theme.textSub, marginBottom: 0 }]}>Upcoming {activeTab}</Text>
            <TouchableOpacity>
              <Ionicons name="add-circle-outline" size={24} color={theme.purple} />
            </TouchableOpacity>
          </View>

          {REMINDERS.map((item) => (
            <View key={item.id} style={[styles.reminderCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              
              {/* Left Side: Icon */}
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                  {item.type === 'ionicon' ? (
                    <Ionicons name={item.icon as any} size={22} color={item.color} />
                  ) : (
                    <MaterialCommunityIcons name={item.icon as any} size={22} color={item.color} />
                  )}
                </View>

                {/* Middle: Details */}
                <View style={{ marginLeft: 15 }}>
                  <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold', marginBottom: 2 }}>{item.title}</Text>
                  <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: 'bold' }}>{item.subtitle}</Text>
                </View>
              </View>

              {/* Right Side: Time */}
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: '500' }}>{item.time}</Text>
              </View>

            </View>
          ))}

        </ScrollView>
      </View>

      {/* 5. Bottom Navigation Component */}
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
  },

  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  }
});