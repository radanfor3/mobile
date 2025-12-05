import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { ordersAPI } from '../../services/api';

// Helper function to safely format prices
const formatPrice = (price) => {
  if (!price && price !== 0) return '₱0.00';
  const num = parseFloat(price);
  return isNaN(num) ? '₱0.00' : `₱${num.toFixed(2)}`;
};

const OrderTrackingScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadUserOrders();
    }
  }, [user]);

  const loadUserOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getUserOrders(user.id);
      console.log('Orders loaded:', response.data);
      setOrders(response.data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      Alert.alert('Error', 'Failed to load your orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f39c12';
      case 'Approved': return '#3498db';
      case 'Delivered': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderOrderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id}</Text>
        <Text style={styles.orderDate}>{formatDate(item.created_at)}</Text>
      </View>
      
      <View style={styles.orderBody}>
        <View style={styles.orderInfo}>
          <Text style={styles.orderCustomer}>{item.customer_name}</Text>
          <Text style={styles.orderItems}>{item.item_count || 0} item(s)</Text>
          <Text style={styles.orderAddress} numberOfLines={1}>
            📍 {item.shipping_address}
          </Text>
        </View>
        
        <View style={styles.orderRight}>
          {/* Updated price display using formatPrice */}
          <Text style={styles.orderTotal}>{formatPrice(item.total_amount)}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Loading your orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
        <Text style={styles.subtitle}>Track your purchases</Text>
      </View>

      {/* Orders Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>
          {orders.length} order{orders.length !== 1 ? 's' : ''}
        </Text>
        <TouchableOpacity onPress={loadUserOrders}>
          <Text style={styles.refreshText}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Orders List */}
      <FlatList
        data={orders}
        renderItem={renderOrderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyText}>
              You haven't placed any orders yet. Browse our products and make your first purchase!
            </Text>
            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => navigation.navigate('Catalog')}
            >
              <Text style={styles.shopButtonText}>Browse Products</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

// --- Styles remain unchanged ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#7f8c8d' },
  header: { backgroundColor: 'white', padding: 20, borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#6c757d' },
  countContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  countText: { fontSize: 14, color: '#6c757d', fontWeight: '500' },
  refreshText: { color: '#3498db', fontSize: 14, fontWeight: '600' },
  list: { padding: 16 },
  orderCard: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f8f9fa' },
  orderId: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  orderDate: { fontSize: 12, color: '#95a5a6' },
  orderBody: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  orderInfo: { flex: 1, marginRight: 12 },
  orderCustomer: { fontSize: 14, fontWeight: '600', color: '#2c3e50', marginBottom: 4 },
  orderItems: { fontSize: 13, color: '#6c757d', marginBottom: 4 },
  orderAddress: { fontSize: 12, color: '#95a5a6', fontStyle: 'italic' },
  orderRight: { alignItems: 'flex-end' },
  orderTotal: { fontSize: 18, fontWeight: 'bold', color: '#27ae60', marginBottom: 8 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, minWidth: 80, alignItems: 'center' },
  statusText: { color: 'white', fontSize: 12, fontWeight: '600' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40, marginTop: 40 },
  emptyIcon: { fontSize: 60, marginBottom: 20, opacity: 0.5 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50', marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#6c757d', textAlign: 'center', lineHeight: 22, marginBottom: 30 },
  shopButton: { backgroundColor: '#3498db', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 8 },
  shopButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },
});

export default OrderTrackingScreen;
