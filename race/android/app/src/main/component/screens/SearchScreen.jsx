import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const coffeeData = [
  { id: '1', name: 'Cappuccino', desc: 'Espresso, steamed milk, milk foam, optional sugar', price: '$30.00', image: require('../../../../../assest/images/cappuccino.png') },
  { id: '2', name: 'Espresso', desc: 'Espresso, steamed milk, milk foam, optional sugar', price: '$29.05', image: require('../../../../../assest/images/espresso.png') },
  { id: '3', name: 'Latte', desc: 'Espresso, steamed milk, milk foam, optional sugar', price: '$25.52', image: require('../../../../../assest/images/latte.png') },
  { id: '4', name: 'Americano', desc: 'Espresso, steamed milk, milk foam, optional sugar', price: '$30.00', image: require('../../../../../assest/images/americano.png') },
];

const initialHistory = [
  'Caramel Macchiato with Vanilla',
  'Hazelnut Cappuccino with Whipped Cream',
  'Almond Latte with Cinnamon',
  'Peppermint Mocha with Espresso',
];

export default function SearchScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [history, setHistory] = useState(initialHistory);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredCoffee = coffeeData.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSearch = () => {
    if (!search) return;

    if (!history.includes(search)) {
      setHistory([search, ...history]);
    }

    setLoading(true);
    setSearched(false);

    // simulate API/search delay
    setTimeout(() => {
      setSearched(true);
      setLoading(false);
    }, 1200);
  };

  const handleClearHistory = () => setHistory([]);

  const handleHistoryClick = (item) => {
    setSearch(item);
    handleSearch();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back + Search */}
      <View style={styles.header}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack && navigation.goBack()}>
          <View style={styles.backIconWrapper}>
            <Image
              source={require('../../../../../assest/images/back.png')}
              style={styles.backIcon}
            />
          </View>
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search best item for you"
            placeholderTextColor="#000"
            value={search}
            onChangeText={text => {
              setSearch(text);
              setSearched(false);
            }}
            onSubmitEditing={handleSearch}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearIcon}>×</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Search History */}
      {history.length > 0 && !search && !searched && !loading && (
        <View style={styles.historyContainer}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Search History</Text>
            <TouchableOpacity onPress={handleClearHistory}>
              <Text style={styles.clearAll}>Clear all</Text>
            </TouchableOpacity>
          </View>

          {history.map((item, index) => (
            <TouchableOpacity key={index} style={styles.historyItem} onPress={() => handleHistoryClick(item)}>
              <Image
                source={require('../../../../../assest/images/coffee-img-1.png')}
                style={styles.historyIcon}
              />
              <Text style={styles.historyText}>{item}</Text>
              <Text style={styles.clearSingle}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Loading State */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6b4226" />
          <Text style={{ marginTop: 10, color: '#6b4226' }}>Searching...</Text>
        </View>
      )}

      {/* Coffee Results */}
      {searched && !loading && (
        filteredCoffee.length > 0 ? (
          <FlatList
            data={filteredCoffee}
            keyExtractor={item => item.id}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={item.image} style={styles.cardImage} />
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
                <Text style={styles.cardPrice}>{item.price}</Text>
                <TouchableOpacity style={styles.addButton}>
                  <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No data found</Text>
          </View>
        )
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#a7928a71' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  backButton: { marginRight: 10 },
  backIconWrapper: {
    backgroundColor: '#6b4226',
    borderRadius: 25,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: { width: 18, height: 18, tintColor: '#fff', resizeMode: 'contain' },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    backgroundColor: '#e9dad19c',
    height: 45,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#000' },
  clearIcon: { fontSize: 18, fontWeight: 'bold', color: '#555', marginLeft: 8 },

  historyContainer: { marginHorizontal: 15, marginBottom: 10 },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  historyTitle: { fontWeight: 'bold', fontSize: 15 },
  clearAll: { color: 'gray', fontSize: 13 },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  historyIcon: { width: 20, height: 20, marginRight: 8, resizeMode: 'contain' },
  historyText: { flex: 1, fontSize: 14 },
  clearSingle: { color: 'gray', fontSize: 16, paddingHorizontal: 5 },

  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noDataContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noDataText: { fontSize: 16, color: 'gray' },

  listContent: { paddingHorizontal: 10 },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 7,
    borderRadius: 18,
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  cardImage: { width: '100%', height: width * 0.25, borderRadius: 12, marginBottom: 10, resizeMode: 'contain' },
  cardTitle: { fontWeight: 'bold', fontSize: 15 },
  cardDesc: { fontSize: 12, color: 'gray', marginBottom: 5 },
  cardPrice: { fontWeight: 'bold', fontSize: 14, marginBottom: 5 },
  addButton: {
    backgroundColor: '#000',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  addButtonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
});
