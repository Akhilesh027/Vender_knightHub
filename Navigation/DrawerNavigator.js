// src/navigation/DrawerNavigator.js
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import CustomDrawerContent from '../components/CustomDrawerContent';
import DashboardScreen from '../screens/Index';
import ProductsScreen from '../screens/ProductsScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SupportScreen from '../screens/SupportScreen';
import AuthScreen from '../screens/AuthScreen';
import SubscriptionScreen from "../screens/SubscriptionScreen.js";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => (
  <Drawer.Navigator
    initialRouteName="Dashboard"
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    screenOptions={{
      headerStyle: { backgroundColor: "#2563eb" },
      headerTintColor: "#fff",
      drawerActiveTintColor: "#2563eb",
      drawerLabelStyle: { fontSize: 15 },
    }}
  >
    <Drawer.Screen name="Dashboard" component={DashboardScreen} />
    <Drawer.Screen name="Products" component={ProductsScreen} />
    <Drawer.Screen name="Orders" component={OrdersScreen} />
    <Drawer.Screen name="Profile" component={ProfileScreen} />
    <Drawer.Screen name="Support" component={SupportScreen} />
    <Drawer.Screen name="Subscription" component={SubscriptionScreen} />
    <Drawer.Screen name="Auth" component={AuthScreen} />
  </Drawer.Navigator>
);

export default DrawerNavigator;
