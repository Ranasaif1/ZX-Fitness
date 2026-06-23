import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MemberDetails() {
  const router = useRouter();

  // Premium Dark Theme matching the image
  const theme = {
    bg: '#0A0F1C',       
    cardBg: '#151D29',   
    textMain: '#FFFFFF',
    textSub: '#8A9AAB',  
    purple: '#4C1D95',   // Deep purple for profile card
    green: '#10B981',
    orange: '#F59E0B',
    border: '#1F2937'
  };

  const PAYMENTS_DATA = [
    { id: '1', date: '20 Apr, 2024', method: 'UPI', amount: '₹6,999', status: 'Paid' },
    { id: '2', date: '20 Mar, 2024', method: 'Card', amount: '₹6,999', status: 'Paid' },
    { id: '3', date: '20 Feb, 2024', method: 'UPI', amount: '₹6,999', status: 'Paid' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textMain }]}>Member Details</Text>
        <TouchableOpacity>
          <Ionicons name="pencil-outline" size={24} color={theme.textMain} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        
        {/* 1. Purple Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: theme.purple }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.avatarPlaceholder}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: theme.bg }}>AV</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                <Text style={[styles.profileName, { color: theme.textMain }]}>Aman Verma</Text>
                <View style={[styles.statusBadge, { backgroundColor: theme.green + '20' }]}>
                  <Text style={{ color: theme.green, fontSize: 10, fontWeight: 'bold' }}>Active</Text>
                </View>
              </View>
              
              <View style={styles.infoRow}>
                <Ionicons name="id-card-outline" size={14} color={theme.textSub} style={{ marginRight: 6 }} />
                <Text style={[styles.infoText, { color: theme.textMain }]}>M001</Text>
                <Ionicons name="call-outline" size={14} color={theme.textSub} style={{ marginLeft: 15, marginRight: 6 }} />
                <Text style={[styles.infoText, { color: theme.textMain }]}>9876543210</Text>
              </View>

              <View style={[styles.infoRow, { marginTop: 6 }]}>
                <Ionicons name="mail-outline" size={14} color={theme.textSub} style={{ marginRight: 6 }} />
                <Text style={[styles.infoText, { color: theme.textMain }]}>amanverma@email.com</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 2. Stats Grid (2x2) */}
        <View style={styles.statsGrid}>
          {/* Plan Card */}
          <View style={[styles.statCard, { backgroundColor: theme.cardBg }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <MaterialCommunityIcons name="crown" size={18} color={theme.orange} style={{ marginRight: 8 }} />
              <Text style={[styles.statTitle, { color: theme.textSub }]}>Plan</Text>
            </View>
            <Text style={[styles.statValue, { color: theme.textMain }]}>Premium Plan</Text>
          </View>

          {/* Join Date Card */}
          <View style={[styles.statCard, { backgroundColor: theme.cardBg }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Ionicons name="calendar-outline" size={16} color={theme.purple} style={{ marginRight: 8 }} />
              <Text style={[styles.statTitle, { color: theme.textSub }]}>Join Date</Text>
            </View>
            <Text style={[styles.statValue, { color: theme.textMain }]}>20 Apr, 2024</Text>
          </View>

          {/* Expiry Date Card */}
          <View style={[styles.statCard, { backgroundColor: theme.cardBg }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Ionicons name="time-outline" size={16} color={theme.purple} style={{ marginRight: 8 }} />
              <Text style={[styles.statTitle, { color: theme.textSub }]}>Expiry Date</Text>
            </View>
            <Text style={[styles.statValue, { color: theme.textMain }]}>20 Jun, 2024</Text>
            <Text style={{ color: theme.green, fontSize: 11, fontWeight: 'bold', marginTop: 4 }}>30 days left</Text>
          </View>

          {/* Total Visits Card */}
          <View style={[styles.statCard, { backgroundColor: theme.cardBg }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <MaterialCommunityIcons name="shoe-sneaker" size={18} color={theme.purple} style={{ marginRight: 8 }} />
              <Text style={[styles.statTitle, { color: theme.textSub }]}>Total Visits</Text>
            </View>
            <Text style={[styles.statValue, { color: theme.textMain }]}>28</Text>
          </View>
        </View>

        {/* 3. Payment History Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Payment History</Text>
          <TouchableOpacity>
            <Text style={{ color: '#8B5CF6', fontSize: 13, fontWeight: 'bold' }}>View All</Text>
          </TouchableOpacity>
        </View>

        {PAYMENTS_DATA.map((payment, index) => (
          <View key={payment.id} style={styles.paymentRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.paymentDate, { color: theme.textMain }]}>{payment.date}</Text>
              <Text style={[styles.paymentMethod, { color: theme.textSub }]}>{payment.method}</Text>
            </View>
            
            <View style={styles.paymentMethodCol}>
              <Text style={[styles.paymentMethodLabel, { color: theme.textSub }]}>{payment.method}</Text>
            </View>

            <View style={[styles.paidBadge, { backgroundColor: theme.green + '15' }]}>
              <Text style={{ color: theme.green, fontSize: 11, fontWeight: 'bold' }}>{payment.status}</Text>
            </View>

            <Text style={[styles.paymentAmount, { color: theme.textMain }]}>{payment.amount}</Text>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15, marginBottom: 10 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },

  profileCard: { borderRadius: 20, padding: 20, marginBottom: 20 },
  avatarPlaceholder: { width: 66, height: 66, borderRadius: 33, backgroundColor: '#D1D5DB', justifyContent: 'center', alignItems: 'center' },
  profileName: { fontSize: 20, fontWeight: 'bold', marginRight: 10 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoText: { fontSize: 12 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 },
  statCard: { width: '48%', padding: 16, borderRadius: 16, marginBottom: 15 },
  statTitle: { fontSize: 12 },
  statValue: { fontSize: 15, fontWeight: 'bold' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold' },

  paymentRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  paymentDate: { fontSize: 14, fontWeight: 'bold', marginBottom: 2 },
  paymentMethod: { fontSize: 12 },
  
  paymentMethodCol: { width: 50, alignItems: 'center' },
  paymentMethodLabel: { fontSize: 12, fontWeight: '600' },
  
  paidBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginHorizontal: 15 },
  paymentAmount: { fontSize: 16, fontWeight: 'bold', width: 70, textAlign: 'right' }
});