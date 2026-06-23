import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserAnnouncements() {
  const router = useRouter();

  // Premium Dark Theme matching your app
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', red: '#EF4444', 
    blue: '#3B82F6', border: '#1F2937'
  };

  // Dummy Announcements Data
  const ANNOUNCEMENTS = [
    { 
      id: '1', 
      title: 'Gym Closed for Maintenance', 
      date: 'Today, 10:00 AM', 
      description: 'Dear members, the gym will remain closed tomorrow (19 Jun) from 12 PM to 4 PM for AC maintenance. Plan your workouts accordingly.', 
      type: 'alert', 
      icon: 'alert-circle-outline', 
      color: theme.red 
    },
    { 
      id: '2', 
      title: 'New Yoga Classes Added!', 
      date: 'Yesterday, 06:30 PM', 
      description: 'We are thrilled to announce new Yoga and Pilates batches starting next Monday. Check the Schedule tab to book your slots!', 
      type: 'news', 
      icon: 'megaphone-outline', 
      color: theme.purple 
    },
    { 
      id: '3', 
      title: 'Supplement Restock', 
      date: '16 Jun, 2026', 
      description: 'Good news! Optimum Nutrition Whey and C4 Pre-workouts are back in stock. Order via the app and pick up at the reception.', 
      type: 'store', 
      icon: 'cart-outline', 
      color: theme.green 
    },
    { 
      id: '4', 
      title: 'Friendly Reminder: Bring Towels', 
      date: '14 Jun, 2026', 
      description: 'For hygiene purposes, all members are requested to bring their own sweat towels during peak hours. Thank you for cooperating!', 
      type: 'info', 
      icon: 'information-circle-outline', 
      color: theme.blue 
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header with Back Button */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Notices</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Recent Updates</Text>

        {/* 2. Announcements List */}
        {ANNOUNCEMENTS.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            {/* Top Row: Icon, Title & Date */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 }}>
              <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                <Ionicons name={item.icon as any} size={22} color={item.color} />
              </View>
              
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>{item.title}</Text>
                <Text style={{ color: theme.textSub, fontSize: 11 }}>{item.date}</Text>
              </View>
            </View>

            {/* Divider */}
            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            {/* Bottom Row: Description */}
            <Text style={{ color: theme.textSub, fontSize: 13, lineHeight: 20, marginTop: 10 }}>
              {item.description}
            </Text>

          </View>
        ))}

        {/* Empty State Fallback (If no announcements) */}
        {ANNOUNCEMENTS.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Ionicons name="notifications-off-outline" size={60} color={theme.border} style={{ marginBottom: 15 }} />
            <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold' }}>No new notices</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 5 }}>You're all caught up!</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },
  
  sectionTitle: { fontSize: 13, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 15, marginTop: 5 },

  card: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 15,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    width: '100%',
  }
});