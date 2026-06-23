import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Trainers() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    orange: '#F59E0B', blue: '#3B82F6', border: '#1F2937'
  };

  // Dummy Trainer Data
  const trainers = [
    { id: '1', name: 'Sir Ali Khan', specialty: 'Bodybuilding & Powerlifting', shift: 'Evening (4PM - 10PM)', clients: 12, rating: 4.8, status: 'Active', avatar: 'AK' },
    { id: '2', name: 'Coach Sarah', specialty: 'Yoga & Pilates', shift: 'Morning (6AM - 12PM)', clients: 8, rating: 4.9, status: 'Active', avatar: 'CS' },
    { id: '3', name: 'Zain MMA', specialty: 'Boxing & MMA', shift: 'Night (8PM - 12AM)', clients: 5, rating: 4.7, status: 'Active', avatar: 'ZM' },
    { id: '4', name: 'Usman Tariq', specialty: 'General Fitness', shift: 'Morning (6AM - 2PM)', clients: 0, rating: 4.2, status: 'On Leave', avatar: 'UT' },
  ];

  const filteredTrainers = trainers.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      <Header />

      {/* Page Header */}
      <View style={styles.subHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Manage Trainers</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>Staff & PT Coach Directory</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.purple + '15', borderColor: theme.purple + '40' }]}>
            <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 5 }}>Total Staff</Text>
            <Text style={{ color: theme.purple, fontSize: 24, fontWeight: 'bold' }}>{trainers.length}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.orange + '15', borderColor: theme.orange + '40' }]}>
            <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 5 }}>Active PT Clients</Text>
            <Text style={{ color: theme.orange, fontSize: 24, fontWeight: 'bold' }}>
              {trainers.reduce((sum, current) => sum + current.clients, 0)}
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: theme.textMain }]}
            placeholder="Search by name or specialty..."
            placeholderTextColor={theme.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Trainer List */}
        {filteredTrainers.map((trainer) => (
          <View key={trainer.id} style={[styles.trainerCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            {/* Top Row: Avatar, Name, Specialty & Status */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={[styles.avatar, { backgroundColor: trainer.status === 'Active' ? theme.blue + '20' : theme.border }]}>
                  <Text style={{ color: trainer.status === 'Active' ? theme.blue : theme.textSub, fontWeight: 'bold', fontSize: 16 }}>{trainer.avatar}</Text>
                </View>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={[styles.trainerName, { color: theme.textMain }]}>{trainer.name}</Text>
                  <Text style={[styles.specialty, { color: theme.textSub }]} numberOfLines={1}>{trainer.specialty}</Text>
                </View>
              </View>
              
              <View style={[styles.statusBadge, { backgroundColor: trainer.status === 'Active' ? theme.green + '15' : theme.textSub + '20' }]}>
                <Text style={{ color: trainer.status === 'Active' ? theme.green : theme.textSub, fontSize: 10, fontWeight: 'bold' }}>
                  {trainer.status.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Middle Row: Shift, Rating, Clients */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
              <View>
                <Text style={{ color: theme.textSub, fontSize: 11, marginBottom: 2 }}>SHIFT TIMINGS</Text>
                <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: '600' }}>{trainer.shift}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                  <Ionicons name="star" size={12} color={theme.orange} style={{ marginRight: 4 }} />
                  <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold' }}>{trainer.rating}</Text>
                </View>
                <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>{trainer.clients} PT Clients</Text>
              </View>
            </View>

            {/* Bottom Row: Action Buttons */}
            <View style={[styles.actionRow, { borderTopColor: theme.border }]}>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="call-outline" size={18} color={theme.blue} style={{ marginRight: 6 }} />
                <Text style={{ color: theme.blue, fontSize: 13, fontWeight: '600' }}>Call</Text>
              </TouchableOpacity>
              
              <View style={{ width: 1, height: '100%', backgroundColor: theme.border }} />

              <TouchableOpacity style={styles.actionBtn}>
                <MaterialCommunityIcons name="whatsapp" size={18} color="#25D366" style={{ marginRight: 6 }} />
                <Text style={{ color: '#25D366', fontSize: 13, fontWeight: '600' }}>Message</Text>
              </TouchableOpacity>
            </View>

          </View>
        ))}

      </ScrollView>

      {/* Floating Action Button for Adding New Trainer */}
      <TouchableOpacity style={[styles.fab, { backgroundColor: theme.blue }]}>
        <Ionicons name="add" size={28} color="#FFF" />
      </TouchableOpacity>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { paddingHorizontal: 20, paddingBottom: 15, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statCard: { width: '48%', padding: 16, borderRadius: 16, borderWidth: 1 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  searchInput: { flex: 1, fontSize: 14 },

  trainerCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 15 },
  avatar: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  trainerName: { fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  specialty: { fontSize: 13 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },

  actionRow: { flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center', borderTopWidth: 1, paddingTop: 12 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, paddingHorizontal: 20 },

  fab: { position: 'absolute', bottom: 90, right: 20, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
});