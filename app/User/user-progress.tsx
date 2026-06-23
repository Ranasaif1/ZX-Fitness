import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserProgress() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Stats');

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', blue: '#3B82F6', border: '#1F2937'
  };

  const MEASUREMENTS = [
    { id: '1', part: 'Chest', current: '102 cm', change: '+2 cm', icon: 'human', color: theme.blue },
    { id: '2', part: 'Left Arm', current: '36 cm', change: '+1.5 cm', icon: 'arm-flex', color: theme.purple },
    { id: '3', part: 'Right Arm', current: '36.5 cm', change: '+1.5 cm', icon: 'arm-flex', color: theme.purple },
    { id: '4', part: 'Waist', current: '84 cm', change: '-3 cm', icon: 'human-male-height-variant', color: theme.green },
    { id: '5', part: 'Thighs', current: '58 cm', change: '+2 cm', icon: 'run', color: theme.orange },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header with Back Button */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Progress Tracking</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* 2. Tabs Selector */}
        <View style={[styles.tabsContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          {['Stats', 'Measurements', 'Photos'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity 
                key={tab} 
                onPress={() => setActiveTab(tab)}
                style={[styles.tabBtn, isActive && { backgroundColor: theme.purple }]}
              >
                <Text style={{ color: isActive ? '#FFF' : theme.textSub, fontWeight: isActive ? 'bold' : '600', fontSize: 13 }}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ==================== TAB 1: STATS ==================== */}
        {activeTab === 'Stats' && (
          <View>
            <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Weight Goal</Text>
            <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 }}>
                <View>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Current Weight</Text>
                  <Text style={{ color: theme.textMain, fontSize: 28, fontWeight: 'bold' }}>72.5 <Text style={{ fontSize: 14, color: theme.textSub, fontWeight: 'normal' }}>kg</Text></Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>Target Weight</Text>
                  <Text style={{ color: theme.green, fontSize: 20, fontWeight: 'bold' }}>68.0 <Text style={{ fontSize: 12, fontWeight: 'normal' }}>kg</Text></Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                <View style={[styles.progressBarFill, { width: '60%', backgroundColor: theme.green }]} />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                <Text style={{ color: theme.textSub, fontSize: 11 }}>Start: 78.0 kg</Text>
                <Text style={{ color: theme.textSub, fontSize: 11 }}>4.5 kg left to goal!</Text>
              </View>

            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={[styles.smallCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>Body Fat</Text>
                <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold', marginVertical: 4 }}>16.8%</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="arrow-down" size={12} color={theme.green} />
                  <Text style={{ color: theme.green, fontSize: 11, fontWeight: 'bold' }}>1.2%</Text>
                </View>
              </View>

              <View style={[styles.smallCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>BMI</Text>
                <Text style={{ color: theme.textMain, fontSize: 22, fontWeight: 'bold', marginVertical: 4 }}>23.6</Text>
                <Text style={{ color: theme.blue, fontSize: 11, fontWeight: 'bold' }}>Normal</Text>
              </View>
            </View>

            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.purple + '20', borderColor: theme.purple }]}>
              <Ionicons name="add" size={20} color={theme.purple} style={{ marginRight: 8 }} />
              <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 15 }}>Log Weight</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ==================== TAB 2: MEASUREMENTS ==================== */}
        {activeTab === 'Measurements' && (
          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
              <Text style={[styles.sectionTitle, { color: theme.textSub, marginBottom: 0 }]}>Body Measurements</Text>
              <Text style={{ color: theme.textSub, fontSize: 12 }}>Last updated: 10 Jun</Text>
            </View>

            {MEASUREMENTS.map((item) => (
              <View key={item.id} style={[styles.measurementCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                    <MaterialCommunityIcons name={item.icon as any} size={22} color={item.color} />
                  </View>
                  <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold', marginLeft: 15 }}>{item.part}</Text>
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold' }}>{item.current}</Text>
                  <Text style={{ color: item.change.includes('-') ? theme.green : theme.orange, fontSize: 12, fontWeight: 'bold', marginTop: 2 }}>
                    {item.change.includes('-') ? '▼' : '▲'} {item.change}
                  </Text>
                </View>
              </View>
            ))}

            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.purple + '20', borderColor: theme.purple }]}>
              <Ionicons name="add" size={20} color={theme.purple} style={{ marginRight: 8 }} />
              <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 15 }}>Update Measurements</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ==================== TAB 3: PHOTOS ==================== */}
        {activeTab === 'Photos' && (
          <View>
            <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Progress Gallery</Text>
            
            <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border, padding: 15 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
                <Text style={{ color: theme.textMain, fontWeight: 'bold' }}>June 2026</Text>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>Current</Text>
              </View>
              
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={[styles.photoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Ionicons name="image-outline" size={30} color={theme.textSub} />
                  <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 5 }}>Front</Text>
                </View>
                <View style={[styles.photoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Ionicons name="image-outline" size={30} color={theme.textSub} />
                  <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 5 }}>Side</Text>
                </View>
                <View style={[styles.photoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Ionicons name="image-outline" size={30} color={theme.textSub} />
                  <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 5 }}>Back</Text>
                </View>
              </View>
            </View>

            <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border, padding: 15, opacity: 0.7 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
                <Text style={{ color: theme.textMain, fontWeight: 'bold' }}>May 2026</Text>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>1 Month Ago</Text>
              </View>
              
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={[styles.photoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Ionicons name="image-outline" size={30} color={theme.textSub} />
                </View>
                <View style={[styles.photoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Ionicons name="image-outline" size={30} color={theme.textSub} />
                </View>
                <View style={[styles.photoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  <Ionicons name="image-outline" size={30} color={theme.textSub} />
                </View>
              </View>
            </View>

            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.purple, borderWidth: 0, marginTop: 10 }]}>
              <Ionicons name="camera" size={20} color="#FFF" style={{ marginRight: 8 }} />
              <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 15 }}>Add New Photos</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },
  
  tabsContainer: { flexDirection: 'row', padding: 4, borderRadius: 12, borderWidth: 1, marginBottom: 25 },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },

  sectionTitle: { fontSize: 14, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 15 },
  
  card: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 20 },
  smallCard: { width: '48%', padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 20 },
  
  progressBarBg: { height: 8, borderRadius: 4, width: '100%', overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },

  actionBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 15, borderRadius: 12, borderWidth: 1, marginTop: 5 },

  measurementCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  iconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  photoBox: { width: '31%', aspectRatio: 1, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' }
});