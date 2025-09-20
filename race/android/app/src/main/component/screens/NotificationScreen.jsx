import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from "react-native";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { RectButton } from "react-native-gesture-handler";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const notificationsData = [
  {
    id: "1",
    title: "Order Updates",
    message: "Your coffee is ready for pickup",
    time: "20m ago",
    icon: require("../../../../../assest/images/notification.png"),
  },
  {
    id: "2",
    title: "Your Order is Ready!",
    message: "Your Iced Latte is ready for pickup at the nearest store.",
    time: "20m ago",
    icon: require("../../../../../assest/images/notification.png"),
  },
  {
    id: "3",
    title: "Promotions and Offers",
    message: "20% off on your next coffee",
    time: "20m ago",
    icon: require("../../../../../assest/images/notification.png"),
  },
  {
    id: "4",
    title: "Flash Sale! 15% Off",
    message: "Enjoy 15% off all drinks today only. Don’t miss out!",
    time: "20m ago",
    icon: require("../../../../../assest/images/notification.png"),
  },
  {
    id: "5",
    title: "New Arrival: Cappuccino",
    message: "Try our new Hazelnut Cappuccino, available for a limited time.",
    time: "20m ago",
    icon: require("../../../../../assest/images/notification.png"),
  },
];

const NotificationScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(notificationsData);

  // delete function
  const handleDelete = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  // Right swipe UI (Delete button)
  const renderRightActions = (progress, dragX, item) => {
    return (
      <RectButton
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </RectButton>
    );
  };

  const renderItem = ({ item }) => (
    <Swipeable
      renderRightActions={(progress, dragX) =>
        renderRightActions(progress, dragX, item)
      }
    >
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => navigation.navigate("single-notify")}
      >
        <Image source={item.icon} style={styles.icon} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.message}>{item.message}</Text>
        </View>
        <Text style={styles.time}>{item.time}</Text>
      </TouchableOpacity>
    </Swipeable>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require("../../../../../assest/images/back.png")}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: wp("8%") }} />
      </View>

      {/* List */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: hp("4%") }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF6F2",
  },
  header: {
    backgroundColor: "#6b4226",
    paddingVertical: hp("4%"),
    paddingHorizontal: wp("5%"),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomLeftRadius: wp("6%"),
    borderBottomRightRadius: wp("6%"),
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  backIcon: {
    width: wp("6%"),
    height: wp("6%"),
    tintColor: "#fff",
    resizeMode: "contain",
  },
  headerTitle: {
    fontSize: wp("5%"),
    fontWeight: "700",
    color: "#fff",
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    marginHorizontal: wp("4%"),
    marginTop: hp("2%"),
    padding: wp("4%"),
    borderRadius: wp("4%"),
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  icon: {
    width: wp("8%"),
    height: wp("9%"),
    tintColor: "#8B5E3C",
    marginRight: wp("4%"),
    resizeMode: "contain",
  },
  title: {
    fontSize: wp("4%"),
    fontWeight: "700",
    color: "#2C2C2C",
  },
  message: {
    fontSize: wp("3.5%"),
    color: "#5A5A5A",
    marginTop: hp("0.5%"),
  },
  time: {
    fontSize: wp("3%"),
    color: "#9A9A9A",
    marginLeft: wp("2%"),
    alignSelf: "flex-start",
  },
  deleteButton: {
    backgroundColor: "#D9534F",
    justifyContent: "center",
    alignItems: "center",
    width: wp("20%"),
    marginTop: hp("2%"),
    marginRight: wp("4%"),
    borderRadius: wp("4%"),
  },
  deleteText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: wp("3.8%"),
  },
});

export default NotificationScreen;
