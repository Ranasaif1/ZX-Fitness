import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hamare naye components import kar rahe hain
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function Plans() {
    const router = useRouter();

    // Updated Dashboard wala exact premium theme
    const theme = {
        bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
        textSub: '#8A9AAB', purple: '#8B5CF6', blue: '#3B82F6',
        green: '#10B981', orange: '#F59E0B', pink: '#EC4899',
        border: '#1F2937'
    };

    const PLANS_DATA = [
        {
            id: '1',
            name: 'Premium Plan',
            duration: '3 Months',
            activeMembers: 512,
            price: '₹6,999',
            status: 'Active',
            icon: 'crown',
            color: theme.purple
        },
        {
            id: '2',
            name: 'Standard Plan',
            duration: '1 Month',
            activeMembers: 356,
            price: '₹4,999',
            status: 'Active',
            icon: 'card-account-details-outline',
            color: theme.blue
        },
        {
            id: '3',
            name: 'Basic Plan',
            duration: '1 Month',
            activeMembers: 119,
            price: '₹2,999',
            status: 'Active',
            icon: 'dumbbell',
            color: theme.green
        }
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
            
            {/* 1. Universal Top Header */}
            <Header />

            {/* 2. Page Specific Sub-Header */}
            <View style={styles.subHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
                        <Ionicons name="arrow-back" size={24} color={theme.textMain} />
                    </TouchableOpacity>
                    <Text style={[styles.pageTitle, { color: theme.textMain }]}>Gym Plans</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity style={{ marginRight: 15 }}>
                        <Ionicons name="search" size={22} color={theme.textMain} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="add-circle" size={26} color={theme.purple} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* 3. Main Content ScrollView */}
            <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

                {PLANS_DATA.map((plan) => (
                    <TouchableOpacity key={plan.id} style={[styles.planCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                        <View style={styles.planCardLeft}>
                            <View style={[styles.iconBox, { backgroundColor: plan.color + '15' }]}>
                                <MaterialCommunityIcons name={plan.icon as any} size={26} color={plan.color} />
                            </View>
                            <View style={styles.planDetails}>
                                <Text style={[styles.planName, { color: theme.textMain }]}>{plan.name}</Text>
                                <Text style={[styles.planSub, { color: theme.textSub }]}>Duration: {plan.duration}</Text>
                                <Text style={[styles.planSub, { color: theme.textSub }]}>Active Members: {plan.activeMembers}</Text>
                            </View>
                        </View>

                        <View style={styles.planCardRight}>
                            <View style={styles.priceRow}>
                                <Text style={[styles.planPrice, { color: theme.textMain }]}>{plan.price}</Text>
                                <Ionicons name="chevron-forward" size={16} color={theme.textSub} style={{ marginTop: 2, marginLeft: 4 }} />
                            </View>
                            <Text style={[styles.planStatus, { color: theme.green }]}>● {plan.status}</Text>
                        </View>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={[styles.addPlanBtn, { borderColor: theme.border }]}>
                    <Ionicons name="add" size={20} color={theme.textSub} style={{ marginRight: 8 }} />
                    <Text style={[styles.addPlanText, { color: theme.textSub }]}>Create New Plan</Text>
                </TouchableOpacity>

            </ScrollView>

            {/* 4. Universal Bottom Navigation */}
            <BottomNav />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 15 },
    pageTitle: { fontSize: 20, fontWeight: 'bold' },
    
    scroll: { flex: 1, paddingHorizontal: 20 },

    planCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
    planCardLeft: { flexDirection: 'row', flex: 1, alignItems: 'center' },
    iconBox: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
    
    planDetails: { justifyContent: 'center', flex: 1 },
    planName: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
    planSub: { fontSize: 12, marginBottom: 2 },

    planCardRight: { alignItems: 'flex-end', justifyContent: 'center' },
    priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
    planPrice: { fontSize: 18, fontWeight: 'bold' },
    planStatus: { fontSize: 11, fontWeight: 'bold' },

    addPlanBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderRadius: 16, borderWidth: 1, borderStyle: 'dashed', marginTop: 5, marginBottom: 30 },
    addPlanText: { fontSize: 14, fontWeight: '500' }
});