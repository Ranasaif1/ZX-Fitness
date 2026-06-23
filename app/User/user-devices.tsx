import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserDevices() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', border: '#1F2937'
  };

  const [appleWatch, setAppleWatch] = useState(true); // Default connected for dashboard UI
  const [googleFit, setGoogleFit] = useState(false);
  const [garmin, setGarmin] = useState(false);
  const [fitbit, setFitbit] = useState(false);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Connected Devices</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        <Text style={{ color: theme.textSub, fontSize: 14, marginBottom: 25, marginTop: 5 }}>
          Sync your smartwatch or fitness tracker to automatically pull your daily steps, heart rate, calories, and sleep data into FitPro.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Available Integrations</Text>
        
        <View style={[styles.listCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          {/* Apple Health / Watch */}
          <View style={styles.deviceRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[styles.iconBox, { backgroundColor: '#FFFFFF' }]}>
                <Ionicons name="logo-apple" size={22} color="#000" />
              </View>
              <View style={{ marginLeft: 15 }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Apple Watch</Text>
                <Text style={{ color: appleWatch ? theme.green : theme.textSub, fontSize: 12, marginTop: 2 }}>
                  {appleWatch ? 'Connected & Syncing' : 'Not Connected'}
                </Text>
              </View>
            </View>
            <Switch 
              value={appleWatch} 
              onValueChange={setAppleWatch} 
              trackColor={{ false: '#374151', true: theme.purple }} 
              thumbColor="#FFF" 
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {/* Google Fit */}
          <View style={styles.deviceRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[styles.iconBox, { backgroundColor: '#FFFFFF' }]}>
                <Ionicons name="logo-google" size={22} color="#DB4437" />
              </View>
              <View style={{ marginLeft: 15 }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Google Fit</Text>
                <Text style={{ color: googleFit ? theme.green : theme.textSub, fontSize: 12, marginTop: 2 }}>
                  {googleFit ? 'Connected' : 'Not Connected'}
                </Text>
              </View>
            </View>
            <Switch 
              value={googleFit} 
              onValueChange={setGoogleFit} 
              trackColor={{ false: '#374151', true: theme.purple }} 
              thumbColor="#FFF" 
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {/* Garmin */}
          <View style={styles.deviceRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[styles.iconBox, { backgroundColor: '#1F2937' }]}>
                <MaterialCommunityIcons name="watch-variant" size={22} color="#FFF" />
              </View>
              <View style={{ marginLeft: 15 }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Garmin Connect</Text>
                <Text style={{ color: garmin ? theme.green : theme.textSub, fontSize: 12, marginTop: 2 }}>
                  {garmin ? 'Connected' : 'Not Connected'}
                </Text>
              </View>
            </View>
            <Switch 
              value={garmin} 
              onValueChange={setGarmin} 
              trackColor={{ false: '#374151', true: theme.purple }} 
              thumbColor="#FFF" 
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {/* Fitbit */}
          <View style={styles.deviceRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[styles.iconBox, { backgroundColor: '#00B0B9' }]}>
                <MaterialCommunityIcons name="watch" size={22} color="#FFF" />
              </View>
              <View style={{ marginLeft: 15 }}>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Fitbit</Text>
                <Text style={{ color: fitbit ? theme.green : theme.textSub, fontSize: 12, marginTop: 2 }}>
                  {fitbit ? 'Connected' : 'Not Connected'}
                </Text>
              </View>
            </View>
            <Switch 
              value={fitbit} 
              onValueChange={setFitbit} 
              trackColor={{ false: '#374151', true: theme.purple }} 
              thumbColor="#FFF" 
            />
          </View>

        </View>

        <TouchableOpacity style={[styles.syncBtn, { backgroundColor: theme.purple + '20', borderColor: theme.purple }]} activeOpacity={0.8}>
          <Ionicons name="refresh" size={20} color={theme.purple} style={{ marginRight: 8 }} />
          <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 15 }}>Force Sync Now</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },
  
  sectionTitle: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10, marginLeft: 5 },
  
  listCard: { borderRadius: 16, borderWidth: 1, paddingVertical: 5 },
  deviceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, paddingHorizontal: 18 },
  iconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  divider: { height: 1, width: '100%' },

  syncBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 15, borderRadius: 12, borderWidth: 1, marginTop: 20 }
});