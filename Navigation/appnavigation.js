import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

// Screens
import Index from "../screens/Index";
import ProductsScreen from "../screens/ProductsScreen";
import OrdersScreen from "../screens/OrdersScreen";
import PaymentsScreen from "../screens/PaymentsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SupportScreen from "../screens/SupportScreen";
import AddProductScreen from "../screens/AddProductScreen";
import EditProductScreen from "../screens/EditProductScreen";
import SubscriptionScreen from "../screens/SubscriptionScreen.js";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function CustomDrawerContent({ navigation, setIsLoggedIn }) {
  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <View style={styles.drawerContainer}>
      {/* Drawer Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Vendor Dashboard</Text>
        <Text style={styles.headerSubtitle}>v2.0.1</Text>
      </View>

      {/* Navigation Items */}
      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => navigation.navigate("Index")}
        >
          <Text style={styles.drawerText}>Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => navigation.navigate("Products")}
        >
          <Text style={styles.drawerText}>Products</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => navigation.navigate("Orders")}
        >
          <Text style={styles.drawerText}>Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => navigation.navigate("Profile")}
        >
          <Text style={styles.drawerText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => navigation.navigate("Support")}
        >
          <Text style={styles.drawerText}>Support</Text>
        </TouchableOpacity>
         <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => navigation.navigate("Subscription")}
        >
          <Text style={styles.drawerText}>Subscription</Text>
        </TouchableOpacity>
      </View>

      {/* Footer with Logout */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Drawer Navigator
function DrawerNavigator({ setIsLoggedIn }) {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#2563eb" },
        headerTintColor: "#fff",
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} setIsLoggedIn={setIsLoggedIn} />}
    >
      <Drawer.Screen name="Index" component={Index} />
      <Drawer.Screen name="Products" component={ProductsScreen} />
      <Drawer.Screen name="Orders" component={OrdersScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
          <Drawer.Screen name="Subscription" component={SubscriptionScreen} />

      <Drawer.Screen name="Support" component={SupportScreen} />
    </Drawer.Navigator>
  );
}

// Main Navigation
export default function AppNavigation({ setIsLoggedIn }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DrawerHome">
        {(props) => <DrawerNavigator {...props} setIsLoggedIn={setIsLoggedIn} />}
      </Stack.Screen>
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="Index" component={Index} />
      <Stack.Screen name="Subscription" component={SubscriptionScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#1e3a8a', // Dark blue background
  },
  headerContainer: {
    padding: 20,
    backgroundColor: '#2563eb', // Brighter blue header
    borderBottomWidth: 1,
    borderBottomColor: '#93c5fd',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#dbeafe',
    opacity: 0.8,
  },
  menuContainer: {
    flex: 1,
    paddingTop: 10,
  },
  drawerItem: {
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#2d4a8c', // Slightly lighter border
  },
  drawerText: {
    fontSize: 16,
    color: 'white',
    marginLeft: 10,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#2d4a8c',
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});