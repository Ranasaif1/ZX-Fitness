import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // Router import kiya hai
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// COMPONENTS IMPORT KIYE HAIN
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Dashboard() {
  const router = useRouter(); // Router initialize kiya hai

  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', blue: '#3B82F6',
    green: '#10B981', orange: '#F59E0B', pink: '#EC4899',
  };

  // StatCard ko TouchableOpacity mein badal diya aur onPress prop add kar diya
  const StatCard = ({ title, val, change, icon, color, family, onPress }: any) => (
    <TouchableOpacity 
      style={[styles.statCard, { backgroundColor: theme.cardBg }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.cardHeaderRow}>
        <View style={[styles.iconBox, { backgroundColor: `${color}15` }]}>
          {family === 'Ionicons' ? (
            <Ionicons name={icon as any} size={18} color={color} />
          ) : (
            <MaterialCommunityIcons name={icon as any} size={18} color={color} />
          )}
        </View>
        <Text style={[styles.cardTitle, { color: theme.textSub }]}>{title}</Text>
      </View>
      <Text style={[styles.cardValue, { color: theme.textMain }]}>{val}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Ionicons name="trending-up" size={14} color={theme.green} />
        <Text style={[styles.cardChange, { color: theme.green }]}> {change} vs last month</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. TOP HEADER IMPORT */}
      <Header />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        
        {/* Greeting & Date Row */}
        <View style={styles.greetingRow}>
          <View>
            <Text style={{ color: theme.textMain, fontSize: 24, fontWeight: 'bold' }}>Hello, Admin 👋</Text>
            <Text style={{ color: theme.textSub, fontSize: 14, marginTop: 2 }}>Overview.</Text>
          </View>
          <TouchableOpacity style={[styles.dateButton, { backgroundColor: theme.cardBg }]}>
            <Text style={{ color: theme.textMain, fontSize: 12, fontWeight: '600' }}>20 May, 2024</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Overview</Text>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard title="TOTAL MEMBERS" val="1,245" change="12.5%" icon="people" color={theme.purple} family="Ionicons" />
          <StatCard title="ACTIVE MEMBERS" val="987" change="8.3%" icon="person" color={theme.blue} family="Ionicons" />
          
          {/* YAHAN PAYMENTS WALA LINK ADD KIYA HAI */}
          <StatCard 
            title="TOTAL REVENUE" 
            val="₹2,48,350" 
            change="15.7%" 
            icon="cash" 
            color={theme.green} 
            family="MaterialCommunityIcons" 
            onPress={() => router.push('./payments')} 
          />
          
          <StatCard title="NEW ENROLLMENTS" val="128" change="18.4%" icon="account-multiple-plus" color={theme.orange} family="MaterialCommunityIcons" />
          <StatCard title="TOTAL TRAINERS" val="24" change="4.3%" icon="dumbbell" color={theme.pink} family="MaterialCommunityIcons" />
          <StatCard title="ATTENDANCE" val="312" change="78%" icon="calendar" color={theme.blue} family="Ionicons" />
        </View>

        {/* Revenue Chart Placeholder */}
        <View style={[styles.chartCard, { backgroundColor: theme.cardBg }]}>
          <Text style={{ color: theme.textMain, fontWeight: 'bold', fontSize: 14 }}>Revenue Overview</Text>
          <View style={{ height: 100, justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
            <Ionicons name="stats-chart" size={18} color={theme.purple} style={{ marginRight: 6 }} />
            <Text style={{ color: theme.purple, fontSize: 14, fontWeight: '600' }}>Chart Area</Text>
          </View>
        </View>

      </ScrollView>

      {/* 2. BOTTOM NAV IMPORT */}
      <BottomNav />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  greetingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 25 },
  dateButton: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', paddingHorizontal: 20, marginBottom: 15 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20 },
  statCard: { width: '48%', padding: 16, borderRadius: 16, marginBottom: 16 },
  cardHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconBox: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  cardTitle: { fontSize: 10, fontWeight: '600', flex: 1 },
  cardValue: { fontSize: 22, fontWeight: 'bold', marginBottom: 6 },
  cardChange: { fontSize: 11, fontWeight: '600' },
  chartCard: { padding: 20, borderRadius: 16, marginHorizontal: 20, marginTop: 5 }
});