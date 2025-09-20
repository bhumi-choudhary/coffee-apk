import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

const NotificationDetails = ({ navigation, route }) => {
  // Dummy notification data (replace with route.params)
  const notification = route?.params?.notification || {
    title: '☕ Coffee Offer Just for You!',
    date: '19 Sep 2025',
    description:
      'Get 50% off on all cappuccinos today! Visit your nearest store and enjoy a hot coffee at half the price. This offer is valid till midnight, don’t miss it!',
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Gradient Header */}
      <LinearGradient colors={['#6b4226', '#6b4226']} style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification</Text>
      </LinearGradient>

      {/* Body */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>{notification.title}</Text>
          <Text style={styles.date}>📅 {notification.date}</Text>
          <View style={styles.separator} />
          <Text style={styles.description}>{notification.description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfd',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('3%'), // Adjust the header height
    paddingHorizontal: wp('4%'),
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
    justifyContent: 'center',
  },
  backBtn: {
    position: 'absolute',
    left: wp('4%'),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 50,
    padding: wp('2%'),
    marginTop: 20,
  },
  backArrow: {
    fontSize: wp('6%'),
    color: '#fff',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: wp('5%'),
    marginTop: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  contentContainer: {
    padding: wp('7%'),
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: wp('6%'),
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 4,

    // extra beauty
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)', // soft border
    marginVertical: 10,
    marginHorizontal: 5,

    // subtle 3D look
    shadowColor: '#6B4226',
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },

  title: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: '#333',
    marginBottom: hp('1%'),
  },
  date: {
    fontSize: wp('3.5%'),
    color: '#777',
    marginBottom: hp('2%'),
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: hp('2%'),
  },
  description: {
    fontSize: wp('4%'),
    lineHeight: hp('3%'),
    color: '#444',
  },
});
