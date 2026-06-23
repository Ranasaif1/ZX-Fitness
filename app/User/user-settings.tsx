import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserSettings() {
    const router = useRouter();

    // Toggles State
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = useState(true);
    const [biometricsEnabled, setBiometricsEnabled] = useState(false);

    // Premium Dark Theme matching your app
    const theme = {
        bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB',
        purple: '#8B5CF6', border: '#1F2937', red: '#EF4444'
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>

            {/* 1. Custom Header with Back Button */}
            <View style={[styles.header, { backgroundColor: theme.bg }]}>
                <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
                    <Ionicons name="arrow-back" size={24} color={theme.textMain} />
                </TouchableOpacity>
                <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Settings</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>

                {/* --- SECTION 1: ACCOUNT --- */}
                <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Account</Text>
                <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>

                    <TouchableOpacity style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="person-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Edit Profile</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
                    </TouchableOpacity>

                    <View style={[styles.divider, { backgroundColor: theme.border }]} />

                    <TouchableOpacity style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="lock-closed-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Change Password</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
                    </TouchableOpacity>

                    <View style={[styles.divider, { backgroundColor: theme.border }]} />

                    <TouchableOpacity style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="shield-checkmark-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Privacy Settings</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
                    </TouchableOpacity>

                </View>

                {/* --- SECTION 2: APP PREFERENCES --- */}
                <Text style={[styles.sectionTitle, { color: theme.textSub, marginTop: 10 }]}>App Preferences</Text>
                <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>

                    {/* Push Notifications Toggle */}
                    <View style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="notifications-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Push Notifications</Text>
                        </View>
                        <Switch
                            value={notificationsEnabled}
                            onValueChange={setNotificationsEnabled}
                            trackColor={{ false: '#374151', true: theme.purple }}
                            thumbColor={'#FFF'}
                        />
                    </View>

                    <View style={[styles.divider, { backgroundColor: theme.border }]} />

                    {/* Dark Mode Toggle */}
                    <View style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="moon-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={darkModeEnabled}
                            onValueChange={setDarkModeEnabled}
                            trackColor={{ false: '#374151', true: theme.purple }}
                            thumbColor={'#FFF'}
                        />
                    </View>

                    <View style={[styles.divider, { backgroundColor: theme.border }]} />

                    {/* Face ID / Touch ID Toggle */}
                    <View style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="finger-print-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Biometric Login</Text>
                        </View>
                        <Switch
                            value={biometricsEnabled}
                            onValueChange={setBiometricsEnabled}
                            trackColor={{ false: '#374151', true: theme.purple }}
                            thumbColor={'#FFF'}
                        />
                    </View>

                </View>

                {/* --- SECTION 3: ABOUT & SUPPORT --- */}
                <Text style={[styles.sectionTitle, { color: theme.textSub, marginTop: 10 }]}>About</Text>
                <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>

                    <TouchableOpacity style={styles.listItem} onPress={() => router.push('./user-terms')}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="document-text-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>Terms & Conditions</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={theme.textSub} />
                    </TouchableOpacity>

                    <View style={[styles.divider, { backgroundColor: theme.border }]} />

                    <View style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="information-circle-outline" size={20} color={theme.textMain} style={{ marginRight: 15 }} />
                            <Text style={{ color: theme.textMain, fontSize: 16 }}>App Version</Text>
                        </View>
                        <Text style={{ color: theme.textSub, fontSize: 14 }}>v1.0.0</Text>
                    </View>

                </View>

                {/* Delete Account Button */}
                <TouchableOpacity style={styles.deleteBtn}>
                    <Ionicons name="trash-outline" size={20} color={theme.red} style={{ marginRight: 10 }} />
                    <Text style={{ color: theme.red, fontSize: 16, fontWeight: 'bold' }}>Delete Account</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },

    sectionTitle: { fontSize: 13, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 10, marginLeft: 5 },

    card: {
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 20,
        overflow: 'hidden',
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 15,
    },
    divider: {
        height: 1,
        width: '100%',
    },

    deleteBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        marginTop: 10,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
    }
});