import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ImageBackground,
  StatusBar,
  SafeAreaView,
  TextInput,
  ToastAndroid,
} from "react-native";

import TopBackground from "../common/TopBackground";

const { width, height } = Dimensions.get("window");

const Otp = ({ navigation }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);
  const [timer, setTimer] = useState(30);
  const [resendVisible, setResendVisible] = useState(false);

  // Timer logic with live countdown
  useEffect(() => {
    if (timer === 0) {
      setResendVisible(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Handle OTP Input
  const handleChange = (text, index) => {
    if (/^[0-9]?$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text && index < 3) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  // Verify OTP
  const handleVerify = () => {
    if (otp.join("").length < 4) {
      ToastAndroid.show("OTP Not Submitted ❌", ToastAndroid.SHORT);
    } else {
      ToastAndroid.show("OTP Verified ✅", ToastAndroid.SHORT);
      navigation.navigate("Home"); // apna route dalna
    }
  };

  // Resend OTP
  const handleResend = () => {
    setOtp(["", "", "", ""]);
    setTimer(30);
    setResendVisible(false);
    ToastAndroid.show("OTP Sent Successfully 📩", ToastAndroid.SHORT);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4E342E" />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Top Background */}
        <TopBackground
          title="Verify Your Number"
          showBack={true}
          onBack={() => navigation.goBack()}
        />

        {/* OTP Section */}
        <View style={styles.otpContainer}>
          <Text style={styles.subtitle}>
            Enter the OTP that we’ve sent through SMS{"\n"}to +111 854 8745
          </Text>

          {/* OTP Inputs */}
          <View style={styles.otpInputs}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                style={styles.otpInput}
                keyboardType="numeric"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
              />
            ))}
          </View>

          {/* Timer & Resend */}
          {!resendVisible ? (
            <Text style={styles.timer}>00:{timer < 10 ? `0${timer}` : timer}</Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendLink}>Resend OTP</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Bottom with Button */}
        <ImageBackground
          source={{ uri: "https://i.ibb.co/7rXKNYj/floral-bg.png" }}
          style={styles.bottomBackground}
          resizeMode="contain"
        >
          <TouchableOpacity style={styles.button} onPress={handleVerify}>
            <Text style={styles.buttonText}>Verify</Text>
          </TouchableOpacity>
        </ImageBackground>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Otp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F2",
  },
  otpContainer: {
    marginTop: 40,
    paddingHorizontal: 30,
    alignItems: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  otpInputs: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F0DFD1",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#4E342E",
    marginHorizontal: 10,
  },
  timer: {
    fontSize: 16,
    color: "#D84315",
    marginBottom: 15,
    fontWeight: "700",
  },
  resendLink: {
    fontSize: 14,
    color: "#A0522D",
    fontWeight: "700",
    textDecorationLine: "underline",
    marginTop: 5,
  },
  bottomBackground: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 40,
    width: width,
    height: height * 0.28,
  },
  button: {
    backgroundColor: "#6B4226",
    paddingVertical: 14,
    paddingHorizontal: width * 0.25,
    borderRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
