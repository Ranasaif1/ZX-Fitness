import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare custom components
import UserBottomNav from '../../src/components/UserBottomNav';
import UserHeader from '../../src/components/UserHeader';

export default function UserMore() {
  const router = useRouter();

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', orange: '#F59E0B', red: '#EF4444', border: '#1F2937'
  };

  const TOOLS_OPTIONS = [
    { id: '1', name: 'Progress Tracking', icon: 'analytics-outline', route: './user-progress' },
    { id: '2', name: 'Calorie Calculator', icon: 'calculator-outline', route: './user-calorie-calculator' },
    { id: '3', name: 'AI Diet Generator', icon: 'sparkles-outline', route: './user-ai-diet', color: theme.purple },
  ];

  const GYM_OPTIONS = [
    { id: '4', name: 'Gym Store', icon: 'cart-outline', route: './user-store' },
    { id: '5', name: 'Digital Attendance', icon: 'qr-code-outline', route: './user-attendance' },
    { id: '6', name: 'Notices & Alerts', icon: 'megaphone-outline', route: './user-announcements' },
  ];

  const ACCOUNT_OPTIONS = [
    { id: '7', name: 'My Plan & Billing', icon: 'card-outline', route: './user-plan' },
    // Yeh wali line add karein:
    { id: '8', name: 'Smartwatch & Devices', icon: 'watch-outline', route: './user-devices' }, 
    { id: '9', name: 'Settings', icon: 'settings-outline', route: './user-settings' },
    { id: '10', name: 'Help & Support', icon: 'help-circle-outline', route: './user-support' },
    { id: '11', name: 'Share FitPro App', icon: 'share-social-outline', action: 'share' },
    { id: '12', name: 'Rate Us 5 Stars', icon: 'star-outline', action: 'rate', color: theme.orange },
    { id: '13', name: 'Report to Admin', icon: 'alert-circle-outline', route: './user-report', color: theme.red },
  ];

  const handleAction = (action: string) => {
    if (action === 'share') Alert.alert('Share App', 'Share dialog will open here!');
    if (action === 'rate') Alert.alert('Rate Us', 'Redirecting to App Store / Play Store...');
  };

  const renderMenuCard = (title: string, options: any[]) => (
    <View style={{ marginBottom: 25 }}>
      <Text style={[styles.sectionTitle, { color: theme.textSub }]}>{title}</Text>
      <View style={[styles.listCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
        {options.map((item, index) => (
          <View key={item.id}>
            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => item.route ? router.push(item.route as any) : handleAction(item.action)} 
              activeOpacity={0.7}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name={item.icon as any} size={22} color={item.color || theme.textSub} style={{ marginRight: 15 }} />
                <Text style={{ color: item.color || theme.textMain, fontSize: 15, fontWeight: '500' }}>{item.name}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.textSub} opacity={0.5} />
            </TouchableOpacity>
            
            {index !== options.length - 1 && (
              <View style={[styles.divider, { backgroundColor: theme.border, marginLeft: 52 }]} />
            )}
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      <UserHeader title="Menu" rightIcon="none" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 130 }}>
        
        {/* 1. Profile Summary Card */}
        <TouchableOpacity style={styles.profileSection} onPress={() => router.push('./user-profile')} activeOpacity={0.8}>
          <View style={[styles.avatar, { backgroundColor: theme.purple + '20' }]}>
            <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 24 }}>ZA</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold' }}>Zohaib Ali</Text>
            <Text style={{ color: theme.textSub, fontSize: 13, marginTop: 2 }}>Edit Profile</Text>
            <View style={[styles.goldBadge, { backgroundColor: theme.orange + '15', borderColor: theme.orange }]}>
              <MaterialCommunityIcons name="crown" size={12} color={theme.orange} style={{ marginRight: 4 }} />
              <Text style={{ color: theme.orange, fontSize: 10, fontWeight: 'bold' }}>Gold Member</Text>
            </View>
          </View>
          <View style={styles.editIconBox}>
            <Ionicons name="pencil" size={16} color={theme.textMain} />
          </View>
        </TouchableOpacity>

        {/* 2. My Plan Hero Card (Optional: Isko rakhna acha hai kyunke yeh validity dikhata hai) */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Membership</Text>
        <TouchableOpacity style={[styles.planCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={() => router.push('./user-plan')} activeOpacity={0.8}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold' }}>Premium Plan</Text>
              <Text style={{ color: theme.textSub, fontSize: 12, marginTop: 4 }}>Valid till 20 Aug, 2026</Text>
            </View>
            <View style={[styles.actionBadge, { backgroundColor: theme.purple + '20' }]}>
              <Text style={{ color: theme.purple, fontSize: 12, fontWeight: 'bold' }}>Manage</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* 3. Categorized Menus */}
        {renderMenuCard('Tools & Progress', TOOLS_OPTIONS)}
        {renderMenuCard('Gym Services', GYM_OPTIONS)}
        {renderMenuCard('Account & App', ACCOUNT_OPTIONS)}

        {/* 4. Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={22} color={theme.red} style={{ marginRight: 10 }} />
          <Text style={{ color: theme.red, fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 }}>LOGOUT</Text>
        </TouchableOpacity>

        {/* 5. App Version Text */}
        <Text style={styles.versionText}>FitPro App Version 1.0.0</Text>

      </ScrollView>

      {/* Bottom Navigation */}
      <UserBottomNav />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  profileSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, marginTop: 10 },
  avatar: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
  goldBadge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1, marginTop: 6 },
  editIconBox: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#151D29', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#1F2937' },

  sectionTitle: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10, marginLeft: 5, textTransform: 'uppercase' },
  
  planCard: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
  actionBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  
  listCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, paddingHorizontal: 18 },
  divider: { height: 1, width: '100%' },
  
  logoutBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingVertical: 16, 
    marginTop: 10, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: '#EF4444', 
    backgroundColor: 'rgba(239, 68, 68, 0.1)' 
  },

  versionText: {
    color: '#374151',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 25,
    fontWeight: 'bold'
  }
});