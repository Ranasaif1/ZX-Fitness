import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components import
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Announcements() {
  const router = useRouter();
  const [announcementText, setAnnouncementText] = useState('');

  // 💡 CONTROL SWITCH: Isko true rakhne par Admin control dikhega. 
  // Jab aap isay User Portal se kholein toh isko false pass kar dein (e.g. backend/auth state se link karke).
  const [isAdmin, setIsAdmin] = useState(true); 

  // Premium Dark Theme matching the system
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', red: '#EF4444',
    orange: '#F59E0B', blue: '#3B82F6', border: '#1F2937'
  };

  // Dummy Data for Notice/Announcements
  const [announcements, setAnnouncements] = useState([
    {
      id: 'A1',
      title: '🚨 IMPORTANT: Gym Closed Tomorrow',
      desc: 'Gym kal mukammal band rahega kyunki AC system ki maintenance aur general repairing ka kaam hona hai. Inconvenience ke liye mazrat.',
      date: 'Today, 12:30 PM',
      type: 'Urgent',
      isPinned: true
    },
    {
      id: 'A2',
      title: '🏋️‍♂️ New Boxing Trainer Joining',
      desc: 'Next Monday se hamare sath Certified Boxing Coach Sir MMA join kar rahe hain. Evening slots ke liye desk par register karein.',
      date: 'Yesterday',
      type: 'Update',
      isPinned: false
    },
    {
      id: 'A3',
      title: '🕒 Revised Sunday Timings',
      desc: 'Is Sunday se gym ki timings subah 06:00 AM se dopahar 02:00 PM tak hongi. Kindly apna schedule is hisab se manage karein.',
      date: '2 Days ago',
      type: 'Timing',
      isPinned: false
    }
  ]);

  // Function to post a new announcement dynamically
  const handlePostAnnouncement = () => {
    if (announcementText.trim() === '') return;

    const newNotice = {
      id: Math.random().toString(),
      title: '📢 Admin Broadcast',
      desc: announcementText,
      date: 'Just Now',
      type: 'General',
      isPinned: false
    };

    setAnnouncements([newNotice, ...announcements]);
    setAnnouncementText('');
  };

  // Function to delete an announcement (Admin Only)
  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(item => item.id !== id));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Top Header */}
      <Header />

      {/* 2. Sub Header */}
      <View style={styles.subHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Announcements</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>
              {isAdmin ? 'Broadcast updates to all members' : 'Latest gym notices & updates'}
            </Text>
          </View>
        </View>

        {/* Dev Mode Toggle: Testing ke liye button diya hai taake aap click karke dono screen ka behavior dekh sakein */}
        <TouchableOpacity 
          style={[styles.toggleRoleBtn, { backgroundColor: isAdmin ? theme.purple + '20' : theme.cardBg }]} 
          onPress={() => setIsAdmin(!isAdmin)}
        >
          <Text style={{ color: isAdmin ? theme.purple : theme.textSub, fontSize: 11, fontWeight: 'bold' }}>
            {isAdmin ? 'Admin View' : 'User View'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* 📢 CONDITIONAL RENDERING: Create Announcement Box (Only visible if isAdmin is true) */}
        {isAdmin && (
          <View style={[styles.createCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>Create New Announcement</Text>
            <TextInput
              style={[styles.input, { color: theme.textMain, borderColor: theme.border }]}
              placeholder="Type tomorrow gym off or holiday notices here..."
              placeholderTextColor={theme.textSub}
              multiline
              numberOfLines={3}
              value={announcementText}
              onChangeText={setAnnouncementText}
            />
            <TouchableOpacity style={[styles.postBtn, { backgroundColor: theme.purple }]} onPress={handlePostAnnouncement}>
              <Ionicons name="send" size={16} color="#FFF" style={{ marginRight: 6 }} />
              <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 13 }}>Broadcast Notice</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Section Title */}
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Active Broadcasts</Text>

        {/* Map Announcements */}
        {announcements.map((item) => (
          <View 
            key={item.id} 
            style={[
              styles.noticeCard, 
              { backgroundColor: theme.cardBg, borderColor: item.isPinned ? theme.red : theme.border },
              item.isPinned && { borderWidth: 1.5 }
            ]}
          >
            {/* Header Row of Notice */}
            <View style={styles.cardHeaderRow}>
              <View style={[
                styles.badge, 
                { backgroundColor: item.type === 'Urgent' ? theme.red + '15' : theme.blue + '15' }
              ]}>
                <Text style={{ 
                  color: item.type === 'Urgent' ? theme.red : theme.blue, 
                  fontSize: 10, fontWeight: 'bold' 
                }}>
                  {item.type.toUpperCase()}
                </Text>
              </View>
              
              {item.isPinned && (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="pin" size={14} color={theme.red} style={{ marginRight: 4 }} />
                  <Text style={{ color: theme.red, fontSize: 11, fontWeight: '600' }}>PINNED ALERT</Text>
                </View>
              )}
            </View>

            {/* Content */}
            <Text style={[styles.noticeTitle, { color: theme.textMain }]}>{item.title}</Text>
            <Text style={[styles.noticeDesc, { color: theme.textSub }]}>{item.desc}</Text>

            {/* Footer Row */}
            <View style={[styles.cardFooter, { borderTopColor: theme.border }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="time-outline" size={14} color={theme.textSub} style={{ marginRight: 4 }} />
                <Text style={{ color: theme.textSub, fontSize: 12 }}>{item.date}</Text>
              </View>
              
              {/* 🗑️ CONDITIONAL RENDERING: Trash/Delete Button (Only visible if isAdmin is true) */}
              {isAdmin && (
                <TouchableOpacity onPress={() => handleDeleteAnnouncement(item.id)}>
                  <Ionicons name="trash-outline" size={16} color={theme.red} />
                </TouchableOpacity>
              )}
            </View>

          </View>
        ))}

      </ScrollView>

      {/* 3. Universal Bottom Nav */}
      <BottomNav />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 15, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },
  toggleRoleBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: 'transparent' },

  createCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14, height: 80, textAlignVertical: 'top', marginBottom: 12 },
  postBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 10 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },

  noticeCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 15 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  
  noticeTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  noticeDesc: { fontSize: 13, lineHeight: 18, marginBottom: 15 },
  
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, paddingTop: 10 }
});