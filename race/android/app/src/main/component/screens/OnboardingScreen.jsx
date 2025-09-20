import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated, // 👈 import Animated
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const OnboardingScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(0.8)).current; // start small
  const fadeAnim = useRef(new Animated.Value(0)).current; // start invisible

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Coffee Image - Circular with Smooth Animation */}
      <Animated.Image
        source={require("../../../../../assest/images/coffee-img-1.png")}
        style={[
          styles.image,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
        resizeMode="cover"
      />

      {/* Title */}
      <Animated.Text style={[styles.title, { opacity: fadeAnim }]}>
        Welcome to Coffee Buzz!
      </Animated.Text>

      {/* Subtitle */}
      <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>
        Discover your favorite coffee blends and more. {"\n"}
        Let's get started on your coffee journey.
      </Animated.Text>

      {/* Pagination Dots */}
      <Animated.View style={[styles.dotsContainer, { opacity: fadeAnim }]}>
        <View style={[styles.dot, { opacity: 1 }]} />
        <View style={[styles.dot, { opacity: 0.3 }]} />
        <View style={[styles.dot, { opacity: 0.3 }]} />
      </Animated.View>

      {/* Next Button */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate("onboard_two")}
        >
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4B2E2A",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: wp("6%"),
  },
  image: {
    width: wp("50%"),
    height: wp("50%"),
    borderRadius: wp("25%"),
    marginBottom: hp("4%"),
    borderWidth: 3,
    borderColor: "#fff",
  },
  title: {
    fontSize: wp("6%"),
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: hp("2%"),
  },
  subtitle: {
    fontSize: wp("4%"),
    color: "#eee",
    textAlign: "center",
    marginBottom: hp("5%"),
    lineHeight: hp("3%"),
  },
  dotsContainer: {
    flexDirection: "row",
    marginBottom: hp("6%"),
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    marginHorizontal: 5,
  },
  nextBtn: {
    backgroundColor: "#fff",
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: wp("6%"),
    alignItems: "center",
    justifyContent: "center",
  },
  arrow: {
    fontSize: wp("7%"),
    color: "#4B2E2A",
    fontWeight: "bold",
  },
});
