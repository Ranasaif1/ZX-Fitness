import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare naye banaye hue components import kar rahe hain
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Members() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    // Dashboard wala exact theme taake consistency rahe
    const theme = {
        bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB',
        purple: '#8B5CF6', blue: '#3B82F6', green: '#10B981', orange: '#F59E0B',
        red: '#EF4444', border: '#1F2937'
    };

    const DUMMY_MEMBERS = [
        { id: 'M001', name: 'Aman Verma', plan: 'Premium Plan', status: 'Active', avatar: 'AV', color: theme.purple },
        { id: 'M002', name: 'Priya Sharma', plan: 'Standard Plan', status: 'Active', avatar: 'PS', color: theme.blue },
        { id: 'M003', name: 'Rahul Mehta', plan: 'Basic Plan', status: 'Inactive', avatar: 'RM', color: theme.textSub },
        { id: 'M004', name: 'Neha Kapoor', plan: 'Premium Plan', status: 'Expiring', days: 'in 5 days', avatar: 'NK', color: theme.orange },
        { id: 'M005', name: 'Vikram Singh', plan: 'Standard Plan', status: 'Inactive', days: '2 days ago', avatar: 'VS', color: theme.red },
        { id: 'M006', name: 'Anjali Patel', plan: 'Basic Plan', status: 'Active', avatar: 'AP', color: theme.green },
        { id: 'M007', name: 'Rohit Kumar', plan: 'Premium Plan', status: 'Expiring', days: 'in 3 days', avatar: 'RK', color: theme.purple },
    ];

    const TABS = ['All', 'Active', 'Inactive', 'Expiring'];

    const filteredMembers = DUMMY_MEMBERS.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || member.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab = activeTab === 'All' ? true : member.status === activeTab;
        return matchesSearch && matchesTab;
    });

    const getStatusColor = (status: string) => {
        if (status === 'Active') return theme.green;
        if (status === 'Expiring') return theme.orange;
        if (status === 'Inactive') return theme.red;
        return theme.textSub;
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>

            {/* Top Header */}
            <Header />

            <View style={{ paddingHorizontal: 20, marginBottom: 15 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                    <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
                        <Ionicons name="arrow-back" size={24} color={theme.textMain} />
                    </TouchableOpacity>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.textMain }}>Members Directory</Text>
                </View>

                {/* Search Bar */}
                <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                    <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
                    <TextInput
                        style={[styles.searchInput, { color: theme.textMain }]}
                        placeholder="Search members by name or ID..."
                        placeholderTextColor={theme.textSub}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            {/* Tabs */}
            <View style={[styles.tabsContainer, { flexDirection: 'row', justifyContent: 'space-between' }]}>
                {TABS.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            style={[
                                { paddingVertical: 10 }, // Maine yahan se margin hata diya hai
                                isActive && { borderBottomColor: theme.purple, borderBottomWidth: 2 }
                            ]}>
                            <Text style={[styles.tabText, { color: isActive ? theme.purple : theme.textSub, fontWeight: isActive ? 'bold' : 'normal' }]}>
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>

            {/* Member List */}
            <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
                {filteredMembers.map((member) => {
                    return (
                        <TouchableOpacity
                            key={member.id}
                            style={[styles.memberCard, { borderBottomColor: theme.border }]}
                            onPress={() => router.push('/member-details')}
                        >
                            <View style={styles.memberLeft}>
                                <View style={[styles.avatar, { backgroundColor: member.color + '20' }]}> 
                                    <Text style={{ color: member.color, fontWeight: 'bold' }}>{member.avatar}</Text>
                                </View>
                                <View>
                                    <Text style={[styles.memberName, { color: theme.textMain }]}>{member.name}</Text>
                                    <Text style={[styles.memberId, { color: theme.textSub }]}>ID: {member.id}</Text>
                                </View>
                            </View>
                            <View style={styles.memberRight}>
                                <Text style={[styles.memberPlan, { color: theme.textSub }]}>{member.plan}</Text>
                                <Text style={[styles.memberStatus, { color: getStatusColor(member.status) }]}> 
                                    {member.status} {member.days && `\n${member.days}`}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={theme.textSub} style={{ marginLeft: 10 }} />
                        </TouchableOpacity>
                    )
                })}
                <View style={{ height: 100 }} />
            </ScrollView>
    <TouchableOpacity style={[styles.fab, { backgroundColor: theme.purple }]} onPress={() => router.push('/add-member')}>
        <Ionicons name="add" size={32} color="white" />
    </TouchableOpacity>

    {/* Bottom Navigation */ }
    <BottomNav />

        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1, marginTop: 10 },
    searchInput: { flex: 1, fontSize: 14 },
    tabsContainer: { paddingHorizontal: 20, marginBottom: 10 },
    tabButton: { paddingVertical: 10, marginRight: 24 },
    tabText: { fontSize: 14 },
    listContainer: { flex: 1, paddingHorizontal: 20 },
    memberCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1 },
    memberLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    avatar: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
    memberName: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
    memberId: { fontSize: 12 },
    memberRight: { alignItems: 'flex-end', justifyContent: 'center' },
    memberPlan: { fontSize: 12, marginBottom: 4 },
    memberStatus: { fontSize: 12, fontWeight: 'bold', textAlign: 'right' },
    fab: { position: 'absolute', bottom: 90, right: 20, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
});