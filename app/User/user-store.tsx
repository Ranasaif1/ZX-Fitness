import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Humare naye custom components
import UserBottomNav from '../../src/components/UserBottomNav';
import UserHeader from '../../src/components/UserHeader';

export default function UserStore() {
  const router = useRouter();
  
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<{ id: string, name: string, price: number, qty: number }[]>([]);

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    orange: '#F59E0B', blue: '#3B82F6', border: '#1F2937'
  };

  const CATEGORIES = ['All', 'Proteins', 'Pre-Workout', 'Beverages', 'Accessories'];

  // Dummy Product Data
  const PRODUCTS = [
    { id: '1', name: 'Optimum Nutrition Whey', category: 'Proteins', price: 7500, icon: 'nutrition', color: theme.orange },
    { id: '2', name: 'C4 Pre-Workout', category: 'Pre-Workout', price: 3200, icon: 'flash', color: theme.purple },
    { id: '3', name: 'Mineral Water (1L)', category: 'Beverages', price: 50, icon: 'water', color: theme.blue },
    { id: '4', name: 'Energy Drink', category: 'Beverages', price: 150, icon: 'battery-charging', color: theme.orange },
    { id: '5', name: 'Gym Shaker Bottle', category: 'Accessories', price: 400, icon: 'flask', color: theme.green },
    { id: '6', name: 'MuscleTech Creatine', category: 'Proteins', price: 2800, icon: 'fitness', color: theme.purple },
  ];

  // Filter Products
  const filteredProducts = PRODUCTS.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Cart Logic
  const addToCart = (product: any) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { id: product.id, name: product.name, price: product.price, qty: 1 }]);
    }
  };

  const cartTotalAmount = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const cartTotalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header (Right icon ko notification rakha hai kyunke store par pehle hi hain) */}
      <UserHeader title="Gym Store" rightIcon="notification" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: cartTotalItems > 0 ? 160 : 120 }}>
        
        {/* Delivery / Pickup Banner */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 5 }}>
          <Ionicons name="location" size={16} color={theme.purple} />
          <Text style={{ color: theme.textSub, fontSize: 13, marginLeft: 6 }}>Pickup at <Text style={{ color: theme.textMain, fontWeight: 'bold' }}>Main Reception</Text></Text>
        </View>

        {/* 2. Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: theme.textMain }]}
            placeholder="Search supplements, gear..."
            placeholderTextColor={theme.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* 3. Categories Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 25 }}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity 
              key={cat} 
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.catChip, 
                activeCategory === cat ? { backgroundColor: theme.purple, borderColor: theme.purple } : { backgroundColor: theme.cardBg, borderColor: theme.border }
              ]}
            >
              <Text style={{ color: activeCategory === cat ? '#FFF' : theme.textSub, fontSize: 13, fontWeight: 'bold' }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 4. Products Grid */}
        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <View key={product.id} style={[styles.productCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              
              <View style={[styles.productImage, { backgroundColor: theme.bg }]}>
                <Ionicons name={product.icon as any} size={40} color={product.color} />
              </View>
              
              <View style={{ padding: 12 }}>
                <Text style={{ color: theme.textSub, fontSize: 10, fontWeight: 'bold', marginBottom: 4 }}>{product.category.toUpperCase()}</Text>
                <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginBottom: 8, height: 40 }} numberOfLines={2}>{product.name}</Text>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ color: theme.green, fontSize: 15, fontWeight: 'bold' }}>₹{product.price}</Text>
                  
                  <TouchableOpacity 
                    style={[styles.addBtn, { backgroundColor: theme.purple }]}
                    onPress={() => addToCart(product)}
                  >
                    <Ionicons name="add" size={18} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </View>

            </View>
          ))}

          {filteredProducts.length === 0 && (
            <View style={{ width: '100%', alignItems: 'center', marginTop: 40 }}>
              <Ionicons name="cart-outline" size={48} color={theme.textSub} style={{ marginBottom: 10 }} />
              <Text style={{ color: theme.textSub }}>No products found.</Text>
            </View>
          )}
        </View>

      </ScrollView>

      {/* 5. Floating Checkout Bar (Appears only when items are added) */}
      {cartTotalItems > 0 && (
        <View style={[styles.checkoutBar, { backgroundColor: theme.purple }]}>
          <View>
            <Text style={{ color: '#E5E7EB', fontSize: 12, fontWeight: '600' }}>{cartTotalItems} Items in Cart</Text>
            <Text style={{ color: '#FFF', fontSize: 20, fontWeight: 'bold' }}>₹{cartTotalAmount}</Text>
          </View>
          <TouchableOpacity style={[styles.checkoutBtn, { backgroundColor: '#FFF' }]}>
            <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 15, marginRight: 6 }}>Checkout</Text>
            <Ionicons name="arrow-forward-circle" size={20} color={theme.purple} />
          </TouchableOpacity>
        </View>
      )}

      {/* 6. Main Navigation Footer */}
      <UserBottomNav />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 50, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  searchInput: { flex: 1, fontSize: 14 },

  catChip: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, borderWidth: 1, marginRight: 10 },

  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  productCard: { width: '48%', borderRadius: 16, borderWidth: 1, marginBottom: 15, overflow: 'hidden' },
  productImage: { height: 110, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1F2937' },
  addBtn: { width: 34, height: 34, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },

  // Checkout bar footer navigation ke theek upar float karegi
  checkoutBar: { 
    position: 'absolute', 
    bottom: 95, 
    left: 20, 
    right: 20, 
    borderRadius: 16, 
    padding: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    elevation: 10, 
    shadowColor: '#8B5CF6', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.5, 
    shadowRadius: 10 
  },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 }
});