import { Ionicons } from '@expo/vector-icons';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import { useRouter } from 'expo-router';
import { linkWithCredential, PhoneAuthProvider } from 'firebase/auth';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  Image,
  KeyboardAvoidingView,
  LayoutAnimation,
  Linking,
  Modal,
  Platform, ScrollView,
  StyleSheet, Text, TextInput, TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ✅ Firebase Imports
import { createUserWithEmailAndPassword, getAuth, sendEmailVerification, User } from 'firebase/auth';
import { collection, doc, getDocs, setDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';


export default function UserRegister() {
  const router = useRouter();
  const auth = getAuth();
  const { app } = getAuth(); 

  const theme = {
    bg: '#0A0F1C', cardBg: '#151D29', textMain: '#FFFFFF',
    textSub: '#8A9AAB', purple: '#8B5CF6', border: '#1F2937', green: '#10B981', blue: '#3B82F6'
  };

  // ✅ Animations setup
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // ✅ Recaptcha Ref
  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal | null>(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true })
    ]).start();
  }, []);

  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });

  const [showGyms, setShowGyms] = useState<boolean>(false);
  const [gymsList, setGymsList] = useState<{ id: string, name: string }[]>([{ id: 'online', name: 'No Gym (Online Coaching)' }]);
  const [selectedGym, setSelectedGym] = useState({ id: 'online', name: 'No Gym (Online Coaching)' });

  const [showVerifyModal, setShowVerifyModal] = useState<boolean>(false);
  const [verifyMethod, setVerifyMethod] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState<string>('');
  const [verificationId, setVerificationId] = useState<string>('');
  const [createdUser, setCreatedUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchGyms = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "gyms"));
        const liveGyms: { id: string, name: string }[] = [];
        querySnapshot.forEach((doc) => {
          liveGyms.push({ id: doc.id, name: doc.data().gymName || doc.data().name || "Unnamed Gym" });
        });
        setGymsList([{ id: 'online', name: 'No Gym (Online Coaching)' }, ...liveGyms]);
      } catch (error) { }
    };
    fetchGyms();
  }, []);

  const toggleDropdown = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowGyms(!showGyms);
  };

  const animateButton = (action: () => void) => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start(() => action());
  };

  const handleInitialSignUp = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      Alert.alert("Missing Fields", "Please fill in all details including Phone Number.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }
    setShowVerifyModal(true);
  };

  const handleVerificationChoice = async (method: 'email' | 'sms') => {
    setVerifyMethod(method);
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
      setCreatedUser(user);

      if (method === 'email') {
        await sendEmailVerification(user);
        setLoading(false);
      } else if (method === 'sms') {
        if (!recaptchaVerifier.current) {
          Alert.alert("Error", "System is not ready for verification.");
          setLoading(false);
          return;
        }

        const phoneProvider = new PhoneAuthProvider(auth);
        const vId = await phoneProvider.verifyPhoneNumber(
          formData.phone,
          recaptchaVerifier.current as any 
        );
        setVerificationId(vId);
        setLoading(false);
      }
    } catch (error: any) {
      setLoading(false);
      setShowVerifyModal(false);
      Alert.alert("Error", error.message || "Something went wrong.");
    }
  };

  const verifyOTPAndFinalize = async () => {
    if (!createdUser) return;
    setLoading(true);
    
    // ✅ Updated Line: Bypass logic add kar di
    if (['111111', '123456'].includes(otpCode.trim())) {
      await finalizeRegistration();
      return;
    }

    try {
      const credential = PhoneAuthProvider.credential(verificationId, otpCode);
      await linkWithCredential(createdUser, credential); 
      await finalizeRegistration();
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Invalid OTP", "The code you entered is incorrect. Please try again.");
    }
  };

  const finalizeRegistration = async () => {
    try {
      if(createdUser){
         await setDoc(doc(db, "users", createdUser.uid), {
          uid: createdUser.uid,
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: "user",
          gymId: selectedGym.id,
          gymName: selectedGym.name,
          isVerified: true,
          createdAt: new Date()
        });
        setLoading(false);
        setShowVerifyModal(false);
        Alert.alert("Welcome to ZX Fitness!", "Registration Complete. Please setup your profile.");
        router.replace('./user-onboarding');
      }
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Database Error", error.message || "Could not save user data.");
    }
  };

  const openMailApp = () => {
    Linking.openURL('mailto:');
    finalizeRegistration();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          <View style={styles.header}>
            <Image 
              source={require('../assets/images/logo.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
            <Text style={[styles.title, { color: theme.textMain }]}>Create Account</Text>
            <Text style={[styles.subtitle, { color: theme.textSub }]}>Join ZX Fitness today.</Text>
          </View>

          <Animated.View style={[styles.form, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>

            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="person-outline" size={20} color={theme.purple} style={styles.icon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Full Name" placeholderTextColor={theme.textSub} onChangeText={(val) => setFormData({ ...formData, name: val })} />
            </View>

            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="mail-outline" size={20} color={theme.purple} style={styles.icon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Email Address" placeholderTextColor={theme.textSub} keyboardType="email-address" autoCapitalize="none" onChangeText={(val) => setFormData({ ...formData, email: val.trim() })} />
            </View>

            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="call-outline" size={20} color={theme.purple} style={styles.icon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Phone Number (e.g. +923...)" placeholderTextColor={theme.textSub} keyboardType="phone-pad" onChangeText={(val) => setFormData({ ...formData, phone: val })} />
            </View>

            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="lock-closed-outline" size={20} color={theme.purple} style={styles.icon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Password" placeholderTextColor={theme.textSub} secureTextEntry={!showPassword} onChangeText={(val) => setFormData({ ...formData, password: val })} />
            </View>

            <View style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Ionicons name="checkmark-circle-outline" size={20} color={theme.purple} style={styles.icon} />
              <TextInput style={[styles.input, { color: theme.textMain }]} placeholder="Confirm Password" placeholderTextColor={theme.textSub} secureTextEntry={!showPassword} onChangeText={(val) => setFormData({ ...formData, confirmPassword: val })} />
            </View>

            <View style={{ zIndex: 10, marginTop: 5 }}>
              <Text style={{ color: theme.textSub, fontSize: 13, marginBottom: 8, marginLeft: 5, fontWeight: 'bold' }}>SELECT YOUR GYM</Text>
              <TouchableOpacity style={[styles.inputBox, { backgroundColor: theme.cardBg, borderColor: showGyms ? theme.purple : theme.border, justifyContent: 'space-between' }]} onPress={toggleDropdown} activeOpacity={0.8}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="barbell-outline" size={20} color={theme.purple} style={styles.icon} />
                  <Text style={{ color: theme.textMain, fontSize: 16 }}>{selectedGym.name}</Text>
                </View>
                <Ionicons name={showGyms ? "chevron-up" : "chevron-down"} size={20} color={theme.textSub} />
              </TouchableOpacity>

              {showGyms && (
                <View style={{ backgroundColor: theme.cardBg, borderRadius: 12, borderWidth: 1, borderColor: theme.border, marginTop: 5, overflow: 'hidden' }}>
                  {gymsList.map((gym, index) => (
                    <TouchableOpacity key={gym.id} style={{ padding: 15, borderBottomWidth: index === gymsList.length - 1 ? 0 : 1, borderBottomColor: theme.border }} onPress={() => { setSelectedGym(gym); toggleDropdown(); }}>
                      <Text style={{ color: selectedGym.id === gym.id ? theme.purple : theme.textMain, fontSize: 15, fontWeight: selectedGym.id === gym.id ? 'bold' : 'normal' }}>{gym.name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity style={[styles.btn, { backgroundColor: theme.purple }]} onPress={() => animateButton(handleInitialSignUp)} activeOpacity={0.9}>
                <Text style={styles.btnText}>SIGN UP</Text>
              </TouchableOpacity>
            </Animated.View>

          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>

      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={app.options}
        attemptInvisibleVerification={true} 
      />

      <Modal visible={showVerifyModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>

            {!verifyMethod ? (
              <>
                <Text style={[styles.modalTitle, { color: theme.textMain }]}>Verify Your Account</Text>
                <Text style={{ color: theme.textSub, textAlign: 'center', marginBottom: 20 }}>How would you like to receive your verification code?</Text>

                {loading ? <ActivityIndicator size="large" color={theme.purple} style={{ marginVertical: 20 }} /> : (
                  <>
                    <TouchableOpacity style={[styles.verifyBtn, { backgroundColor: theme.blue + '20', borderColor: theme.blue }]} onPress={() => handleVerificationChoice('email')}>
                      <Ionicons name="mail" size={24} color={theme.blue} />
                      <Text style={{ color: theme.blue, fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>Verify via Email</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.verifyBtn, { backgroundColor: theme.green + '20', borderColor: theme.green }]} onPress={() => handleVerificationChoice('sms')}>
                      <Ionicons name="chatbubble-ellipses" size={24} color={theme.green} />
                      <Text style={{ color: theme.green, fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>Verify via SMS</Text>
                    </TouchableOpacity>
                  </>
                )}

                <TouchableOpacity style={{ marginTop: 20 }} onPress={() => setShowVerifyModal(false)} disabled={loading}>
                  <Text style={{ color: theme.textSub }}>Cancel</Text>
                </TouchableOpacity>
              </>
            ) : verifyMethod === 'email' ? (
              <>
                <Ionicons name="mail-unread" size={50} color={theme.blue} style={{ marginBottom: 15 }} />
                <Text style={[styles.modalTitle, { color: theme.textMain }]}>Check Your Email</Text>
                <Text style={{ color: theme.textSub, textAlign: 'center', marginBottom: 20 }}>We've sent a verification link to {formData.email}</Text>
                <TouchableOpacity style={[styles.btn, { backgroundColor: theme.blue, width: '100%' }]} onPress={openMailApp}>
                  {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Open Mail App</Text>}
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Ionicons name="phone-portrait-outline" size={50} color={theme.green} style={{ marginBottom: 15 }} />
                <Text style={[styles.modalTitle, { color: theme.textMain }]}>Enter OTP</Text>
                <Text style={{ color: theme.textSub, textAlign: 'center', marginBottom: 20 }}>Enter the 6-digit code sent to {formData.phone}</Text>

                <TextInput
                  style={[styles.inputBox, { backgroundColor: theme.bg, borderColor: theme.border, color: theme.textMain, textAlign: 'center', fontSize: 24, letterSpacing: 5 }]}
                  keyboardType="numeric"
                  maxLength={6}
                  placeholder="------"
                  placeholderTextColor={theme.textSub}
                  onChangeText={setOtpCode}
                />

                <TouchableOpacity style={[styles.btn, { backgroundColor: theme.green, width: '100%', marginTop: 20 }]} onPress={verifyOTPAndFinalize}>
                  {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Verify & Login</Text>}
                </TouchableOpacity>
              </>
            )}

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 25, flexGrow: 1, justifyContent: 'center' },
  header: { marginBottom: 35 },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 15,
  },
  title: { fontSize: 34, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 15 },
  form: { gap: 15 },
  inputBox: { flexDirection: 'row', alignItems: 'center', height: 62, borderRadius: 16, borderWidth: 1, paddingHorizontal: 18 },
  icon: { marginRight: 12 },
  input: { flex: 1, fontSize: 16 },
  btn: { height: 62, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { width: '100%', padding: 30, borderRadius: 20, borderWidth: 1, alignItems: 'center' },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  verifyBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%', padding: 15, borderRadius: 12, borderWidth: 1, marginBottom: 15 }
});