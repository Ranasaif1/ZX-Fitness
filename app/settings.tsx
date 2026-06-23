import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Settings() {
  const router = useRouter();

  // Settings States
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  // Currency States
  const [isCurrencyModalVisible, setCurrencyModalVisible] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({ code: 'PKR', symbol: 'Rs', name: 'Pakistani Rupee' });

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', red: '#EF4444',
    blue: '#3B82F6', border: '#1F2937'
  };

  const CURRENCIES = [
    { code: 'PKR', symbol: 'Rs', name: 'Pakistani Rupee' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
  ];

  const handleCurrencySelect = (currency: any) => {
    setSelectedCurrency(currency);
    setCurrencyModalVisible(false);
    // Yahan aap backend ya AsyncStorage mein currency save kar sakte hain
  };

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
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Admin Settings</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>System preferences & gym details</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
        
        {/* 1. GYM PROFILE SECTION */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>GYM PROFILE</Text>
        <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.blue + '20' }]}>
                <Ionicons name="business" size={20} color={theme.blue} />
              </View>
              <Text style={[styles.settingText, { color: theme.textMain }]}>Gym Details</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ color: theme.textSub, fontSize: 13, marginRight: 8 }}>FlexZone</Text>
              <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
            </View>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.blue + '20' }]}>
                <Ionicons name="time" size={20} color={theme.blue} />
              </View>
              <Text style={[styles.settingText, { color: theme.textMain }]}>Operating Hours</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
          </TouchableOpacity>

        </View>

        {/* 2. APP PREFERENCES (Includes Currency) */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>APP PREFERENCES</Text>
        <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          {/* 🔥 GLOBAL CURRENCY SETTING 🔥 */}
          <TouchableOpacity style={styles.settingItem} onPress={() => setCurrencyModalVisible(true)}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.purple + '20' }]}>
                <Ionicons name="cash-outline" size={20} color={theme.purple} />
              </View>
              <View>
                <Text style={[styles.settingText, { color: theme.textMain }]}>Default Currency</Text>
                <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 2 }}>For fees & store POS</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 14, marginRight: 8 }}>
                {selectedCurrency.code} ({selectedCurrency.symbol})
              </Text>
              <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
            </View>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.textSub + '20' }]}>
                <Ionicons name="moon" size={20} color={theme.textMain} />
              </View>
              <Text style={[styles.settingText, { color: theme.textMain }]}>Dark Mode</Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#374151', true: theme.purple + '80' }}
              thumbColor={isDarkMode ? theme.purple : '#f4f3f4'}
            />
          </View>
        </View>

        {/* 3. NOTIFICATIONS */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>NOTIFICATIONS & ALERTS</Text>
        <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.purple + '20' }]}>
                <Ionicons name="notifications" size={20} color={theme.purple} />
              </View>
              <View>
                <Text style={[styles.settingText, { color: theme.textMain }]}>Push Notifications</Text>
                <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 2 }}>Fees & expiry reminders</Text>
              </View>
            </View>
            <Switch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              trackColor={{ false: '#374151', true: theme.purple + '80' }}
              thumbColor={pushNotifications ? theme.purple : '#f4f3f4'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.purple + '20' }]}>
                <Ionicons name="chatbubble-ellipses" size={20} color={theme.purple} />
              </View>
              <View>
                <Text style={[styles.settingText, { color: theme.textMain }]}>SMS Alerts</Text>
                <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 2 }}>Requires SMS Gateway API</Text>
              </View>
            </View>
            <Switch
              value={smsAlerts}
              onValueChange={setSmsAlerts}
              trackColor={{ false: '#374151', true: theme.purple + '80' }}
              thumbColor={smsAlerts ? theme.purple : '#f4f3f4'}
            />
          </View>
        </View>

        {/* 4. SECURITY & DATA */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>SECURITY & DATA</Text>
        <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.textSub + '20' }]}>
                <Ionicons name="lock-closed" size={20} color={theme.textMain} />
              </View>
              <Text style={[styles.settingText, { color: theme.textMain }]}>Change Admin Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.textSub + '20' }]}>
                <Ionicons name="cloud-download" size={20} color={theme.textMain} />
              </View>
              <Text style={[styles.settingText, { color: theme.textMain }]}>Backup Database</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
          </TouchableOpacity>

        </View>

      </ScrollView>

      {/* 🔥 CURRENCY SELECTION MODAL 🔥 */}
      <Modal visible={isCurrencyModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={() => setCurrencyModalVisible(false)}>
            <View style={styles.modalBackground} />
          </TouchableWithoutFeedback>

          <View style={[styles.bottomSheet, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={styles.sheetHeader}>
              <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold' }}>Select Default Currency</Text>
              <TouchableOpacity onPress={() => setCurrencyModalVisible(false)}>
                <Ionicons name="close-circle" size={26} color={theme.textSub} />
              </TouchableOpacity>
            </View>

            {CURRENCIES.map((item) => (
              <TouchableOpacity 
                key={item.code} 
                style={[styles.currencyOption, selectedCurrency.code === item.code && { backgroundColor: theme.purple + '20', borderColor: theme.purple }]}
                onPress={() => handleCurrencySelect(item)}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={[styles.currencySymbolBox, { backgroundColor: selectedCurrency.code === item.code ? theme.purple : theme.border }]}>
                    <Text style={{ color: selectedCurrency.code === item.code ? '#FFF' : theme.textMain, fontWeight: 'bold' }}>{item.symbol}</Text>
                  </View>
                  <View>
                    <Text style={{ color: selectedCurrency.code === item.code ? theme.textMain : theme.textSub, fontSize: 16, fontWeight: selectedCurrency.code === item.code ? 'bold' : 'normal' }}>
                      {item.code}
                    </Text>
                    <Text style={{ color: theme.textSub, fontSize: 12 }}>{item.name}</Text>
                  </View>
                </View>
                {selectedCurrency.code === item.code && <Ionicons name="checkmark-circle" size={24} color={theme.purple} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { paddingHorizontal: 20, paddingBottom: 15, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },

  sectionTitle: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1.2, marginBottom: 10, marginTop: 15, marginLeft: 5 },
  card: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 5 },
  
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  settingText: { fontSize: 15, fontWeight: '500' },
  
  divider: { height: 1, width: '100%', marginLeft: 65 },

  // Modal Styles
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  bottomSheet: { padding: 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, borderWidth: 1, borderBottomWidth: 0 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  
  currencyOption: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 16, borderWidth: 1, borderColor: 'transparent', marginBottom: 10 },
  currencySymbolBox: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 }
});