import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ImageBackground,
  Dimensions,
  ToastAndroid, // 👈 import
} from 'react-native';
import TopBackground from '../common/TopBackground';

const { height, width } = Dimensions.get('window');

const Register = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const handleNext = () => {
    if (!fullName.trim() || !phone.trim()) {
      ToastAndroid.show("Please fill the form", ToastAndroid.SHORT);
      return;
    }

    if (phone.length < 10) {
      ToastAndroid.show("Enter valid mobile number", ToastAndroid.SHORT);
      return;
    }

    ToastAndroid.show("Mobile Number Registered!", ToastAndroid.SHORT);

    setTimeout(() => {
      navigation.navigate('Otp');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Top Background */}
        <View>
          <TopBackground title="Welcome!" />
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.heading}>What's Your Mobile Number?</Text>

          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
          />

          <TextInput
            placeholder="Phone No."
            keyboardType="numeric"
            placeholderTextColor="#999"
            style={styles.input}
            value={phone}
            onChangeText={(text) => {
              const cleaned = text.replace(/[^0-9]/g, '');
              if (cleaned.length <= 10) {
                setPhone(cleaned);
              }
            }}
            maxLength={10} // 👈 max 10 digits
          />
        </View>

        {/* Bottom Section */}
        <ImageBackground
          source={{ uri: 'https://i.ibb.co/7rXKNYj/floral-bg.png' }}
          style={styles.bottomBackground}
          resizeMode="contain"
        >
          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </ImageBackground>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F2' },
  formContainer: { marginTop: 35, paddingHorizontal: 28 },
  heading: {
    fontSize: 20, fontWeight: '700', textAlign: 'center',
    marginBottom: 30, color: '#4A2F1B',
  },
  input: {
    backgroundColor: '#F5EDE6',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginBottom: 18,
    fontSize: 15,
    color: '#333',
  },
  bottomBackground: {
    flex: 1, alignItems: 'center', justifyContent: 'flex-end',
    paddingBottom: 50, width: width, height: height * 0.28,
  },
  button: {
    backgroundColor: '#6B4226',
    paddingVertical: 14,
    paddingHorizontal: 110,
    borderRadius: 30,
    elevation: 5,
  },
  buttonText: {
    color: '#fff', fontSize: 17, fontWeight: '700', letterSpacing: 1,
  },
});
