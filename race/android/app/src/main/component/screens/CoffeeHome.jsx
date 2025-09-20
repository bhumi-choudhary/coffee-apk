import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient'; // 👈 use expo-linear-gradient or react-native-linear-gradient

const { width } = Dimensions.get('window');

const icons = {
  notification: require('../../../../../assest/images/notification.png'),
  search: require('../../../../../assest/images/search.png'),
  hotCoffee: require('../../../../../assest/images/hot-coffee.jpg'),
  coldCoffee: require('../../../../../assest/images/cold-coffee.png'),
  drinks: require('../../../../../assest/images/drinks.png'),
  snacks: require('../../../../../assest/images/snacks.png'),
  add: require('../../../../../assest/images/add.png'),
  home: require('../../../../../assest/images/home.png'),
  cart: require('../../../../../assest/images/cart.png'),
  user: require('../../../../../assest/images/user.png'),
};

const CoffeeHome = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#6b4226" />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.subGreeting}>Find your coffee today</Text>
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => navigation.navigate('notify')}
          >
            <Image source={icons.notification} style={styles.iconStyle} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Search */}
          <View style={styles.searchContainer}>
            <Image source={icons.search} style={styles.smallIcon} />
            <TextInput
              placeholder="Search your coffee..."
              placeholderTextColor="#aaa"
              style={styles.searchInput}
              onFocus={() => navigation.navigate('Search')} // 👈 Navigate on focus
            />
          </View>

          {/* Categories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Menu</Text>
            <View style={styles.categoryRow}>
              {[
                { name: 'Hot Coffee', icon: icons.hotCoffee },
                { name: 'Cold Coffee', icon: icons.coldCoffee },
                { name: 'Drinks', icon: icons.drinks },
                { name: 'Snacks', icon: icons.snacks },
              ].map((item, index) => (
                <View style={styles.categoryCard} key={index}>
                  <Image source={item.icon} style={styles.categoryIcon} />
                  <Text style={styles.categoryText}>{item.name}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Special Offer */}
          <View style={styles.offerCard}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
              }}
              style={styles.offerImage}
            />
            <View style={styles.offerContent}>
              <Text style={styles.offerText}>☕ Today’s Special Offer</Text>
              <LinearGradient
                colors={['#6b4226', '#8e5c3a']}
                style={styles.buyBtn}
              >
                <Text style={styles.buyText}>Buy Now</Text>
              </LinearGradient>
            </View>
          </View>

          {/* Best Seller */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Best Seller</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[
                {
                  name: 'Cappuccino',
                  desc: 'Espresso, steamed milk, milk foam',
                  price: '$30.00',
                  img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348',
                },
                {
                  name: 'Americano',
                  desc: 'Espresso, hot water, rich & bold',
                  price: '$25.00',
                  img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
                },
                {
                  name: 'Mocha',
                  desc: 'Espresso, chocolate, whipped cream',
                  price: '$35.00',
                  img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
                },
              ].map((item, index) => (
                <View style={styles.productCard} key={index}>
                  <Image
                    source={{ uri: item.img }}
                    style={styles.productImage}
                  />
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productDesc}>{item.desc}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.productPrice}>{item.price}</Text>
                    <TouchableOpacity style={styles.addBtn}>
                      <Image source={icons.add} style={styles.smallIconWhite} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity>
            <Image source={icons.home} style={styles.bottomIcon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={icons.cart} style={styles.bottomIcon2} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={icons.user} style={styles.bottomIcon1} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CoffeeHome;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#6b4226',
  },
  container: {
    flex: 1,
    backgroundColor: '#fdfaf6',
  },
  header: {
    backgroundColor: '#6b4226',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  greeting: {
    color: '#fff',
    fontSize: width * 0.05,
    fontWeight: 'bold',
  },
  subGreeting: {
    color: '#e6d5c3',
    fontSize: width * 0.035,
    marginTop: 3,
  },
  notifBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 10,
  },
  iconStyle: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  smallIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  smallIconWhite: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2e6e1',
    margin: 20,
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  searchInput: {
    marginLeft: 10,
    fontSize: width * 0.04,
    flex: 1,
    color: '#333',
  },
  section: {
    marginVertical: 10,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: width * 0.045,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.2,
    height: width * 0.23,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  categoryText: {
    marginTop: 8,
    fontSize: width * 0.032,
    color: '#6b4226',
    fontWeight: '500',
    textAlign: 'center',
  },
  offerCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  },
  offerImage: {
    width: '100%',
    height: width * 0.45,
  },
  offerContent: {
    padding: 15,
  },
  offerText: {
    fontSize: width * 0.045,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  buyBtn: {
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 25,
    alignSelf: 'flex-start',
  },
  buyText: {
    color: '#fff',
    fontSize: width * 0.04,
    fontWeight: '600',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    marginBottom: 10,
    width: width * 0.55,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  productImage: {
    width: '100%',
    height: width * 0.3,
    borderRadius: 15,
    marginBottom: 10,
  },
  productName: {
    fontSize: width * 0.04,
    fontWeight: 'bold',
    color: '#333',
  },
  productDesc: {
    fontSize: width * 0.03,
    color: '#777',
    marginVertical: 5,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: width * 0.04,
    fontWeight: 'bold',
    color: '#6b4226',
  },
  addBtn: {
    backgroundColor: '#6b4226',
    padding: 7,
    borderRadius: 50,
  },
  bottomNav: {
    backgroundColor: '#6b4226',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 14,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 8,
  },
  bottomIcon: {
    width: 40,
    height: 35,
    tintColor: '#fff',
    resizeMode: 'contain',
  },
  bottomIcon1: {
    width: 40,
    height: 37,
    resizeMode: 'contain',
  },
  bottomIcon2: {
    width: 50,
    height: 40,
    tintColor: '#fff',
    resizeMode: 'contain',
  },
});
