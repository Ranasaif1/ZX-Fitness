import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserTerms() {
  const router = useRouter();

  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF', 
    textSub: '#8A9AAB', purple: '#8B5CF6', border: '#1F2937'
  };

  const Section = ({ title, content }: { title: string, content: string }) => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: theme.purple }]}>{title}</Text>
      <Text style={[styles.content, { color: theme.textSub }]}>{content}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
          <Ionicons name="arrow-back" size={24} color={theme.textMain} />
        </TouchableOpacity>
        <Text style={{ color: theme.textMain, fontSize: 20, fontWeight: 'bold', marginLeft: 15 }}>Terms & Conditions</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.lastUpdated, { color: theme.textSub }]}>Last updated: June 19, 2026</Text>
        
        <Section 
          title="1. Acceptance of Terms" 
          content="By accessing or using the FitPro app, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our service." 
        />
        
        <Section 
          title="2. Membership Usage" 
          content="Your membership is personal and non-transferable. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account." 
        />
        
        <Section 
          title="3. Health & Safety" 
          content="The fitness programs provided by FitPro are for informational purposes. Consult a physician before starting any exercise program. FitPro is not liable for any injuries sustained during usage." 
        />
        
        <Section 
          title="4. Payments & Cancellation" 
          content="Membership fees are charged in advance. Cancellations must be requested at least 7 days before the next billing cycle. Refunds are processed according to our refund policy." 
        />
        
        <Section 
          title="5. Data Privacy" 
          content="We respect your privacy. We collect data such as weight, height, and activity levels to personalize your experience. Your data is encrypted and will not be shared with third parties without consent." 
        />

        <View style={styles.footer}>
          <Text style={{ color: theme.textSub, textAlign: 'center', fontSize: 12 }}>
            © 2026 FitPro by Zarvix Digital. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 20 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 50 },
  lastUpdated: { fontSize: 12, marginBottom: 20, fontStyle: 'italic' },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  content: { fontSize: 14, lineHeight: 22 },
  footer: { marginTop: 30, borderTopWidth: 1, borderTopColor: '#1F2937', paddingTop: 20 }
});