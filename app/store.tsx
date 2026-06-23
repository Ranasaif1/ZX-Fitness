import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Universal components
import BottomNav from '../src/components/BottomNav';
import Header from '../src/components/Header';

export default function SupplementStore() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<{ id: string, name: string, price: number, qty: number }[]>([]);

  // Premium Dark Theme
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', green: '#10B981',
    orange: '#F59E0B', border: '#1F2937'
  };

  const CATEGORIES = ['All', 'Proteins', 'Pre-Workout', 'Beverages', 'Accessories'];

  // Dummy Product Data
  const PRODUCTS = [
    { id: '1', name: 'Optimum Nutrition Whey', category: 'Proteins', price: 7500, stock: 12, icon: 'nutrition' },
    { id: '2', name: 'C4 Pre-Workout', category: 'Pre-Workout', price: 3200, stock: 5, icon: 'flash' },
    { id: '3', name: 'Mineral Water (1L)', category: 'Beverages', price: 50, stock: 45, icon: 'water' },
    { id: '4', name: 'Energy Drink', category: 'Beverages', price: 150, stock: 20, icon: 'battery-charging' },
    { id: '5', name: 'Gym Shaker Bottle', category: 'Accessories', price: 400, stock: 15, icon: 'flask' },
    { id: '6', name: 'MuscleTech Creatine', category: 'Proteins', price: 2800, stock: 8, icon: 'fitness' },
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
      
      <Header />

      {/* Page Header */}
      <View style={styles.subHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color={theme.textMain} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.pageTitle, { color: theme.textMain }]}>Supplement Store</Text>
            <Text style={{ color: theme.purple, fontSize: 13, marginTop: 2, fontWeight: 'bold' }}>Point of Sale (POS)</Text>
          </View>
        </View>
        
        {/* Quick Stats */}
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ color: theme.textSub, fontSize: 11 }}>Today's Sales</Text>
          <Text style={{ color: theme.green, fontSize: 16, fontWeight: 'bold' }}>₹4,550</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 150 }}>
        
        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textSub} style={{ marginRight: 10 }} />
          <TextInput
            style={[styles.searchInput, { color: theme.textMain }]}
            placeholder="Search products..."
            placeholderTextColor={theme.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories Horizontal Scroll */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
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

        {/* Products Grid */}
        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <TouchableOpacity 
              key={product.id} 
              style={[styles.productCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => addToCart(product)}
              activeOpacity={0.7}
            >
              {/* Product Image / Icon Placeholder */}
              <View style={[styles.productImage, { backgroundColor: theme.bg }]}>
                <Ionicons name={product.icon as any} size={40} color={theme.purple} />
              </View>
              
              <View style={{ padding: 12 }}>
                <Text style={{ color: theme.textSub, fontSize: 10, fontWeight: 'bold', marginBottom: 4 }}>{product.category.toUpperCase()}</Text>
                <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginBottom: 8 }} numberOfLines={2}>{product.name}</Text>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ color: theme.green, fontSize: 16, fontWeight: 'bold' }}>₹{product.price}</Text>
                  
                  {/* Small '+' Button */}
                  <View style={[styles.addBtn, { backgroundColor: theme.purple }]}>
                    <Ionicons name="add" size={16} color="#FFF" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      {/* Floating Checkout Bar (Only visible if items are in cart) */}
      {cartTotalItems > 0 && (
        <View style={[styles.checkoutBar, { backgroundColor: theme.purple }]}>
          <View>
            <Text style={{ color: '#E5E7EB', fontSize: 12, fontWeight: '600' }}>{cartTotalItems} Items in Cart</Text>
            <Text style={{ color: '#FFF', fontSize: 20, fontWeight: 'bold' }}>₹{cartTotalAmount}</Text>
          </View>
          <TouchableOpacity style={[styles.checkoutBtn, { backgroundColor: '#FFF' }]}>
            <Text style={{ color: theme.purple, fontWeight: 'bold', fontSize: 15, marginRight: 6 }}>Checkout</Text>
            <Ionicons name="arrow-forward" size={18} color={theme.purple} />
          </TouchableOpacity>
        </View>
      )}

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 15, paddingTop: 10 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1, marginBottom: 15 },
  searchInput: { flex: 1, fontSize: 14 },

  catChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 10 },

  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  productCard: { width: '48%', borderRadius: 16, borderWidth: 1, marginBottom: 15, overflow: 'hidden' },
  productImage: { height: 100, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1F2937' },
  addBtn: { width: 26, height: 26, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },

  checkoutBar: { position: 'absolute', bottom: 90, left: 20, right: 20, borderRadius: 16, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 10, shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 10 },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 }
});