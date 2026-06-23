import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function PTClients() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Active');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    orange: '#F59E0B', red: '#EF4444', blue: '#3B82F6', border: '#1F2937'
  };

  // Dummy PT Clients Data
  const ptClients = [
    { id: '1', name: 'Zohaib Ali', trainer: 'Sir Ali Khan', package: '12 Sessions PT', completed: 8, total: 12, status: 'Active', avatar: 'ZA', phone: '+923001234567' },
    { id: '2', name: 'Sara Khan', trainer: 'Coach Sarah', package: 'Monthly VIP PT', completed: 25, total: 30, status: 'Active', avatar: 'SK', phone: '+923001234568' },
    { id: '3', name: 'Omer Farooq', trainer: 'Zain MMA', package: '24 Sessions PT', completed: 22, total: 24, status: 'Expiring Soon', avatar: 'OF', phone: '+923001234569' },
    { id: '4', name: 'Fahad Mustafa', trainer: 'Sir Ali Khan', package: '12 Sessions PT', completed: 12, total: 12, status: 'Expired', avatar: 'FM', phone: '+923001234570' },
  ];

  // Filter Logic
  const filteredClients = ptClients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) || client.trainer.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'Active') return client.status !== 'Expired' && matchesSearch;
    if (activeTab === 'Expired') return client.status === 'Expired' && matchesSearch;
    return matchesSearch;
  });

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
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>PT Clients</Text>
            <Text style={{ color: theme.purple, fontSize: 13, marginTop: 2, fontWeight: 'bold' }}>VIP Personal Training</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* Tabs for Active/Expired */}
        <View style={styles.tabsContainer}>
          {['Active', 'Expired'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              onPress={() => setActiveTab(tab)}
              style={[
                styles.filterTab, 
                activeTab === tab 
                  ? { backgroundColor: tab === 'Active' ? theme.purple : theme.red, borderColor: 'transparent' } 
                  : { backgroundColor: theme.cardBg, borderWidth: 1, borderColor: theme.border }
              ]}
            >
              <Text style={{ color: activeTab === tab ? '#FFF' : theme.textSub, fontSize: 13, fontWeight: 'bold' }}>
                {tab} Clients
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: theme.textMain }]}
            placeholder="Search client or trainer..."
            placeholderTextColor={theme.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>{activeTab} PT Roster</Text>

        {/* PT Clients List */}
        {filteredClients.map((client) => {
          const progress = client.completed / client.total;
          const isExpiring = client.status === 'Expiring Soon';

          return (
            <View key={client.id} style={[styles.clientCard, { backgroundColor: theme.cardBg, borderColor: isExpiring ? theme.orange : theme.border }]}>
              
              {/* Top Row: Avatar & Details */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <View style={[styles.avatar, { backgroundColor: theme.purple + '20' }]}>
                    <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 16 }}>{client.avatar}</Text>
                  </View>
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={[styles.clientName, { color: theme.textMain }]} numberOfLines={1}>{client.name}</Text>
                    <Text style={{ color: theme.textSub, fontSize: 12 }}>{client.package}</Text>
                  </View>
                </View>

                {/* Trainer Badge */}
                <View style={[styles.trainerBadge, { backgroundColor: theme.blue + '15' }]}>
                  <Ionicons name="person" size={10} color={theme.blue} style={{ marginRight: 4 }} />
                  <Text style={{ color: theme.blue, fontSize: 10, fontWeight: 'bold' }}>{client.trainer.toUpperCase()}</Text>
                </View>
              </View>

              {/* Middle Row: Sessions Progress */}
              <View style={[styles.progressBox, { backgroundColor: theme.bg }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: '600' }}>SESSIONS COMPLETED</Text>
                  <Text style={{ color: isExpiring ? theme.orange : theme.textMain, fontSize: 12, fontWeight: 'bold' }}>
                    {client.completed} / {client.total}
                  </Text>
                </View>
                
                {/* Progress Bar */}
                <View style={[styles.progressBarBg, { backgroundColor: theme.border }]}>
                  <View style={[styles.progressBarFill, { width: `${progress * 100}%`, backgroundColor: isExpiring ? theme.orange : theme.purple }]} />
                </View>

                {isExpiring && (
                  <Text style={{ color: theme.orange, fontSize: 10, marginTop: 8, fontWeight: 'bold' }}>
                    <Ionicons name="warning" size={10} /> Package is about to expire!
                  </Text>
                )}
              </View>

              {/* Bottom Row: Actions */}
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: 1, flex: 1 }]}>
                  <Ionicons name="calendar-outline" size={16} color={theme.textSub} style={{ marginRight: 6 }} />
                  <Text style={{ color: theme.textSub, fontWeight: 'bold', fontSize: 12 }}>Log Session</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#25D36620', flex: 1 }]}>
                  <MaterialCommunityIcons name="whatsapp" size={18} color="#25D366" style={{ marginRight: 6 }} />
                  <Text style={{ color: '#25D366', fontWeight: 'bold', fontSize: 12 }}>Message</Text>
                </TouchableOpacity>
              </View>

            </View>
          );
        })}

        {filteredClients.length === 0 && (
          <Text style={{ color: theme.textSub, textAlign: 'center', marginTop: 30 }}>No clients found.</Text>
        )}

      </ScrollView>

      {/* Floating Action Button for Assigning New PT */}
      <TouchableOpacity style={[styles.fab, { backgroundColor: theme.purple }]}>
        <Ionicons name="person-add" size={24} color="#FFF" />
      </TouchableOpacity>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { paddingHorizontal: 20, paddingBottom: 15, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },

  tabsContainer: { flexDirection: 'row', marginBottom: 20 },
  filterTab: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center', marginRight: 10 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  searchInput: { flex: 1, fontSize: 14 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },

  clientCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 15 },
  avatar: { width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  clientName: { fontSize: 17, fontWeight: 'bold', marginBottom: 2 },
  trainerBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },

  progressBox: { padding: 12, borderRadius: 10 },
  progressBarBg: { height: 6, borderRadius: 3, width: '100%', overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 3 },

  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 8 },

  fab: { position: 'absolute', bottom: 90, right: 20, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
});