import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hamare universal components
import { JSX } from 'react';
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

interface MenuItem {
    id: string;
    name: string;
    icon: string;
    type: 'ionicon' | 'material';
}

interface MenuSection {
    title: string;
    items: MenuItem[];
}

interface Theme {
    bg: string;
    cardBg: string;
    textMain: string;
    textSub: string;
    purple: string;
    red: string;
    border: string;
    blue: string;
}

export default function More(): JSX.Element {
    const router = useRouter();

    // Premium Dark Theme
    const theme: Theme = {
        bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
        textSub: '#8A9AAB', purple: '#8B5CF6', red: '#EF4444',
        border: '#1F2937', blue: '#3B82F6'
    };

    // 🔥 Naya Admin Gym-Focused Menu
    const MENU_OPTIONS: MenuSection[] = [
        {
            title: 'Gym Operations',
            items: [
                { id: '1', name: 'Manage Trainers', icon: 'badge-account-outline', type: 'material' },
                { id: '2', name: 'Machine Maintenance', icon: 'wrench-outline', type: 'ionicon' },
                { id: '3', name: 'Group Sessions', icon: 'account-group-outline', type: 'material' },
            ]
        },
        {
            title: 'Member Management',
            items: [
                { id: '4', name: 'Membership Renewals', icon: 'card-outline', type: 'ionicon' },
                { id: '5', name: 'Assign Diet & Workouts', icon: 'food-apple-outline', type: 'material' },
                { id: '6', name: 'PT Clients', icon: 'account-star-outline', type: 'material' },
            ]
        },
        {
            title: 'Sales & Financials',
            items: [
                { id: '7', name: 'Supplement Store', icon: 'cart-outline', type: 'ionicon' },
                { id: '8', name: 'Revenue Analytics', icon: 'bar-chart-outline', type: 'ionicon' },
                { id: '9', name: 'Expense Tracker', icon: 'wallet-outline', type: 'ionicon' },
            ]
        },
        {
            title: 'Admin Tools',
            items: [
                { id: '10', name: 'Announcements', icon: 'megaphone-outline', type: 'ionicon' },
                { id: '11', name: 'Admin Settings', icon: 'settings-outline', type: 'ionicon' },
            ]
        }
    ];

    // Logout Function
    const handleLogout = () => {
        router.replace('/'); 
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>

            {/* 1. Universal Top Header */}
            <Header />

            {/* 2. Page Specific Sub-Header */}
            <View style={styles.subHeader}>
                <Text style={[styles.pageTitle, { color: theme.textMain }]}>More Options</Text>
            </View>

            {/* 3. Main Content ScrollView */}
            <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

                {/* Admin Profile Card */}
                <View style={[styles.profileCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                    <View style={[styles.avatar, { backgroundColor: theme.purple + '20' }]}>
                        <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 18 }}>AD</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.adminName, { color: theme.textMain }]}>Admin User</Text>
                        <Text style={[styles.adminEmail, { color: theme.textSub }]}>admin@flexzonegym.com</Text>
                    </View>
                    <TouchableOpacity style={[styles.editBtn, { backgroundColor: theme.purple + '20' }]}>
                        <Ionicons name="pencil" size={16} color={theme.purple} />
                    </TouchableOpacity>
                </View>

                {/* Menu List */}
                {MENU_OPTIONS.map((section) => (
                    <View
                        key={section.title}
                        style={[
                            styles.menuCard,
                            {
                                backgroundColor: theme.cardBg,
                                borderColor: theme.border,
                                marginBottom: 25,
                            },
                        ]}
                    >
                        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>{section.title.toUpperCase()}</Text>
                        {section.items.map((item, itemIndex) => (
                            <View key={item.id}>
                                <TouchableOpacity
                                    style={styles.menuItem}
                                    onPress={() => {
                                        // 🔗 Saare Naye Links Yahan Attach Kar Diye Hain
                                        if (item.name === 'Manage Trainers') router.push('/trainers');
                                        if (item.name === 'Machine Maintenance') router.push('/maintenance');
                                        if (item.name === 'Group Sessions') router.push('/sessions');
                                        if (item.name === 'Membership Renewals') router.push('/renewals');
                                        if (item.name === 'Assign Diet & Workouts') router.push('/workouts');
                                        if (item.name === 'PT Clients') router.push('/pt-clients');
                                        if (item.name === 'Supplement Store') router.push('/store');
                                        if (item.name === 'Revenue Analytics') router.push('/payments');
                                        if (item.name === 'Expense Tracker') router.push('/expenses');
                                        if (item.name === 'Announcements') router.push('/announcements');
                                        if (item.name === 'Admin Settings') router.push('/settings');
                                    }}
                                >
                                    <View style={[styles.iconBox, { backgroundColor: theme.bg }]}> 
                                        {item.type === 'ionicon' ? (
                                            <Ionicons name={item.icon as any} size={20} color={theme.blue} />
                                        ) : (
                                            <MaterialCommunityIcons name={item.icon as any} size={20} color={theme.blue} />
                                        )}
                                    </View>
                                    <Text style={[styles.menuItemText, { color: theme.textMain }]}>{item.name}</Text>
                                    <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
                                </TouchableOpacity>

                                {itemIndex !== section.items.length - 1 && (
                                    <View style={[styles.divider, { backgroundColor: theme.border }]} />
                                )}
                            </View>
                        ))}
                    </View>
                ))}

                {/* Logout Button */}
                <TouchableOpacity style={[styles.logoutBtn, { borderColor: theme.red }]} onPress={handleLogout}> 
                    <Ionicons name="log-out-outline" size={20} color={theme.red} style={{ marginRight: 8 }} />
                    <Text style={{ color: theme.red, fontSize: 16, fontWeight: 'bold' }}>Log Out</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* 4. Universal Bottom Navigation */}
            <BottomNav />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    subHeader: { paddingHorizontal: 20, marginBottom: 15 },
    pageTitle: { fontSize: 24, fontWeight: 'bold' },

    scroll: { flex: 1, paddingHorizontal: 20 },

    profileCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 25 },
    avatar: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    adminName: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
    adminEmail: { fontSize: 13 },
    editBtn: { padding: 10, borderRadius: 10 },

    sectionTitle: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10, marginTop: 15, marginLeft: 15 },
    menuCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', paddingBottom: 5 },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16 },
    iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    menuItemText: { flex: 1, fontSize: 15, fontWeight: '500' },
    divider: { height: 1, width: '100%', marginLeft: 65 },

    logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 16, borderWidth: 1, marginTop: 10 },
});