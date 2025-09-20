// component/common/TopBackground.js
import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');

const TopBackground = ({ title, showBack = false, onBack }) => {
  return (
    <View style={styles.container}>
      {/* Dark background */}
      <View style={styles.topFill} />

      {/* Wave layer */}
      <Svg
        height="120"
        width={width}
        viewBox="0 0 1440 320"
        style={styles.wave}
      >
        <Path
          fill="#6D4C41" // second layer color
          d="M0,96L60,106.7C120,117,240,139,360,154.7C480,171,600,181,720,160C840,139,960,85,1080,85.3C1200,85,1320,139,1380,165.3L1440,192L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
        />
      </Svg>

      {/* Back button */}
      {showBack && (
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backArrow}>{'<'}</Text>
        </TouchableOpacity>
      )}

      {/* Title */}
      {title && <Text style={styles.title}>{title}</Text>}
    </View>
  );
};

export default TopBackground;

const styles = StyleSheet.create({
  container: {
    height: 230,
    backgroundColor: '#5D4037', // top dark color
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  topFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#5D4037',
  },
  wave: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  backButton: {
    position: 'absolute',
    top: 25,
    left: 20,
    padding: 8,
  },
  backArrow: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '600',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginTop: 40,
    textAlign: 'center',
  },
});
