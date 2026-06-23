import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Expenses() {
  const router = useRouter();

  const [expenseDesc, setExpenseDesc] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [activeCategory, setActiveCategory] = useState('Utilities');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', red: '#EF4444',
    green: '#10B981', orange: '#F59E0B', border: '#1F2937'
  };

  const CATEGORIES = [
    { name: 'Utilities', icon: 'flash' },
    { name: 'Salaries', icon: 'people' },
    { name: 'Repairs', icon: 'build' },
    { name: 'Misc', icon: 'cube' }
  ];

  // Dummy Expense Data
  const [expenses, setExpenses] = useState([
    { id: '1', desc: 'Electricity Bill (May)', amount: 25000, category: 'Utilities', date: 'Today, 10:00 AM', icon: 'flash' },
    { id: '2', desc: 'Treadmill Belt Repair', amount: 4500, category: 'Repairs', date: 'Yesterday', icon: 'build' },
    { id: '3', desc: 'Trainer Ali Advance', amount: 10000, category: 'Salaries', date: '15 Jun 2026', icon: 'people' },
    { id: '4', desc: 'Cleaning Supplies', amount: 1200, category: 'Misc', date: '12 Jun 2026', icon: 'cube' },
  ]);

  // Handle Add Expense
  const handleAddExpense = () => {
    if (!expenseDesc || !expenseAmount) return;

    const newExpense = {
      id: Math.random().toString(),
      desc: expenseDesc,
      amount: parseFloat(expenseAmount),
      category: activeCategory,
      date: 'Just Now',
      icon: CATEGORIES.find(c => c.name === activeCategory)?.icon || 'cube'
    };

    setExpenses([newExpense, ...expenses]);
    setExpenseDesc('');
    setExpenseAmount('');
  };

  // Calculate Total
  const totalExpense = expenses.reduce((total, item) => total + item.amount, 0);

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
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Expense Tracker</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>Manage gym bills & payouts</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* Total Expense Card */}
        <View style={[styles.totalCard, { backgroundColor: theme.red + '15', borderColor: theme.red + '40' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <Ionicons name="trending-down" size={18} color={theme.red} style={{ marginRight: 8 }} />
            <Text style={{ color: theme.red, fontSize: 14, fontWeight: 'bold' }}>Total Expenses (This Month)</Text>
          </View>
          <Text style={{ color: theme.textMain, fontSize: 32, fontWeight: 'bold' }}>
            ₹{totalExpense.toLocaleString()}
          </Text>
        </View>

        {/* Add New Expense Form */}
        <View style={[styles.addCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold', marginBottom: 15 }}>Log New Expense</Text>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
            <TextInput
              style={[styles.input, { color: theme.textMain, borderColor: theme.border, flex: 2, marginRight: 10 }]}
              placeholder="Description (e.g. AC Repair)"
              placeholderTextColor={theme.textSub}
              value={expenseDesc}
              onChangeText={setExpenseDesc}
            />
            <TextInput
              style={[styles.input, { color: theme.textMain, borderColor: theme.border, flex: 1 }]}
              placeholder="Amount"
              placeholderTextColor={theme.textSub}
              keyboardType="numeric"
              value={expenseAmount}
              onChangeText={setExpenseAmount}
            />
          </View>

          <Text style={{ color: theme.textSub, fontSize: 12, marginBottom: 8 }}>SELECT CATEGORY</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 }}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity 
                key={cat.name}
                style={[
                  styles.catChip, 
                  { 
                    borderColor: activeCategory === cat.name ? theme.red : theme.border,
                    backgroundColor: activeCategory === cat.name ? theme.red + '20' : 'transparent'
                  }
                ]}
                onPress={() => setActiveCategory(cat.name)}
              >
                <Ionicons name={cat.icon as any} size={14} color={activeCategory === cat.name ? theme.red : theme.textSub} style={{ marginRight: 6 }} />
                <Text style={{ 
                  color: activeCategory === cat.name ? theme.red : theme.textSub, 
                  fontSize: 12, fontWeight: activeCategory === cat.name ? 'bold' : 'normal' 
                }}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={[styles.addBtn, { backgroundColor: theme.red }]} onPress={handleAddExpense}>
            <Ionicons name="add-circle-outline" size={18} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 14 }}>Add Expense</Text>
          </TouchableOpacity>
        </View>

        {/* Section Title */}
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Recent Expenses</Text>

        {/* Expense List */}
        {expenses.map((item) => (
          <View key={item.id} style={[styles.expenseItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={[styles.iconBox, { backgroundColor: theme.red + '15' }]}>
                <Ionicons name={item.icon as any} size={20} color={theme.red} />
              </View>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.expenseDesc, { color: theme.textMain }]} numberOfLines={1}>{item.desc}</Text>
                <Text style={[styles.expenseDate, { color: theme.textSub }]}>{item.date} • {item.category}</Text>
              </View>
            </View>
            <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>-₹{item.amount.toLocaleString()}</Text>
          </View>
        ))}

      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 15, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },

  totalCard: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 20 },
  
  addCard: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14 },
  
  catChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 10, marginBottom: 10 },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },

  expenseItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  iconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  expenseDesc: { fontSize: 15, fontWeight: 'bold', marginBottom: 4 },
  expenseDate: { fontSize: 12 },
});