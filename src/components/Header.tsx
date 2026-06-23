import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function Header() {
  const router = useRouter();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', red: '#EF4444', 
    border: '#1F2937', green: '#10B981'
  };

  // Helper function to close sidebar and navigate
  const navigateTo = (path: any) => {
    setSidebarOpen(false); // Pehle sidebar band karo
    router.push(path);     // Phir naye page par jao
  };

  // 🔴 Proper Logout Function
  const handleLogout = () => {
    setSidebarOpen(false); // Modal band karo
    
    // Future Note: Yahan aap AsyncStorage se user ka data ya token clear karne ka code likhenge
    // AsyncStorage.removeItem('userToken');

    // router.replace use kiya hai taake back press karne par wapas app mein na aa sake
    router.replace('/'); // '/' ka matlab hai aapka index/Login page
  };

  return (
    <>
      {/* 1. TOP NAVBAR */}
      <View style={[styles.headerContainer, { backgroundColor: theme.bg }]}>
        
        {/* Menu Icon (Opens Sidebar) */}
        <TouchableOpacity style={styles.iconBtn} onPress={() => setSidebarOpen(true)}>
          <Ionicons name="menu" size={28} color={theme.textMain} />
        </TouchableOpacity>

        {/* Gym Title / Logo */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="barbell" size={20} color={theme.purple} style={{ marginRight: 6 }} />
          <Text style={[styles.headerTitle, { color: theme.textMain }]}>FlexZone</Text>
        </View>

        {/* Notification Icon */}
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="notifications-outline" size={24} color={theme.textMain} />
          <View style={[styles.notificationBadge, { backgroundColor: theme.red }]} />
        </TouchableOpacity>

      </View>

      {/* 2. SIDEBAR MODAL */}
      <Modal visible={isSidebarOpen} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          
          {/* Clickable Background to close Sidebar */}
          <TouchableWithoutFeedback onPress={() => setSidebarOpen(false)}>
            <View style={styles.overlayBg} />
          </TouchableWithoutFeedback>

          {/* Sidebar Menu */}
          <View style={[styles.sidebar, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            
            {/* Sidebar Profile Header */}
            <View style={styles.sidebarHeader}>
              <View style={[styles.avatar, { backgroundColor: theme.purple + '20' }]}>
                <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 18 }}>AD</Text>
              </View>
              <View>
                <Text style={{ color: theme.textMain, fontSize: 16, fontWeight: 'bold' }}>Admin User</Text>
                <Text style={{ color: theme.textSub, fontSize: 12 }}>Manager</Text>
              </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
              
              {/* MAIN MENU */}
              <Text style={[styles.sectionTitle, { color: theme.textSub }]}>MAIN MENU</Text>
              
              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/dashboard')}>
                <Ionicons name="grid-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Dashboard</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/members')}>
                <Ionicons name="people-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Members</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/attendance')}>
                <MaterialCommunityIcons name="calendar-check-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Attendance</Text>
              </TouchableOpacity>

              {/* GYM MANAGEMENT */}
              <Text style={[styles.sectionTitle, { color: theme.textSub, marginTop: 15 }]}>GYM MANAGEMENT</Text>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/plans')}>
                <Ionicons name="card-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Plans & Packages</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/workouts')}>
                <MaterialCommunityIcons name="weight-lifter" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Workouts & Diets</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/payments')}>
                <Ionicons name="wallet-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Revenue & Payments</Text>
              </TouchableOpacity>

              {/* COMMUNICATION */}
              <Text style={[styles.sectionTitle, { color: theme.textSub, marginTop: 15 }]}>COMMUNICATION</Text>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/announcements')}>
                <Ionicons name="megaphone-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Announcements</Text>
              </TouchableOpacity>

              {/* SETTINGS */}
              <View style={[styles.divider, { backgroundColor: theme.border }]} />

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('/settings')}>
                <Ionicons name="settings-outline" size={22} color={theme.textSub} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.textSub }]}>Settings</Text>
              </TouchableOpacity>

              {/* 🔴 LOGOUT BUTTON */}
              <TouchableOpacity style={styles.sidebarItem} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={22} color={theme.red} style={styles.sidebarIcon} />
                <Text style={[styles.sidebarText, { color: theme.red }]}>Log Out</Text>
              </TouchableOpacity>

            </ScrollView>
          </View>

        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, zIndex: 10 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', letterSpacing: 0.5 },
  iconBtn: { padding: 5, position: 'relative' },
  notificationBadge: { position: 'absolute', top: 6, right: 6, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#0A0F1C' },

  modalOverlay: { flex: 1, flexDirection: 'row' },
  overlayBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  
  sidebar: { width: width * 0.75, height: '100%', position: 'absolute', left: 0, top: 0, paddingVertical: 30, paddingHorizontal: 20, borderRightWidth: 1, elevation: 15, shadowColor: '#000', shadowOffset: { width: 5, height: 0 }, shadowOpacity: 0.3, shadowRadius: 10 },
  
  sidebarHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, marginTop: 20 },
  avatar: { width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  
  sectionTitle: { fontSize: 11, fontWeight: 'bold', letterSpacing: 1.2, marginBottom: 15, marginLeft: 5 },
  
  sidebarItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderRadius: 10, marginBottom: 5 },
  sidebarIcon: { marginRight: 15 },
  sidebarText: { fontSize: 15, fontWeight: '500' },

  divider: { height: 1, width: '100%', marginVertical: 15 }
});