import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const SplashScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={require('../../../../../assest/images/coffee_bg.png')}
        style={styles.background}
        resizeMode="cover"
      />

      {/* Center Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../../../assest/images/coffee-buzz.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Arrow Button */}
        <TouchableOpacity
          style={styles.arrowButton}
          onPress={() => navigation.navigate('onboard')}
        >
          <Text style={styles.arrowText}>Next</Text>
          <Image
            source={require('../../../../../assest/images/arrow.png')} // 👈 apna arrow image path do
            style={styles.arrowImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff', // halki coffee cream color
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    position: 'absolute',
    width: width,
    height: height,
    opacity: 0.2,
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.6,
    height: height * 0.3,
    marginBottom: 40, // button ke liye space
  },
  arrowButton: {
    flexDirection: 'row', // 👈 text + image side by side
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B4226',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },

  arrowText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    marginRight: 8, // 👈 thoda gap text aur image me
  },

  arrowImage: {
    width: 20,
    height: 20,
    tintColor: '#fff', // white arrow
  },
});

export default SplashScreen;
