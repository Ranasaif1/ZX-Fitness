import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare naye components
import UserBottomNav from '../../src/components/UserBottomNav';
import UserHeader from '../../src/components/UserHeader';

export default function UserWorkouts() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', border: '#1F2937'
  };

  const FILTERS = ['All', 'Push', 'Pull', 'Legs', 'Cardio', 'Abs'];

  // Dummy Workouts Data matching your reference image
  const WORKOUTS = [
    { id: '1', title: 'Push Day', muscles: 'Chest - Shoulders - Triceps', time: '45 min', category: 'Push', icon: 'human-handsup' },
    { id: '2', title: 'Pull Day', muscles: 'Back - Biceps', time: '45 min', category: 'Pull', icon: 'human-handsdown' },
    { id: '3', title: 'Leg Day', muscles: 'Quads - Hamstrings', time: '50 min', category: 'Legs', icon: 'run' },
    { id: '4', title: 'Upper Body', muscles: 'Chest - Back - Arms', time: '60 min', category: 'Push', icon: 'weight-lifter' },
    { id: '5', title: 'Full Body', muscles: 'Full Body Workout', time: '60 min', category: 'All', icon: 'dumbbell' },
    { id: '6', title: 'Abs Workout', muscles: 'Core Strength', time: '20 min', category: 'Abs', icon: 'yoga' },
    { id: '7', title: 'HIIT Burn', muscles: 'Fat Loss - Endurance', time: '30 min', category: 'Cardio', icon: 'fire' },
  ];

  // Filter Logic
  const filteredWorkouts = WORKOUTS.filter(w => activeFilter === 'All' || w.category === activeFilter || (activeFilter === 'All' && w.category === 'All'));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header Component */}
      <UserHeader title="Workouts" rightIcon="notification" />

      <View style={{ flex: 1 }}>
        {/* 2. Top Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
            {FILTERS.map(filter => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity 
                  key={filter} 
                  onPress={() => setActiveFilter(filter)}
                  style={[
                    styles.filterChip, 
                    { 
                      backgroundColor: isActive ? theme.purple : 'transparent',
                      borderColor: isActive ? theme.purple : theme.border
                    }
                  ]}
                >
                  <Text style={{ 
                    color: isActive ? '#FFF' : theme.textSub, 
                    fontSize: 13, 
                    fontWeight: isActive ? 'bold' : '600' 
                  }}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* 3. Main Workouts List */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}>
          
          <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Recommended for You</Text>

          {filteredWorkouts.map((workout) => (
            <TouchableOpacity key={workout.id} style={[styles.workoutCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} activeOpacity={0.8}>
              
              {/* Left Side: Thumbnail/Icon */}
              <View style={[styles.thumbnail, { backgroundColor: '#1A2235' }]}>
                <MaterialCommunityIcons name={workout.icon as any} size={32} color={theme.purple} />
              </View>

              {/* Middle: Details */}
              <View style={styles.cardDetails}>
                <Text style={[styles.workoutTitle, { color: theme.textMain }]}>{workout.title}</Text>
                <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 4 }}>{workout.muscles}</Text>
                <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 8, fontWeight: 'bold' }}>{workout.time}</Text>
              </View>

              {/* Right Side: Play Button */}
              <View style={[styles.playBtn, { backgroundColor: theme.purple + '20' }]}>
                <Ionicons name="play" size={20} color={theme.purple} style={{ marginLeft: 2 }} />
              </View>

            </TouchableOpacity>
          ))}

          {filteredWorkouts.length === 0 && (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <Ionicons name="barbell-outline" size={48} color={theme.textSub} style={{ marginBottom: 10 }} />
              <Text style={{ color: theme.textSub }}>No workouts found for this category.</Text>
            </View>
          )}

        </ScrollView>
      </View>

      {/* 4. Bottom Navigation Component */}
      <UserBottomNav />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  filterContainer: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginTop: 20,
    marginBottom: 15,
  },

  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 15,
  },
  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  workoutTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  playBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  }
});