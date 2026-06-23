import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserSupport() {
  const router = useRouter();

  // Premium Dark Theme matching your app
  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', textSub: '#8A9AAB', 
    purple: '#8B5CF6', green: '#10B981', blue: '#3B82F6', orange: '#F59E0B', border: '#1F2937'
  };

  const [expandedFaq, setExpandedFaq] = useState<string | null>('1');

  // FAQs Data
  const FAQS = [
    { id: '1', question: 'How can I freeze my membership?', answer: 'You can freeze your membership for up to 30 days. Please contact the reception or use the WhatsApp option above to request a freeze.' },
    { id: '2', question: 'Are personal trainers included in the plan?', answer: 'Basic plans do not include a personal trainer. However, Premium and Gold plans include 12 PT sessions per month.' },
    { id: '3', question: 'What are the gym timings?', answer: 'The gym is open 24/7 for Premium members. Regular members can access it from 6:00 AM to 11:00 PM.' },
    { id: '4', question: 'How do I change my diet plan?', answer: 'Go to the Diet Plan tab, click on "AI Generated", and enter your new goals to get a fresh diet plan instantly.' },
  ];

  // Contact Handlers
  const handleCall = () => Linking.openURL('tel:+923001234567'); // Gym Reception Number
  const handleWhatsApp = () => Linking.openURL('whatsapp://send?phone=+923001234567&text=Hi, I need some help regarding my gym membership.');
  const handleEmail = () => Linking.openURL('mailto:support@fitpro.com?subject=Gym Support Request');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* 1. Header with Back Button */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Help & Support</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* Intro Text */}
        <View style={{ marginTop: 10, marginBottom: 25 }}>
          <Text style={{ color: theme.textMain, fontSize: 24, fontWeight: 'bold' }}>How can we help you?</Text>
          <Text style={{ color: theme.textSub, fontSize: 14, marginTop: 5 }}>Reach out to our support team for any queries.</Text>
        </View>

        {/* 2. Contact Options Grid */}
        <View style={styles.contactGrid}>
          
          <TouchableOpacity style={[styles.contactCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={handleWhatsApp} activeOpacity={0.8}>
            <View style={[styles.iconBox, { backgroundColor: theme.green + '15' }]}>
              <MaterialCommunityIcons name="whatsapp" size={28} color={theme.green} />
            </View>
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginTop: 12 }}>WhatsApp</Text>
            <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 4 }}>Fastest reply</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.contactCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={handleCall} activeOpacity={0.8}>
            <View style={[styles.iconBox, { backgroundColor: theme.blue + '15' }]}>
              <Ionicons name="call" size={24} color={theme.blue} />
            </View>
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginTop: 12 }}>Call Us</Text>
            <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 4 }}>Mon-Sat, 9am-6pm</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.contactCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={handleEmail} activeOpacity={0.8}>
            <View style={[styles.iconBox, { backgroundColor: theme.orange + '15' }]}>
              <Ionicons name="mail" size={24} color={theme.orange} />
            </View>
            <Text style={{ color: theme.textMain, fontSize: 14, fontWeight: 'bold', marginTop: 12 }}>Email</Text>
            <Text style={{ color: theme.textSub, fontSize: 11, marginTop: 4 }}>Within 24 hours</Text>
          </TouchableOpacity>

        </View>

        {/* 3. FAQs Section */}
        <Text style={[styles.sectionTitle, { color: theme.textSub }]}>Frequently Asked Questions</Text>
        
        <View style={[styles.faqContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          {FAQS.map((faq, index) => {
            const isExpanded = expandedFaq === faq.id;
            
            return (
              <View key={faq.id}>
                <TouchableOpacity 
                  style={styles.faqRow} 
                  onPress={() => setExpandedFaq(isExpanded ? null : faq.id)}
                  activeOpacity={0.7}
                >
                  <Text style={{ color: isExpanded ? theme.purple : theme.textMain, fontSize: 14, fontWeight: 'bold', flex: 1, paddingRight: 15 }}>
                    {faq.question}
                  </Text>
                  <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={20} color={isExpanded ? theme.purple : theme.textSub} />
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.faqAnswer}>
                    <Text style={{ color: theme.textSub, fontSize: 13, lineHeight: 20 }}>
                      {faq.answer}
                    </Text>
                  </View>
                )}

                {/* Divider (hide for last item) */}
                {index !== FAQS.length - 1 && (
                  <View style={[styles.divider, { backgroundColor: theme.border }]} />
                )}
              </View>
            );
          })}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 15 },
  
  contactGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  contactCard: {
    width: '31%',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionTitle: { fontSize: 13, fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 15, marginLeft: 5 },

  faqContainer: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  faqRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
  },
  faqAnswer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    paddingTop: 0,
  },
  divider: {
    height: 1,
    width: '100%',
  }
});
