import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Renewals() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Expiring Soon');
  const [searchQuery, setSearchQuery] = useState('');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    red: '#EF4444', orange: '#F59E0B', border: '#1F2937'
  };

  // Dummy Data for Renewals
  const members = [
    { id: '1', name: 'Aman Verma', plan: '3 Months Pro', amount: '₹4,500', date: 'Tomorrow', status: 'Expiring Soon', avatar: 'AV', phone: '+919876543210' },
    { id: '2', name: 'Neha Kapoor', plan: '1 Month Basic', amount: '₹1,500', date: 'In 3 Days', status: 'Expiring Soon', avatar: 'NK', phone: '+919876543211' },
    { id: '3', name: 'Vikram Singh', plan: '6 Months VIP', amount: '₹8,000', date: '15 Jun 2026', status: 'Overdue', avatar: 'VS', phone: '+919876543212' },
    { id: '4', name: 'Rohit Kumar', plan: '1 Month Basic', amount: '₹1,500', date: '12 Jun 2026', status: 'Overdue', avatar: 'RK', phone: '+919876543213' },
  ];

  const filteredMembers = members.filter(m => m.status === activeTab && m.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <Header />

      <View style={styles.subHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Membership Renewals</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>Track dues and remind members</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {['Expiring Soon', 'Overdue'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              onPress={() => setActiveTab(tab)}
              style={[
                styles.filterTab, 
                activeTab === tab ? { backgroundColor: tab === 'Overdue' ? theme.red : theme.orange } : { backgroundColor: theme.cardBg, borderWidth: 1, borderColor: theme.border }
              ]}
            >
              <Text style={{ color: activeTab === tab ? '#FFF' : theme.textSub, fontSize: 13, fontWeight: 'bold' }}>
                {tab} {tab === 'Overdue' ? '(2)' : '(2)'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: theme.textMain }]}
            placeholder="Search member..."
            placeholderTextColor={theme.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Members List */}
        {filteredMembers.map((member) => (
          <View key={member.id} style={[styles.memberCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.avatar, { backgroundColor: activeTab === 'Overdue' ? theme.red + '20' : theme.orange + '20' }]}>
                  <Text style={{ color: activeTab === 'Overdue' ? theme.red : theme.orange, fontWeight: 'bold' }}>{member.avatar}</Text>
                </View>
                <View>
                  <Text style={[styles.memberName, { color: theme.textMain }]}>{member.name}</Text>
                  <Text style={[styles.planText, { color: theme.textSub }]}>{member.plan}</Text>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>{member.amount}</Text>
                <Text style={{ color: activeTab === 'Overdue' ? theme.red : theme.orange, fontSize: 11, fontWeight: 'bold', marginTop: 2 }}>
                  {activeTab === 'Overdue' ? 'Expired: ' : 'Expiring: '} {member.date}
                </Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={{ flexDirection: 'row', gap: 10, borderTopWidth: 1, borderTopColor: theme.border, paddingTop: 12 }}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#25D36620', flex: 1 }]}>
                <MaterialCommunityIcons name="whatsapp" size={18} color="#25D366" style={{ marginRight: 6 }} />
                <Text style={{ color: '#25D366', fontWeight: 'bold', fontSize: 12 }}>Send Reminder</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.purple, flex: 1 }]}>
                <Ionicons name="card" size={18} color="#FFF" style={{ marginRight: 6 }} />
                <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 12 }}>Renew Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredMembers.length === 0 && (
          <Text style={{ color: theme.textSub, textAlign: 'center', marginTop: 30 }}>No members found in this category.</Text>
        )}

      </ScrollView>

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

  memberCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 15 },
  avatar: { width: 42, height: 42, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  memberName: { fontSize: 16, fontWeight: 'bold', marginBottom: 2 },
  planText: { fontSize: 12 },

  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 8 },
});