import React from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { CartProvider } from "./src/context/CartContext";

// Screens
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import CustomerDashboard from "./src/screens/customer/CustomerDashboard";
import AdminDashboard from "./src/screens/admin/AdminDashboard";
import CatalogScreen from "./src/screens/customer/CatalogScreen";
import ProductDetailScreen from "./src/screens/customer/ProductDetailScreen";
import CartScreen from "./src/screens/customer/CartScreen";
import CheckoutScreen from "./src/screens/customer/CheckoutScreen";
import OrderConfirmationScreen from "./src/screens/customer/OrderConfirmationScreen";
import ProductManagement from "./src/screens/admin/ProductManagement";
import OrderManagement from "./src/screens/admin/OrderManagement";
import OrderTrackingScreen from "./src/screens/customer/OrderTrackingScreen";
import OrderDetailScreen from "./src/screens/customer/OrderDetailScreen";
import FishCareGuide from "./src/screens/customer/FishCareGuide";


const Stack = createNativeStackNavigator();

// Admin Stack
const AdminStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="AdminDashboard"
      component={AdminDashboard}
      options={{ title: "Admin Dashboard" }}
    />
    <Stack.Screen
      name="ProductManagement"
      component={ProductManagement}
      options={{ title: "Product Management" }}
    />
    <Stack.Screen
      name="OrderManagement"
      component={OrderManagement}
      options={{ title: "Order Management" }}
    />
  </Stack.Navigator>
);

// Customer Stack
const CustomerStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="CustomerDashboard"
      component={CustomerDashboard}
      options={{ title: "Fish Store" }}
    />
    <Stack.Screen
      name="Catalog"
      component={CatalogScreen}
      options={{ title: "Products Catalog" }}
    />
    <Stack.Screen
      name="ProductDetail"
      component={ProductDetailScreen}
      options={{ title: "Product Details" }}
    />
    <Stack.Screen
      name="Cart"
      component={CartScreen}
      options={{ title: "Shopping Cart" }}
    />
    <Stack.Screen
      name="Checkout"
      component={CheckoutScreen}
      options={{ title: "Checkout" }}
    />
    <Stack.Screen
      name="OrderConfirmation"
      component={OrderConfirmationScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="OrderTracking"
      component={OrderTrackingScreen}
      options={{ title: 'My Orders' }}
    />
    <Stack.Screen
      name="OrderDetail"
      component={OrderDetailScreen}
      options={{ title: 'Order Details' }}
    />
    <Stack.Screen
      name="FishCareGuide"
      component={FishCareGuide}
      options={{ title: 'Fish Care Guide' }}
    />
  </Stack.Navigator>

);

// Main App Navigator
const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        user.role === "admin" ? (
          <Stack.Screen name="AdminApp" component={AdminStack} />
        ) : (
          <Stack.Screen name="CustomerApp" component={CustomerStack} />
        )
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

// App Entry
export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}
