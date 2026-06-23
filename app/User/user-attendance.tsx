import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare custom components

export default function UserAttendance() {
  const router = useRouter();

  // Premium Dark Theme matching your app
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', blue: '#3B82F6', 
    red: '#EF4444', border: '#1F2937'
  };

  // Dummy Attendance Logs
  const ATTENDANCE_LOGS = [
    { id: '1', date: 'Today, 18 Jun', time: '07:15 AM', status: 'Present', icon: 'checkmark-circle', color: theme.green },
    { id: '2', date: 'Yesterday, 17 Jun', time: '07:20 AM', status: 'Present', icon: 'checkmark-circle', color: theme.green },
    { id: '3', date: 'Mon, 16 Jun', time: '07:10 AM', status: 'Present', icon: 'checkmark-circle', color: theme.green },
    { id: '4', date: 'Sun, 15 Jun', time: 'Rest Day', status: 'Rest', icon: 'bed-outline', color: theme.blue },
    { id: '5', date: 'Sat, 14 Jun', time: '-', status: 'Absent', icon: 'close-circle', color: theme.red },
  ];

  // Week Days for Top Strip
  const WEEK_DAYS = [
    { day: 'M', date: '12', status: 'present' },
    { day: 'T', date: '13', status: 'present' },
    { day: 'W', date: '14', status: 'absent' },
    { day: 'T', date: '15', status: 'rest' },
    { day: 'F', date: '16', status: 'present' },
    { day: 'S', date: '17', status: 'present' },
    { day: 'S', date: '18', status: 'today' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header Component (Isme back button lagane ke liye title change kar sakte hain, ya standard header use karein) */}
      <View style={[styles.customHeader, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Attendance</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* 2. Overview Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={[styles.statBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <MaterialCommunityIcons name="fire" size={28} color={theme.orange} style={{ marginBottom: 5 }} />
            <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold' }}>4 Days</Text>
            <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 2 }}>Current Streak</Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Ionicons name="calendar-outline" size={26} color={theme.purple} style={{ marginBottom: 7 }} />
            <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold' }}>14 / 30</Text>
            <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 2 }}>This Month</Text>
          </View>
        </View>

        {/* 3. Big QR Code Scan Button */}
        <TouchableOpacity style={[styles.qrBanner, { backgroundColor: theme.purple }]} activeOpacity={0.8}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.qrIconBox}>
              <Ionicons name="qr-code" size={28} color={theme.purple} />
            </View>
            <View style={{ marginLeft: 15 }}>
              <Text style={{ color: '#FFF', fontSize: 18, fontWeight: 'bold' }}>Digital ID Pass</Text>
              <Text style={{ color: '#E5E7EB', fontSize: 13, marginTop: 2 }}>Tap to show QR at reception</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#FFF" />
        </TouchableOpacity>

        {/* 4. Weekly View Strip */}
        <Text style={[styles.sectionTitle, { color: theme.textMain, marginTop: 15 }]}>This Week</Text>
        <View style={[styles.weekContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          {WEEK_DAYS.map((item, index) => {
            
            // Determine Color based on status
            let dotColor = theme.border;
            if (item.status === 'present') dotColor = theme.green;
            if (item.status === 'absent') dotColor = theme.red;
            if (item.status === 'rest') dotColor = theme.blue;
            if (item.status === 'today') dotColor = theme.orange;

            return (
              <View key={index} style={styles.dayItem}>
                <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 8 }}>{item.day}</Text>
                <View style={[styles.dateCircle, item.status === 'today' && { backgroundColor: theme.orange }]}>
                  <Text style={{ color: item.status === 'today' ? '#FFF' : theme.textMain, fontSize: 14, fontWeight: 'bold' }}>
                    {item.date}
                  </Text>
                </View>
                <View style={[styles.statusDot, { backgroundColor: dotColor }]} />
              </View>
            );
          })}
        </View>

        {/* 5. Recent Logs List */}
        <Text style={[styles.sectionTitle, { color: theme.textMain, marginTop: 10 }]}>Recent Logs</Text>
        <View style={[styles.logsCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          {ATTENDANCE_LOGS.map((log, index) => (
            <View key={log.id}>
              <View style={styles.logRow}>
                
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={[styles.logIconBox, { backgroundColor: log.color + '15' }]}>
                    <Ionicons name={log.icon as any} size={20} color={log.color} />
                  </View>
                  <View style={{ marginLeft: 12 }}>
                    <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: '600' }}>{log.date}</Text>
                    <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 2 }}>{log.status}</Text>
                  </View>
                </View>

                <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold' }}>{log.time}</Text>

              </View>

              {/* Divider except for last item */}
              {index !== ATTENDANCE_LOGS.length - 1 && (
                <View style={[styles.divider, { backgroundColor: theme.border }]} />
              )}
            </View>
          ))}

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 20,
  },

  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statBox: { width: '48%', padding: 20, borderRadius: 16, borderWidth: 1, alignItems: 'center' },

  qrBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 25,
    elevation: 5,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  qrIconBox: { width: 44, height: 44, backgroundColor: '#FFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, letterSpacing: 0.5 },

  weekContainer: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  dayItem: { alignItems: 'center' },
  dateCircle: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },

  logsCard: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 15 },
  logRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15 },
  logIconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  divider: { height: 1, width: '100%' }
});