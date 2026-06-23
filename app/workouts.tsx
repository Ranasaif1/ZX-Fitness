import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hamare naye universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Workouts() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Workouts');

  // Updated premium dark theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    orange: '#F59E0B', pink: '#EC4899', border: '#1F2937'
  };

  const PT_MEMBERS = [
    {
      id: 'M001',
      name: 'Aman Verma',
      type: 'Personal Training',
      workoutAssigned: 'Push/Pull/Legs',
      dietAssigned: 'High Protein Bulking',
      avatar: 'AV',
      color: theme.purple
    },
    {
      id: 'M004',
      name: 'Neha Kapoor',
      type: 'Premium Plan',
      workoutAssigned: 'Cardio & Core',
      dietAssigned: 'Keto Weight Loss',
      avatar: 'NK',
      color: theme.pink
    },
    {
      id: 'M007',
      name: 'Rohit Kumar',
      type: 'Personal Training',
      workoutAssigned: 'Not Assigned',
      dietAssigned: 'Not Assigned',
      avatar: 'RK',
      color: theme.orange
    }
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Universal Top Header */}
      <Header />

      {/* 2. Page Specific Sub-Header */}
      <View style={styles.subHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <Text style={[styles.pageTitle, { color: theme.textMain }]}>Training & Diet</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color={theme.textMain} />
        </TouchableOpacity>
      </View>

      {/* 3. Local Tabs for this page */}
      <View style={styles.tabsContainer}>
        {['Workouts', 'Diet Plans'].map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity 
              key={tab} 
              onPress={() => setActiveTab(tab)}
              style={[styles.tabButton, isActive && { borderBottomColor: theme.purple, borderBottomWidth: 2 }]}
            >
              <Text style={[styles.tabText, { color: isActive ? theme.purple : theme.textSub, fontWeight: isActive ? 'bold' : 'normal' }]}>
                {tab}
              </Text>
            </TouchableOpacity>
          )
        })}
      </View>

      {/* 4. Main Content */}
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Premium Clients</Text>
        
        {PT_MEMBERS.map((client) => (
          <View key={client.id} style={[styles.clientCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            <View style={styles.clientHeader}>
              <View style={[styles.avatar, { backgroundColor: client.color + '15' }]}>
                <Text style={{ color: client.color, fontWeight: 'bold' }}>{client.avatar}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.clientName, { color: theme.textMain }]}>{client.name}</Text>
                <Text style={[styles.clientType, { color: theme.orange }]}>{client.type}</Text>
              </View>
              <TouchableOpacity style={[styles.assignBtn, { backgroundColor: theme.purple + '20' }]}>
                <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>Assign +</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.planRow}>
              <MaterialCommunityIcons name="dumbbell" size={18} color={theme.textSub} style={{ width: 24 }} />
              <Text style={{ color: theme.textSub, fontSize: 13, flex: 1 }}>Workout:</Text>
              <Text style={{ color: client.workoutAssigned === 'Not Assigned' ? theme.orange : theme.textMain, fontSize: 13, fontWeight: 'bold' }}>
                {client.workoutAssigned}
              </Text>
            </View>

            <View style={styles.planRow}>
              <MaterialCommunityIcons name="food-apple" size={18} color={theme.textSub} style={{ width: 24 }} />
              <Text style={{ color: theme.textSub, fontSize: 13, flex: 1 }}>Diet Plan:</Text>
              <Text style={{ color: client.dietAssigned === 'Not Assigned' ? theme.orange : theme.textMain, fontSize: 13, fontWeight: 'bold' }}>
                {client.dietAssigned}
              </Text>
            </View>

          </View>
        ))}
        
        {/* Extra space for scrolling above BottomNav */}
        <View style={{ height: 30 }} />
      </ScrollView>

      {/* 5. Universal Bottom Navigation */}
      <BottomNav />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 15 },
  pageTitle: { fontSize: 20, fontWeight: 'bold' },
  
  tabsContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 16 },
  tabButton: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabText: { fontSize: 15 },
  
  scroll: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 16, marginTop: 8 },
  
  clientCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
  clientHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  // Avatar ko bhi thoda square-ish kar diya hai (borderRadius 12) members page ki tarah
  avatar: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  clientName: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  clientType: { fontSize: 12, fontWeight: '600' },
  
  assignBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  
  divider: { height: 1, width: '100%', marginBottom: 12 },
  
  planRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
});