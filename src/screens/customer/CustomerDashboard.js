import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

const CustomerDashboard = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to Betta Fish Store!</Text>
        <Text style={styles.welcomeText}>
          Hello, {user?.name}!
        </Text>
      </View>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => navigation.navigate('Cart')}
      >
        <Text style={styles.menuText}>View Cart</Text>
        <Text style={styles.menuSubtext}>Check your items</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Actions</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Catalog')}
        >
          <Text style={styles.menuText}>Browse Products</Text>
          <Text style={styles.menuSubtext}>Explore our fish and supplies</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={styles.menuText}>View Cart</Text>
          <Text style={styles.menuSubtext}>Check your items</Text>
        </TouchableOpacity>

        {/* Updated "My Orders" button */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('OrderTracking')}
        >
          <Text style={styles.menuText}>My Orders</Text>
          <Text style={styles.menuSubtext}>Track your purchases</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Featured Products</Text>
        <Text style={styles.featuredText}>
          Check out our latest betta fish and aquarium supplies in the catalog!
        </Text>

        <TouchableOpacity
          style={styles.featuredButton}
          onPress={() => navigation.navigate('Catalog')}
        >
          <Text style={styles.featuredButtonText}>Explore Catalog</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => navigation.navigate('FishCareGuide')}
      >
        <Text style={styles.menuText}>Fish Care Guide</Text>
        <Text style={styles.menuSubtext}>Learn fish care tips</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', marginBottom: 8 },
  welcomeText: { fontSize: 18, color: '#7f8c8d' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, color: '#2c3e50' },
  menuItem: { padding: 16, backgroundColor: '#f8f9fa', borderRadius: 8, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#3498db' },
  menuText: { fontSize: 16, fontWeight: '600', color: '#2c3e50', marginBottom: 4 },
  menuSubtext: { fontSize: 14, color: '#7f8c8d' },
  featuredText: { fontSize: 16, color: '#7f8c8d', marginBottom: 16, lineHeight: 22 },
  featuredButton: { backgroundColor: '#27ae60', padding: 16, borderRadius: 8, alignItems: 'center' },
  featuredButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },
  logoutButton: { backgroundColor: '#e74c3c', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  logoutButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default CustomerDashboard;
