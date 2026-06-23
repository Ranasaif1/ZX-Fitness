import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare custom components
import UserBottomNav from '../../src/components/UserBottomNav';
import UserHeader from '../../src/components/UserHeader';

export default function UserDashboard() {
  const router = useRouter();

  // Progress Box Tabs State
  const [progressTab, setProgressTab] = useState<'Vitals' | 'Nutrition'>('Vitals');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', blue: '#3B82F6', 
    yellow: '#FACC15', red: '#EF4444', border: '#1F2937', cyan: '#06B6D4'
  };

  const FEATURED_PRODUCTS = [
    { id: '1', name: 'Optimum Nutrition Whey', price: '₹7,500', tag: '20% OFF', icon: 'nutrition', color: theme.orange },
    { id: '2', name: 'C4 Pre-Workout', price: '₹3,200', tag: 'Bestseller', icon: 'flash', color: theme.purple },
    { id: '3', name: 'FitPro Gym Shaker', price: '₹400', tag: 'New', icon: 'flask', color: theme.blue },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      <UserHeader title="Dashboard" rightIcon="notification" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* 1. Welcome & Smartwatch Status */}
        <View style={styles.welcomeSection}>
          <View>
            <Text style={{ color: theme.textMain, fontSize: 24, fontWeight: 'bold' }}>Hello, Zohaib 👋</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
              <Ionicons name="watch" size={14} color={theme.green} style={{ marginRight: 4 }} />
              <Text style={{ color: theme.green, fontSize: 12, fontWeight: 'bold' }}>Apple Watch Synced</Text>
            </View>
          </View>
          <View style={[styles.premiumBadge, { backgroundColor: theme.orange + '20', borderColor: theme.orange }]}>
            <MaterialCommunityIcons name="crown" size={14} color={theme.orange} style={{ marginRight: 4 }}/>
            <Text style={{ color: theme.orange, fontSize: 11, fontWeight: 'bold' }}>Gold</Text>
          </View>
        </View>

        {/* 2. Quick Actions */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.purple }]} onPress={() => router.push('./user-attendance')} activeOpacity={0.8}>
            <Ionicons name="qr-code" size={24} color="#FFF" style={{ marginBottom: 5 }} />
            <Text style={{ color: '#FFF', fontSize: 14, fontWeight: 'bold' }}>Scan Pass</Text>
            <Text style={{ color: '#E5E7EB', fontSize: 10 }}>Gym Attendance</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: 1 }]} onPress={() => router.push('./user-progress')} activeOpacity={0.8}>
            <Ionicons name="scale-outline" size={24} color={theme.textMain} style={{ marginBottom: 5 }} />
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold' }}>Update Weight</Text>
            <Text style={{ color: theme.textSub, fontSize: 10 }}>Last: 72.5 kg</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Detailed Progress Box (Smart Vitals & Nutrition Tabs) */}
        <Text style={[styles.sectionTitle, { color: theme.textMain, textTransform: 'none', fontSize: 16 }]}>Today's Progress</Text>
        <View style={[styles.macrosCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          {/* Tabs Toggle */}
          <View style={[styles.tabContainer, { backgroundColor: theme.bg }]}>
            <TouchableOpacity 
              style={[styles.tabButton, progressTab === 'Vitals' && { backgroundColor: theme.cardBg, elevation: 2, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 3 }]} 
              onPress={() => setProgressTab('Vitals')}
            >
              <Text style={{ color: progressTab === 'Vitals' ? theme.textMain : theme.textSub, fontWeight: 'bold', fontSize: 12 }}>Smart Vitals</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tabButton, progressTab === 'Nutrition' && { backgroundColor: theme.cardBg, elevation: 2, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 3 }]} 
              onPress={() => setProgressTab('Nutrition')}
            >
              <Text style={{ color: progressTab === 'Nutrition' ? theme.textMain : theme.textSub, fontWeight: 'bold', fontSize: 12 }}>Nutrition</Text>
            </TouchableOpacity>
          </View>

          {/* ======================= VITALS TAB (Smartwatch Data) ======================= */}
          {progressTab === 'Vitals' && (
            <TouchableOpacity onPress={() => router.push('./user-progress')} activeOpacity={0.9}>
              {/* Steps */}
              <View style={styles.macroRow}>
                <View style={[styles.macroIconBox, { borderColor: theme.green }]}>
                  <Ionicons name="footsteps" size={18} color={theme.green} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Steps</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>8,432 / 10,000</Text>
                    </View>
                    <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>84%</Text>
                  </View>
                  <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <View style={[styles.progressBarFill, { width: '84%', backgroundColor: theme.green }]} />
                  </View>
                </View>
              </View>

              {/* Heart Rate */}
              <View style={styles.macroRow}>
                <View style={[styles.macroIconBox, { borderColor: theme.red }]}>
                  <Ionicons name="heart" size={18} color={theme.red} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Heart Rate</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>72 BPM</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>Resting: 65 BPM</Text>
                      <Text style={{ color: theme.green, fontSize: 10, fontWeight: 'bold', marginTop: 2 }}>Normal</Text>
                    </View>
                  </View>
                  <View style={[styles.divider, { backgroundColor: theme.bg, marginTop: 4 }]} />
                </View>
              </View>

              {/* Blood Pressure */}
              <View style={styles.macroRow}>
                <View style={[styles.macroIconBox, { borderColor: theme.cyan }]}>
                  <MaterialCommunityIcons name="blood-bag" size={18} color={theme.cyan} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Blood Pressure</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>120/80 mmHg</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>Latest Reading</Text>
                      <Text style={{ color: theme.green, fontSize: 10, fontWeight: 'bold', marginTop: 2 }}>Optimal</Text>
                    </View>
                  </View>
                  <View style={[styles.divider, { backgroundColor: theme.bg, marginTop: 4 }]} />
                </View>
              </View>

              {/* Sleep */}
              <View style={[styles.macroRow, { marginBottom: 0 }]}>
                <View style={[styles.macroIconBox, { borderColor: theme.purple }]}>
                  <Ionicons name="moon" size={18} color={theme.purple} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Sleep</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>6h 45m / 8h</Text>
                    </View>
                    <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>84%</Text>
                  </View>
                  <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <View style={[styles.progressBarFill, { width: '84%', backgroundColor: theme.purple }]} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}

          {/* ======================= NUTRITION TAB ======================= */}
          {progressTab === 'Nutrition' && (
            <TouchableOpacity onPress={() => router.push('./user-diet')} activeOpacity={0.9}>
              {/* Calories */}
              <View style={styles.macroRow}>
                <View style={[styles.macroIconBox, { borderColor: theme.orange }]}>
                  <Ionicons name="flame" size={18} color={theme.orange} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Calories</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>1,650 / 2,200 kcal</Text>
                    </View>
                    <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>75%</Text>
                  </View>
                  <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <View style={[styles.progressBarFill, { width: '75%', backgroundColor: theme.orange }]} />
                  </View>
                </View>
              </View>

              {/* Protein */}
              <View style={styles.macroRow}>
                <View style={[styles.macroIconBox, { borderColor: theme.blue }]}>
                  <MaterialCommunityIcons name="food-steak" size={18} color={theme.blue} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Protein</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>120 / 150 g</Text>
                    </View>
                    <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>80%</Text>
                  </View>
                  <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <View style={[styles.progressBarFill, { width: '80%', backgroundColor: theme.blue }]} />
                  </View>
                </View>
              </View>

              {/* Carbs */}
              <View style={styles.macroRow}>
                <View style={[styles.macroIconBox, { borderColor: theme.yellow }]}>
                  <MaterialCommunityIcons name="bread-slice" size={18} color={theme.yellow} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Carbs</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>140 / 220 g</Text>
                    </View>
                    <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>64%</Text>
                  </View>
                  <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <View style={[styles.progressBarFill, { width: '64%', backgroundColor: theme.yellow }]} />
                  </View>
                </View>
              </View>

              {/* Fats */}
              <View style={[styles.macroRow, { marginBottom: 0 }]}>
                <View style={[styles.macroIconBox, { borderColor: theme.green }]}>
                  <MaterialCommunityIcons name="peanut" size={18} color={theme.green} />
                </View>
                <View style={styles.macroDetails}>
                  <View style={styles.macroTextRow}>
                    <View>
                      <Text style={{ color: theme.textSub, fontSize: 12 }}>Fats</Text>
                      <Text style={{ color: theme.textMain, fontSize: 13, fontWeight: 'bold', marginTop: 2 }}>50 / 70 g</Text>
                    </View>
                    <Text style={{ color: theme.textSub, fontSize: 12, fontWeight: 'bold' }}>71%</Text>
                  </View>
                  <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <View style={[styles.progressBarFill, { width: '71%', backgroundColor: theme.green }]} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}

        </View>

        {/* 4. Up Next Today (Schedule) */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, marginTop: 10 }}>
          <Text style={[styles.sectionTitle, { color: theme.textSub, marginBottom: 0 }]}>UP NEXT TODAY</Text>
          <TouchableOpacity onPress={() => router.push('./user-schedules')}>
            <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>View Schedule</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.reminderCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={() => router.push('./user-schedules')} activeOpacity={0.8}>
          <View style={[styles.reminderIcon, { backgroundColor: theme.blue + '20' }]}>
            <MaterialCommunityIcons name="dumbbell" size={24} color={theme.blue} />
          </View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Chest & Triceps (Push Day)</Text>
            <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 4 }}>Scheduled at 06:30 PM</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.textSub} />
        </TouchableOpacity>

        {/* 5. Gym Store Ads */}
        <Text style={[styles.sectionTitle, { color: theme.textSub, marginTop: 10 }]}>RECOMMENDED FOR YOU</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, paddingHorizontal: 20 }}>
          {FEATURED_PRODUCTS.map((product) => (
            <TouchableOpacity key={product.id} style={[styles.adCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={() => router.push('./user-store')} activeOpacity={0.9}>
              <View style={[styles.adTag, { backgroundColor: product.color }]}>
                <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>{product.tag}</Text>
              </View>
              <View style={[styles.adImagePlaceholder, { backgroundColor: theme.bg }]}>
                <Ionicons name={product.icon as any} size={40} color={product.color} />
              </View>
              <View style={{ padding: 12 }}>
                <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', height: 40 }} numberOfLines={2}>{product.name}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
                  <Text style={{ color: theme.green, fontSize: 14, fontWeight: 'bold' }}>{product.price}</Text>
                  <Ionicons name="cart" size={18} color={theme.purple} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
          <View style={{ width: 20 }} />
        </ScrollView>

      </ScrollView>

      <UserBottomNav />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  welcomeSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 25 },
  premiumBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, borderWidth: 1 },

  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  actionBtn: { flex: 1, paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginHorizontal: 5, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5 },

  sectionTitle: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12, marginLeft: 5 },
  
  macrosCard: { padding: 20, paddingTop: 15, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  
  tabContainer: { flexDirection: 'row', borderRadius: 8, padding: 4, marginBottom: 20 },
  tabButton: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },

  macroRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  macroIconBox: { width: 36, height: 36, borderRadius: 18, borderWidth: 1.5, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' },
  macroDetails: { flex: 1, marginLeft: 15 },
  macroTextRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 },
  progressBarBg: { height: 4, borderRadius: 2, width: '100%', overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 2 },
  divider: { height: 1, width: '100%' },

  reminderCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  reminderIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },

  adCard: { width: 160, borderRadius: 16, borderWidth: 1, marginRight: 15, overflow: 'hidden', position: 'relative' },
  adTag: { position: 'absolute', top: 10, left: 10, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, zIndex: 10 },
  adImagePlaceholder: { height: 100, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1F2937' },
});