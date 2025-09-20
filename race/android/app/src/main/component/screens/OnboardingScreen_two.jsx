// OnboardingScreen_two.js
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Dimensions,
  Image,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const { width, height } = Dimensions.get('window');

const OnboardingScreen_two = ({
  nextScreen = 'Home',
  imageSource = require('../../../../../assest/images/black-coffee.jpg'),
  navigation
}) => {

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    // Animation for fade-in and slide-up
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4e342e" />



      {/* Image */}
      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY }] }}>
        <Image source={imageSource} style={styles.cupImage} />
      </Animated.View>

      {/* Heading and Subtext */}
      <View style={styles.textContainer}>
        <Text style={styles.heading}>Personalize Your Experience</Text>
        <Text style={styles.subText}>
          Set your preferences and favorite drinks to get tailored recommendations and offers just for you.
        </Text>
      </View>

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        <View style={[styles.dot]} />
        <View style={[styles.dot, styles.activeDot]}/>
        <View style={styles.dot} />
      </View>

      {/* Next Button (Arrow) */}
      <TouchableOpacity style={styles.nextButton} onPress={() => navigation.navigate('onboard_three')}>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4e342e', // Coffee-like color
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
  },
  skipText: {
    color: '#ffffffcc',
    fontSize: 14,
    fontWeight: '500',
  },
  cupImage: {
   width: wp("50%"),
      height: wp("50%"),
      borderRadius: wp("25%"),
      marginBottom: hp("4%"),
      borderWidth: 3,
      borderColor: "#fff",
  },
  textContainer: {
    alignItems: 'center',
    marginHorizontal: 30,
    marginBottom: 40,
  },
  heading: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
  },
  subText: {
    fontSize: 16,
    color: '#e0e0e0',
    textAlign: 'center',
    lineHeight: 22,
  },
  pagination: {
    flexDirection: 'row',
    marginTop: 40,
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d7ccc8',
    marginHorizontal: 4,
    opacity: 0.4,
  },
  activeDot: {
    opacity: 1,
  },
  nextButton: {
    marginTop: 20,
    backgroundColor: '#efebe9',
    padding: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
  },
  arrow: {
    fontSize: 20,
    color: '#4e342e',
    fontWeight: 'bold',
  },
});

export default OnboardingScreen_two;
