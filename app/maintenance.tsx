import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Maintenance() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    orange: '#F59E0B', red: '#EF4444', blue: '#3B82F6', border: '#1F2937'
  };

  // Dummy Maintenance Data
  const [machines, setMachines] = useState([
    { id: '1', name: 'Treadmill A (Matrix)', type: 'Cardio', status: 'Under Repair', lastServiced: '10 May 2026', nextDue: 'Repairing...', issue: 'Motor belt slipping', icon: 'run-fast', color: theme.red },
    { id: '2', name: 'Leg Press Machine', type: 'Strength', status: 'Needs Oiling', lastServiced: '15 Jan 2026', nextDue: 'Overdue', issue: 'Squeaking noise on heavy weights', icon: 'weight-lifter', color: theme.orange },
    { id: '3', name: 'Elliptical Cross Trainer', type: 'Cardio', status: 'Working', lastServiced: '01 Jun 2026', nextDue: '01 Dec 2026', issue: 'None', icon: 'bike', color: theme.green },
    { id: '4', name: 'Cable Cross-over', type: 'Strength', status: 'Working', lastServiced: '20 May 2026', nextDue: '20 Nov 2026', issue: 'None', icon: 'dumbbell', color: theme.green },
  ]);

  // Filter Logic
  const filteredMachines = machines.filter(m => 
    (filter === 'All' || (filter === 'Issues' && m.status !== 'Working')) &&
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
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
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Machine Maintenance</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>Track repairs and servicing</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.red + '15', borderColor: theme.red + '40' }]}>
            <Text style={{ color: theme.red, fontSize: 12, fontWeight: 'bold', marginBottom: 5 }}>Under Repair</Text>
            <Text style={{ color: theme.textMain, fontSize: 24, fontWeight: 'bold' }}>
              {machines.filter(m => m.status === 'Under Repair').length}
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.orange + '15', borderColor: theme.orange + '40' }]}>
            <Text style={{ color: theme.orange, fontSize: 12, fontWeight: 'bold', marginBottom: 5 }}>Service Due</Text>
            <Text style={{ color: theme.textMain, fontSize: 24, fontWeight: 'bold' }}>
              {machines.filter(m => m.status === 'Needs Oiling').length}
            </Text>
          </View>
        </View>

        {/* Search & Filter Row */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
          <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border, flex: 1, marginRight: 10 }]}>
            <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
            <TextInput
              style={[styles.searchInput, { color: theme.textMain }]}
              placeholder="Search machine..."
              placeholderTextColor={theme.textSub}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          
          <TouchableOpacity 
            style={[styles.filterBtn, { backgroundColor: filter === 'Issues' ? theme.red + '20' : theme.cardBg, borderColor: filter === 'Issues' ? theme.red : theme.border }]}
            onPress={() => setFilter(filter === 'All' ? 'Issues' : 'All')}
          >
            <Ionicons name="warning-outline" size={20} color={filter === 'Issues' ? theme.red : theme.textSub} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Equipment List</Text>

        {/* Machines List */}
        {filteredMachines.map((machine) => (
          <View key={machine.id} style={[styles.machineCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            {/* Top Row: Icon, Name & Badge */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={[styles.iconBox, { backgroundColor: machine.color + '15' }]}>
                  <MaterialCommunityIcons name={machine.icon as any} size={24} color={machine.color} />
                </View>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={[styles.machineName, { color: theme.textMain }]} numberOfLines={1}>{machine.name}</Text>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>{machine.type}</Text>
                </View>
              </View>

              <View style={[styles.badge, { backgroundColor: machine.color + '20' }]}>
                <Text style={{ color: machine.color, fontSize: 10, fontWeight: 'bold' }}>
                  {machine.status.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Issue Note (If any) */}
            {machine.issue !== 'None' && (
              <View style={[styles.issueBox, { backgroundColor: theme.bg }]}>
                <Ionicons name="alert-circle" size={14} color={machine.color} style={{ marginRight: 6 }} />
                <Text style={{ color: theme.textSub, fontSize: 12, flex: 1 }}>{machine.issue}</Text>
              </View>
            )}

            {/* Bottom Row: Dates & Action */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 10 }}>
              <View>
                <Text style={{ color: theme.textSub, fontSize: 11, marginBottom: 4 }}>Last Serviced: {machine.lastServiced}</Text>
                <Text style={{ color: theme.textMain, fontSize: 12, fontWeight: '600' }}>Next Due: {machine.nextDue}</Text>
              </View>
              
              {machine.status !== 'Working' ? (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.green }]}>
                  <Ionicons name="checkmark-done" size={16} color="#FFF" style={{ marginRight: 4 }} />
                  <Text style={{ color: '#FFF', fontSize: 12, fontWeight: 'bold' }}>Mark Fixed</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.cardBg, borderWidth: 1, borderColor: theme.border }]}>
                  <Ionicons name="build-outline" size={16} color={theme.textSub} style={{ marginRight: 4 }} />
                  <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>Log Service</Text>
                </TouchableOpacity>
              )}
            </View>

          </View>
        ))}

      </ScrollView>

      {/* Floating Action Button for Adding New Machine */}
      <TouchableOpacity style={[styles.fab, { backgroundColor: theme.purple }]}>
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

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 14 },
  filterBtn: { width: 50, height: 50, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },

  machineCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 15 },
  iconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  machineName: { fontSize: 16, fontWeight: 'bold', marginBottom: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },

  issueBox: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 8, marginTop: 5, marginBottom: 5 },
  
  actionBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },

  fab: { position: 'absolute', bottom: 90, right: 20, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
});