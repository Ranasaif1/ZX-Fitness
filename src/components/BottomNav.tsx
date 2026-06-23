import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BottomNav() {
  const router = useRouter();
  
  // Dashboard wala dark theme
  const theme = { bg: '#0A0F1C', purple: '#8B5CF6', textSub: '#8A9AAB' };

  return (
    <View style={[styles.footer, { backgroundColor: theme.bg }]}>
      
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/dashboard')}>
        <Ionicons name="grid" size={24} color={theme.textSub} />
        <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 4 }}>Dashboard</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/members')}>
        <Ionicons name="people" size={24} color={theme.textSub} />
        <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 4 }}>Members</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/plans')}>
        <MaterialCommunityIcons name="clipboard-text" size={24} color={theme.textSub} />
        <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 4 }}>Plans</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/workouts')}>
        <MaterialCommunityIcons name="dumbbell" size={24} color={theme.textSub} />
        <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 4 }}>Workouts</Text>
      </TouchableOpacity>

      {/* Yeh More ka button More page par le jayega */}
      <TouchableOpacity style={styles.navItem} onPress={() => router.push('/more')}>
        <Ionicons name="ellipsis-horizontal" size={24} color={theme.textSub} />
        <Text style={{ color: theme.textSub, fontSize: 10, marginTop: 4 }}>More</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  footer: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    paddingVertical: 12, 
    borderTopWidth: 1, 
    borderTopColor: '#151D29' 
  },
  navItem: { alignItems: 'center' }
});