import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserPlan() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', border: '#1F2937'
  };

  const PLAN_FEATURES = [
    'Unlimited Gym Access (24/7)',
    '12 Personal Training Sessions / month',
    'AI Generated Diet Plans',
    'Monthly Body Composition Analysis',
    'Free Towel & Locker Service',
    'Access to Group Classes (Yoga, HIIT)'
  ];

  const INVOICES = [
    { id: 'INV-001', date: '20 May, 2026', amount: '₹6,999', status: 'Paid', method: 'Credit Card' },
    { id: 'INV-002', date: '20 Apr, 2026', amount: '₹6,999', status: 'Paid', method: 'UPI' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Custom Header with Back Button */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>My Plan</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* 2. Current Plan Hero Card */}
        <View style={[styles.heroCard, { backgroundColor: theme.purple + '15', borderColor: theme.purple }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View>
              <View style={[styles.activeBadge, { backgroundColor: theme.green + '20' }]}>
                <View style={[styles.activeDot, { backgroundColor: theme.green }]} />
                <Text style={{ color: theme.green, fontSize: 10, fontWeight: 'bold', marginLeft: 6 }}>ACTIVE</Text>
              </View>
              <Text style={{ color: theme.textMain, fontSize: 26, fontWeight: '900', marginTop: 10 }}>Premium Plan</Text>
              <Text style={{ color: theme.textSub, fontSize: 14, marginTop: 4 }}>Quarterly Membership</Text>
            </View>
            <MaterialCommunityIcons name="crown" size={40} color={theme.orange} style={{ opacity: 0.8 }} />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.purple + '30', marginVertical: 20 }]} />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>STARTED ON</Text>
              <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: '600', marginTop: 4 }}>20 May, 2026</Text>
            </View>
            <View>
              <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>EXPIRES ON</Text>
              <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: '600', marginTop: 4 }}>20 Aug, 2026</Text>
            </View>
          </View>
          
          {/* Progress Bar for Days Left */}
          <View style={{ marginTop: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={{ color: theme.textSub, fontSize: 12 }}>Time Remaining</Text>
              <Text style={{ color: theme.textMain, fontSize: 12, fontWeight: 'bold' }}>62 Days Left</Text>
            </View>
            <View style={[styles.progressBarBg, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
              <View style={[styles.progressBarFill, { width: '35%', backgroundColor: theme.purple }]} />
            </View>
          </View>
        </View>

        {/* 3. Action Buttons (Upgrade & Renew) */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Ionicons name="arrow-up-circle-outline" size={20} color={theme.textMain} />
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginLeft: 8 }}>Upgrade</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.purple, borderWidth: 0 }]}>
            <Ionicons name="refresh" size={20} color="#FFF" />
            <Text style={{ color: '#FFF', fontSize: 14, fontWeight: 'bold', marginLeft: 8 }}>Renew Plan</Text>
          </TouchableOpacity>
        </View>

        {/* 4. Plan Features Checklist */}
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>What's Included</Text>
        <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          {PLAN_FEATURES.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.green} style={{ marginRight: 12 }} />
              <Text style={{ color: theme.textMain, fontSize: 14 }}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* 5. Invoices & Billing History */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, marginTop: 10 }}>
          <Text style={[styles.sectionTitle, { color: theme.textMain, marginBottom: 0 }]}>Billing History</Text>
          <TouchableOpacity>
            <Text style={{ color: theme.purple, fontSize: 13, fontWeight: 'bold' }}>Download All</Text>
          </TouchableOpacity>
        </View>

        {INVOICES.map((inv) => (
          <View key={inv.id} style={[styles.invoiceCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[styles.invoiceIcon, { backgroundColor: theme.purple + '15' }]}>
                <Ionicons name="document-text" size={20} color={theme.purple} />
              </View>
              <View style={{ marginLeft: 15 }}>
                <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: 'bold' }}>{inv.amount}</Text>
                <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 2 }}>{inv.date} • {inv.method}</Text>
              </View>
            </View>
            
            <TouchableOpacity style={{ padding: 5 }}>
              <Ionicons name="download-outline" size={22} color={theme.textSub} />
            </TouchableOpacity>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },

  heroCard: { padding: 25, borderRadius: 20, borderWidth: 1, marginBottom: 20 },
  activeBadge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  activeDot: { width: 6, height: 6, borderRadius: 3 },
  divider: { height: 1, width: '100%' },
  
  progressBarBg: { height: 6, borderRadius: 3, width: '100%', overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 3 },

  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  actionBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, borderRadius: 12, borderWidth: 1, marginHorizontal: 5 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, letterSpacing: 0.5 },
  card: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },

  invoiceCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  invoiceIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }
});