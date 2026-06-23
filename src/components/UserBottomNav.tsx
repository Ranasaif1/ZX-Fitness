import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function UserBottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  // Premium Dark Theme matching the user app
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', purple: '#8B5CF6', 
    textSub: '#8A9AAB', border: '#1F2937', textMain: '#FFFFFF'
  };

  // 🔥 Yahan humne saare pages ke exact routes (links) daal diye hain
  const navItems = [
    { name: 'Home', route: './user-dashboard', icon: 'home', type: 'ionicon' },
    { name: 'Workouts', route: './user-workouts', icon: 'dumbbell', type: 'material' },
    { name: 'Diet', route: './user-diet', icon: 'food-apple', type: 'material' },
    { name: 'Schedule', route: './user-schedules', icon: 'calendar', type: 'ionicon' },
    { name: 'More', route: './user-more', icon: 'grid', type: 'ionicon' },
  ];

  return (
    <View style={styles.container}>
      <View style={[styles.navBar, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
        
        {navItems.map((item) => {
          // Check if current page is active
          const isActive = pathname === item.route;
          const color = isActive ? theme.purple : theme.textSub;

          return (
            <TouchableOpacity 
              key={item.name} 
              style={styles.navItem} 
              activeOpacity={0.7}
              onPress={() => {
                // Agar user pehle se us page par nahi hai, tabhi route change karo
                if (!isActive) {
                  router.replace(item.route as any);
                }
              }}
            >
              {/* Icon Box with Active Background */}
              <View style={[styles.iconContainer, isActive && { backgroundColor: theme.purple + '20' }]}>
                {item.type === 'ionicon' ? (
                  <Ionicons 
                    name={isActive ? item.icon as any : `${item.icon}-outline` as any} 
                    size={22} 
                    color={color} 
                  />
                ) : (
                  <MaterialCommunityIcons 
                    name={item.icon as any} 
                    size={24} 
                    color={color} 
                  />
                )}
              </View>

              {/* Tab Name */}
              <Text style={[styles.navText, { color, fontWeight: isActive ? 'bold' : '500' }]}>
                {item.name}
              </Text>

              {/* Small Glowing Dot for Active Tab */}
              {isActive && <View style={[styles.activeDot, { backgroundColor: theme.purple }]} />}
              
            </TouchableOpacity>
          );
        })}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20, 
    width: '100%',
    paddingHorizontal: 15,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 25, 
    borderWidth: 1,
    elevation: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 32,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  navText: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    position: 'absolute',
    bottom: -8,
  }
});