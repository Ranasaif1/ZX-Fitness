import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Animated, Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

interface UserHeaderProps {
  title: string;
  rightIcon?: 'notification' | 'cart' | 'profile' | 'none'; 
}

const { width } = Dimensions.get('window');

export default function UserHeader({ title, rightIcon = 'notification' }: UserHeaderProps) {
  const router = useRouter();
  
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width)).current;

  // Premium Dark Theme matching your app
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', orange: '#F59E0B', red: '#EF4444', border: '#1F2937'
  };

  const openMenu = () => {
    setIsMenuVisible(true);
    Animated.timing(slideAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, { toValue: -width, duration: 250, useNativeDriver: true }).start(() => setIsMenuVisible(false));
  };

  // Menu navigation handler (Closes menu smoothly before navigating)
  const navigateTo = (path: string) => {
    closeMenu();
    setTimeout(() => { router.push(path as any); }, 150); 
  };

  return (
    <>
      {/* --- TOP HEADER BAR --- */}
      <View style={[styles.headerContainer, { backgroundColor: theme.bg }]}>
        <View style={styles.leftSection}>
          <TouchableOpacity onPress={openMenu} style={styles.menuBtn} activeOpacity={0.7}>
            <Ionicons name="menu" size={28} color={theme.textMain} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.textMain }]}>{title}</Text>
        </View>

        <View style={styles.rightSection}>
          {rightIcon === 'notification' && (
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={() => router.push('./user-announcements')}>
              <Ionicons name="notifications-outline" size={24} color={theme.textMain} />
              <View style={[styles.badge, { backgroundColor: theme.orange }]} />
            </TouchableOpacity>
          )}
          {rightIcon === 'cart' && (
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={() => router.push('./user-store')}>
              <Ionicons name="cart-outline" size={26} color={theme.textMain} />
              <View style={[styles.badge, { backgroundColor: theme.purple }]} />
            </TouchableOpacity>
          )}
          {rightIcon === 'profile' && (
            <TouchableOpacity style={[styles.avatar, { backgroundColor: theme.purple + '30' }]} activeOpacity={0.7} onPress={() => router.push('./user-profile')}>
              <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 14 }}>ZA</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* --- SIDE MENU (DRAWER) OVERLAY --- */}
      <Modal visible={isMenuVisible} transparent={true} animationType="fade" onRequestClose={closeMenu}>
        <View style={styles.modalOverlay}>
          
          {/* Dark Background (Click to close) */}
          <TouchableWithoutFeedback onPress={closeMenu}>
            <View style={styles.backdrop} />
          </TouchableWithoutFeedback>

          {/* Animated Sidebar Panel */}
          <Animated.View style={[styles.sidebar, { backgroundColor: theme.cardBg, borderColor: theme.border, transform: [{ translateX: slideAnim }] }]}>
            
            {/* 1. Sidebar Header / Profile */}
            <TouchableOpacity style={styles.sidebarHeader} onPress={() => navigateTo('/user-profile')} activeOpacity={0.8}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.sidebarAvatar, { backgroundColor: theme.purple + '20' }]}>
                  <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 20 }}>ZA</Text>
                </View>
                <View style={{ marginLeft: 15 }}>
                  <Text style={{ color: theme.textMain, fontSize: 18, fontWeight: 'bold' }}>Zohaib Ali</Text>
                  <Text style={{ color: theme.textSub, fontSize: 12 }}>View Profile</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSub} />
            </TouchableOpacity>

            {/* 2. Sidebar Menu Items (Scrollable) */}
            <ScrollView contentContainerStyle={styles.sidebarContent} showsVerticalScrollIndicator={false}>
              
              {/* Main Section */}
              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-dashboard')}>
                <Ionicons name="home-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Dashboard</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-workouts')}>
                <MaterialCommunityIcons name="dumbbell" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>My Workouts</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-diet')}>
                <MaterialCommunityIcons name="food-apple-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Diet Plan</Text>
              </TouchableOpacity>

              <View style={[styles.divider, { backgroundColor: theme.border }]} />

              {/* Tools & Progress Section */}
              <Text style={styles.sectionHeading}>TOOLS & PROGRESS</Text>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-ai-diet')}>
                <Ionicons name="sparkles-outline" size={22} color={theme.purple} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>AI Diet Generator</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-calorie-calculator')}>
                <Ionicons name="calculator-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Calorie Calculator</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-progress')}>
                <Ionicons name="analytics-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Progress Tracking</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-attendance')}>
                <Ionicons name="checkmark-done-circle-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Attendance</Text>
              </TouchableOpacity>

              <View style={[styles.divider, { backgroundColor: theme.border }]} />

              {/* Gym Services Section */}
              <Text style={styles.sectionHeading}>GYM SERVICES</Text>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-store')}>
                <Ionicons name="cart-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Gym Store</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-plan')}>
                <Ionicons name="card-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>My Plan & Billing</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-announcements')}>
                <Ionicons name="megaphone-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Notices & Alerts</Text>
              </TouchableOpacity>

              <View style={[styles.divider, { backgroundColor: theme.border }]} />

              {/* Preferences Section */}
              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-settings')}>
                <Ionicons name="settings-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Settings</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem} onPress={() => navigateTo('./user-support')}>
                <Ionicons name="help-circle-outline" size={22} color={theme.textMain} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.textMain, fontSize: 16 }}>Help & Support</Text>
              </TouchableOpacity>

            </ScrollView>

            {/* 3. Logout Button at Bottom */}
            <View style={styles.sidebarFooter}>
              <TouchableOpacity style={styles.logoutBtn} onPress={() => { closeMenu(); router.replace('/'); }}>
                <Ionicons name="log-out-outline" size={22} color={theme.red} style={{ marginRight: 15 }} />
                <Text style={{ color: theme.red, fontSize: 16, fontWeight: 'bold' }}>Logout</Text>
              </TouchableOpacity>
            </View>

          </Animated.View>

        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // Header Styles
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 15 },
  leftSection: { flexDirection: 'row', alignItems: 'center' },
  menuBtn: { marginRight: 15 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', letterSpacing: 0.5 },
  rightSection: { alignItems: 'center', justifyContent: 'center' },
  iconBtn: { position: 'relative', padding: 4 },
  badge: { position: 'absolute', top: 4, right: 4, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#0A0F1C' },
  avatar: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },

  // Modal & Sidebar Styles
  modalOverlay: { flex: 1, flexDirection: 'row' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)' }, 
  sidebar: {
    position: 'absolute', left: 0, top: 0, bottom: 0,
    width: width * 0.75, // 75% of screen width
    borderRightWidth: 1, elevation: 20,
    shadowColor: '#000', shadowOffset: { width: 5, height: 0 }, shadowOpacity: 0.5, shadowRadius: 10,
  },
  
  sidebarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 25, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: '#1F2937' },
  sidebarAvatar: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  
  sidebarContent: { padding: 20, paddingBottom: 40 },
  sectionHeading: { color: '#8A9AAB', fontSize: 11, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10, marginTop: 5, marginLeft: 5 },
  sidebarItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 5 },
  divider: { height: 1, width: '100%', marginVertical: 15 },
  
  sidebarFooter: { padding: 25, borderTopWidth: 1, borderTopColor: '#1F2937', paddingBottom: 40 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 5 }
});