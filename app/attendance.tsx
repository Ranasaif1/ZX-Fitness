import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components import
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Attendance() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Date Selector States
  const [isCalendarVisible, setCalendarVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('Today, 18 Jun 2026');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', blue: '#3B82F6',
    green: '#10B981', orange: '#F59E0B', red: '#EF4444', border: '#1F2937'
  };

  // Dynamic Data Logic (Change data based on selected date)
  const getDummyData = (filter: string) => {
    if (filter === 'Yesterday, 17 Jun') {
      return {
        checkedIn: 110, pending: 0, absent: 14,
        list: [
          { id: 'M001', name: 'Aman Verma', time: '07:30 AM', status: 'Checked In', avatar: 'AV', color: theme.purple },
          { id: 'M004', name: 'Neha Kapoor', time: '--', status: 'Absent', avatar: 'NK', color: theme.red },
          { id: 'M005', name: 'Vikram Singh', time: '06:45 PM', status: 'Checked In', avatar: 'VS', color: theme.textSub },
        ]
      };
    } else if (filter === 'This Month (June)') {
      return {
        checkedIn: 3200, pending: 0, absent: 150,
        list: [
          { id: 'M001', name: 'Aman Verma', time: '24/26 Days', status: 'Regular', avatar: 'AV', color: theme.purple },
          { id: 'M002', name: 'Priya Sharma', time: '18/26 Days', status: 'Irregular', avatar: 'PS', color: theme.orange },
        ]
      };
    } else {
      // Default: Today
      return {
        checkedIn: 124, pending: 86, absent: 0,
        list: [
          { id: 'M001', name: 'Aman Verma', time: '07:30 AM', status: 'Checked In', avatar: 'AV', color: theme.purple },
          { id: 'M002', name: 'Priya Sharma', time: '08:15 AM', status: 'Checked In', avatar: 'PS', color: theme.blue },
          { id: 'M004', name: 'Neha Kapoor', time: '--', status: 'Pending', avatar: 'NK', color: theme.orange },
          { id: 'M005', name: 'Vikram Singh', time: '--', status: 'Pending', avatar: 'VS', color: theme.textSub },
          { id: 'M007', name: 'Rohit Kumar', time: '06:00 AM', status: 'Checked In', avatar: 'RK', color: theme.green },
        ]
      };
    }
  };

  const currentData = getDummyData(selectedFilter);
  const [members, setMembers] = useState(currentData.list);

  // Jab filter change ho toh list update karein
  const handleFilterSelect = (filter: string) => {
    setSelectedFilter(filter);
    setMembers(getDummyData(filter).list);
    setCalendarVisible(false);
  };

  // Handle Mark Attendance (Only for 'Today')
  const markPresent = (id: string) => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMembers(members.map(member => 
      member.id === id ? { ...member, status: 'Checked In', time: currentTime } : member
    ));
  };

  const filteredMembers = members.filter(member => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    member.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      <Header />

      {/* Page Sub-Header (Clickable Date) */}
      <View style={styles.subHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Attendance Record</Text>
            <TouchableOpacity onPress={() => setCalendarVisible(true)} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
              <Text style={{ color: theme.purple, fontSize: 13, fontWeight: '600', marginRight: 4 }}>
                {selectedFilter}
              </Text>
              <Ionicons name="chevron-down" size={14} color={theme.purple} />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity 
          style={[styles.calendarBtn, { backgroundColor: theme.purple + '20', borderColor: theme.purple }]}
          onPress={() => setCalendarVisible(true)}
        >
          <Ionicons name="calendar-outline" size={20} color={theme.purple} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* Dynamic Stats Row based on selected date */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.green + '15', borderColor: theme.green + '40' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
              <Ionicons name="checkmark-circle" size={16} color={theme.green} style={{ marginRight: 6 }} />
              <Text style={{ color: theme.textMain, fontSize: 12 }}>{selectedFilter.includes('Month') ? 'Total Check-ins' : 'Checked In'}</Text>
            </View>
            <Text style={{ color: theme.green, fontSize: 24, fontWeight: 'bold' }}>{currentData.checkedIn}</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: theme.orange + '15', borderColor: theme.orange + '40' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
              <Ionicons name={selectedFilter === 'Today, 18 Jun 2026' ? "time" : "close-circle"} size={16} color={selectedFilter === 'Today, 18 Jun 2026' ? theme.orange : theme.red} style={{ marginRight: 6 }} />
              <Text style={{ color: theme.textMain, fontSize: 12 }}>
                {selectedFilter === 'Today, 18 Jun 2026' ? 'Pending' : 'Absent'}
              </Text>
            </View>
            <Text style={{ color: selectedFilter === 'Today, 18 Jun 2026' ? theme.orange : theme.red, fontSize: 24, fontWeight: 'bold' }}>
              {selectedFilter === 'Today, 18 Jun 2026' ? currentData.pending : currentData.absent}
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: theme.textMain }]}
            placeholder="Search member by name or ID..."
            placeholderTextColor={theme.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Member List</Text>

        {/* Dynamic Attendance List */}
        {filteredMembers.map((member) => (
          <View key={member.id} style={[styles.memberCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={[styles.avatar, { backgroundColor: member.color + '20' }]}>
                <Text style={{ color: member.color, fontWeight: 'bold' }}>{member.avatar}</Text>
              </View>
              <View>
                <Text style={[styles.memberName, { color: theme.textMain }]}>{member.name}</Text>
                <Text style={[styles.memberId, { color: theme.textSub }]}>{member.id}</Text>
              </View>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              {member.status === 'Pending' ? (
                <TouchableOpacity 
                  style={[styles.markBtn, { backgroundColor: theme.purple }]}
                  onPress={() => markPresent(member.id)}
                >
                  <Text style={{ color: '#FFF', fontSize: 12, fontWeight: 'bold' }}>Mark Present</Text>
                </TouchableOpacity>
              ) : (
                <View style={{ alignItems: 'flex-end' }}>
                  <View style={[styles.statusBadge, { 
                    backgroundColor: member.status === 'Absent' ? theme.red + '20' : 
                                     member.status === 'Irregular' ? theme.orange + '20' : theme.green + '20' 
                  }]}>
                    <Text style={{ 
                      color: member.status === 'Absent' ? theme.red : 
                             member.status === 'Irregular' ? theme.orange : theme.green, 
                      fontSize: 10, fontWeight: 'bold' 
                    }}>{member.status}</Text>
                  </View>
                  <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 4 }}>{member.time}</Text>
                </View>
              )}
            </View>
          </View>
        ))}

      </ScrollView>

      {/* Floating QR Scanner Button (Only visible on 'Today') */}
      {selectedFilter === 'Today, 18 Jun 2026' && (
        <TouchableOpacity style={[styles.fab, { backgroundColor: theme.purple }]}>
          <MaterialCommunityIcons name="qrcode-scan" size={24} color="#FFF" />
        </TouchableOpacity>
      )}

      {/* DATE/FILTER SELECTION MODAL */}
      <Modal visible={isCalendarVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={() => setCalendarVisible(false)}>
            <View style={styles.modalBackground} />
          </TouchableWithoutFeedback>

          <View style={[styles.bottomSheet, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={styles.sheetHeader}>
              <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold' }}>Select Date / Range</Text>
              <TouchableOpacity onPress={() => setCalendarVisible(false)}>
                <Ionicons name="close-circle" size={26} color={theme.textSub} />
              </TouchableOpacity>
            </View>

            {['Today, 18 Jun 2026', 'Yesterday, 17 Jun', 'This Month (June)'].map((filterItem) => (
              <TouchableOpacity 
                key={filterItem} 
                style={[styles.filterOption, selectedFilter === filterItem && { backgroundColor: theme.purple + '20', borderColor: theme.purple }]}
                onPress={() => handleFilterSelect(filterItem)}
              >
                <Ionicons name={filterItem.includes('Month') ? "calendar" : "today"} size={20} color={selectedFilter === filterItem ? theme.purple : theme.textSub} style={{ marginRight: 15 }} />
                <Text style={{ color: selectedFilter === filterItem ? theme.textMain : theme.textSub, fontSize: 16, flex: 1, fontWeight: selectedFilter === filterItem ? 'bold' : 'normal' }}>
                  {filterItem}
                </Text>
                {selectedFilter === filterItem && <Ionicons name="checkmark-circle" size={22} color={theme.purple} />}
              </TouchableOpacity>
            ))}
            
            <TouchableOpacity style={styles.customDateBtn}>
              <Text style={{ color: theme.purple, fontSize: 14, fontWeight: 'bold' }}>+ Pick Custom Date</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 20, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },
  calendarBtn: { padding: 10, borderRadius: 12, borderWidth: 1 },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statCard: { width: '48%', padding: 16, borderRadius: 16, borderWidth: 1 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  searchInput: { flex: 1, fontSize: 14 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },

  memberCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  avatar: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  memberName: { fontSize: 16, fontWeight: 'bold', marginBottom: 2 },
  memberId: { fontSize: 12 },

  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  markBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },

  fab: { position: 'absolute', bottom: 90, right: 20, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },

  // Modal Styles
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  bottomSheet: { padding: 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, borderWidth: 1, borderBottomWidth: 0 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  filterOption: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: 'transparent', marginBottom: 12 },
  customDateBtn: { alignItems: 'center', marginTop: 10, paddingVertical: 10 }
});