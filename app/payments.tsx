import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Payments() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    red: '#EF4444', orange: '#F59E0B', border: '#1F2937', blue: '#3B82F6'
  };

  // Custom Chart Data (Percentages set the bar height)
  const CHART_DATA = [
    { month: 'Jan', value: '1.2L', height: '40%' },
    { month: 'Feb', value: '1.5L', height: '50%' },
    { month: 'Mar', value: '1.8L', height: '60%' },
    { month: 'Apr', value: '1.4L', height: '45%' },
    { month: 'May', value: '2.4L', height: '80%', isCurrent: true }, // Highlighted Current Month
    { month: 'Jun', value: '2.1L', height: '70%' },
  ];

  const TRANSACTIONS = [
    { id: 'T1', name: 'Aman Verma', date: '20 May, 2024', method: 'UPI', amount: '₹6,999', status: 'Completed' },
    { id: 'T2', name: 'Neha Kapoor', date: '19 May, 2024', method: 'Card', amount: '₹12,500', status: 'Completed' },
    { id: 'T3', name: 'Rahul Mehta', date: '18 May, 2024', method: 'Cash', amount: '₹2,999', status: 'Pending' },
    { id: 'T4', name: 'Priya Sharma', date: '15 May, 2024', method: 'UPI', amount: '₹4,999', status: 'Completed' },
    { id: 'T5', name: 'Vikram Singh', date: '12 May, 2024', method: 'Bank Transfer', amount: '₹15,000', status: 'Completed' },
  ];

  const filteredTransactions = TRANSACTIONS.filter(t => 
    activeTab === 'All' ? true : t.status === activeTab
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <Text style={[styles.pageTitle, { color: theme.textMain }]}>Revenue & Payments</Text>
        </View>
        <TouchableOpacity style={styles.reportBtn}>
          <Ionicons name="download-outline" size={18} color={theme.purple} style={{ marginRight: 6 }} />
          <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>Report</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Total Revenue Card (Linked to Dashboard Value) */}
        <View style={[styles.revenueCard, { backgroundColor: theme.purple }]}>
          <Text style={{ color: '#E5E7EB', fontSize: 14, fontWeight: '500', marginBottom: 5 }}>Total Revenue (YTD)</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 'bold', letterSpacing: 1 }}>₹2,48,350</Text>
          
          <View style={styles.revenueBottomRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="trending-up" size={16} color="#FFFFFF" style={{ marginRight: 4 }} />
              <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>+15.7% vs last month</Text>
            </View>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' }}>Current: May</Text>
            </View>
          </View>
        </View>

        {/* Custom Bar Chart Section */}
        <View style={[styles.chartContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
            <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Revenue Analytics</Text>
            <Text style={{ color: theme.textSub, fontSize: 12 }}>Last 6 Months</Text>
          </View>

          {/* Graph Area */}
          <View style={styles.graphArea}>
            {CHART_DATA.map((item, index) => (
              <View key={index} style={styles.barColumn}>
                <Text style={{ color: item.isCurrent ? theme.purple : theme.textSub, fontSize: 10, marginBottom: 5, fontWeight: item.isCurrent ? 'bold' : 'normal' }}>
                  {item.value}
                </Text>
                {/* The Actual Bar */}
                <View style={styles.barTrack}>
                  <View style={[
                    styles.barFill, 
                    { height: item.height as any, backgroundColor: item.isCurrent ? theme.purple : theme.blue + '50' }
                  ]} />
                </View>
                <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 8 }}>{item.month}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats Row */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 25 }}>
          <View style={[styles.smallStatCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 4 }}>Pending Dues</Text>
            <Text style={{ color: theme.orange, fontSize: 18, fontWeight: 'bold' }}>₹15,400</Text>
          </View>
          <View style={[styles.smallStatCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 4 }}>Expenses</Text>
            <Text style={{ color: theme.red, fontSize: 18, fontWeight: 'bold' }}>₹42,100</Text>
          </View>
        </View>

        {/* Transactions List */}
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>Recent Transactions</Text>
          
          {/* Tabs for Filtering */}
          <View style={styles.tabsContainer}>
            {['All', 'Completed', 'Pending'].map((tab) => (
              <TouchableOpacity 
                key={tab} 
                onPress={() => setActiveTab(tab)}
                style={[
                  styles.filterTab, 
                  activeTab === tab ? { backgroundColor: theme.purple } : { backgroundColor: theme.cardBg, borderWidth: 1, borderColor: theme.border }
                ]}
              >
                <Text style={{ color: activeTab === tab ? '#FFF' : theme.textSub, fontSize: 12, fontWeight: '600' }}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* List Items */}
          {filteredTransactions.map((tx) => (
            <View key={tx.id} style={[styles.txCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <View style={[styles.txIconBox, { backgroundColor: tx.status === 'Completed' ? theme.green + '15' : theme.orange + '15' }]}>
                <Ionicons 
                  name={tx.status === 'Completed' ? "checkmark-circle" : "time"} 
                  size={24} 
                  color={tx.status === 'Completed' ? theme.green : theme.orange} 
                />
              </View>
              
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.textMain, fontSize: 15, fontWeight: 'bold', marginBottom: 2 }}>{tx.name}</Text>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>{tx.date} • {tx.method}</Text>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>{tx.amount}</Text>
                <Text style={{ color: tx.status === 'Completed' ? theme.green : theme.orange, fontSize: 11, fontWeight: 'bold', marginTop: 2 }}>
                  {tx.status}
                </Text>
              </View>
            </View>
          ))}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 20 },
  pageTitle: { fontSize: 20, fontWeight: 'bold' },
  
  reportBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#8B5CF620', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },

  revenueCard: { marginHorizontal: 20, padding: 25, borderRadius: 20, marginBottom: 20, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  revenueBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },

  chartContainer: { marginHorizontal: 20, padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 20 },
  graphArea: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 160, paddingTop: 20 },
  barColumn: { alignItems: 'center', flex: 1 },
  barTrack: { width: 12, height: 100, backgroundColor: '#1F2937', borderRadius: 10, justifyContent: 'flex-end' },
  barFill: { width: 12, borderRadius: 10 },

  smallStatCard: { width: '47%', padding: 16, borderRadius: 16, borderWidth: 1 },

  tabsContainer: { flexDirection: 'row', marginBottom: 15 },
  filterTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10 },

  txCard: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  txIconBox: { width: 46, height: 46, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 }
});