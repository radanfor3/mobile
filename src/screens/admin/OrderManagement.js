import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
  ScrollView
} from 'react-native';
import { ordersAPI } from '../../services/api';

const OrderManagement = ({ route, navigation }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getAllOrders();
      console.log('Orders loaded:', response.data);
      setOrders(response.data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      Alert.alert('Error', 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await ordersAPI.updateOrderStatus(orderId, newStatus);
      
      if (response.data.success) {
        Alert.alert(
          'Success', 
          response.data.message || `Order status updated to ${newStatus}`
        );
        loadOrders();
        setModalVisible(false);
      } else {
        Alert.alert('Error', response.data.error);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update order status');
    }
  };

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f39c12';
      case 'Approved': return '#3498db';
      case 'Delivered': return '#27ae60';
      case 'Cancelled': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const formatPrice = (price) => {
    if (!price && price !== 0) return '₱0.00';
    const num = parseFloat(price);
    return isNaN(num) ? '₱0.00' : `₱${num.toFixed(2)}`;
  };

  const renderOrderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => {
        setSelectedOrder(item);
        setModalVisible(true);
      }}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id}</Text>
        <Text style={styles.orderDate}>{formatDate(item.created_at)}</Text>
      </View>
      
      <View style={styles.orderBody}>
        <View style={styles.orderInfo}>
          <Text style={styles.customerName}>{item.customer_name}</Text>
          <Text style={styles.customerEmail}>{item.customer_email}</Text>
          
          {/* FIXED: Show total quantity instead of item count */}
          <Text style={styles.orderItems}>
            Total items: {item.total_quantity || item.item_count || 0}
            {item.total_quantity !== item.item_count && ` (${item.item_count || 0} unique products)`}
          </Text>
        </View>
        
        <View style={styles.orderRight}>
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
        <Text style={styles.loadingText}>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Status Filter */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterTitle}>Filter by Status:</Text>
        <View style={styles.filterButtons}>
          {['all', 'Pending', 'Approved', 'Delivered', 'Cancelled'].map(status => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterButton,
                statusFilter === status && styles.filterButtonActive
              ]}
              onPress={() => setStatusFilter(status)}
            >
              <Text style={[
                styles.filterButtonText,
                statusFilter === status && styles.filterButtonTextActive
              ]}>
                {status === 'all' ? 'All Orders' : status}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Orders Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>
          {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''} found
        </Text>
        <TouchableOpacity onPress={loadOrders}>
          <Text style={styles.refreshText}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        renderItem={renderOrderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No orders found</Text>
            <Text style={styles.emptySubtext}>
              {statusFilter !== 'all' ? `No ${statusFilter.toLowerCase()} orders` : 'No orders yet'}
            </Text>
          </View>
        }
      />

      {/* Order Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedOrder && (
              <>
                <Text style={styles.modalTitle}>Order #{selectedOrder.id}</Text>
                
                <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
                  <View style={styles.modalSection}>
                    <Text style={styles.modalLabel}>Customer Information:</Text>
                    <Text style={styles.modalText}>{selectedOrder.customer_name}</Text>
                    <Text style={styles.modalText}>{selectedOrder.customer_email}</Text>
                    <Text style={styles.modalText}>{selectedOrder.customer_phone}</Text>
                  </View>

                  <View style={styles.modalSection}>
                    <Text style={styles.modalLabel}>Shipping Address:</Text>
                    <Text style={styles.modalText}>{selectedOrder.shipping_address}</Text>
                  </View>

                  <View style={styles.modalSection}>
                    <Text style={styles.modalLabel}>Order Details:</Text>
                    <Text style={styles.modalText}>Date: {formatDate(selectedOrder.created_at)}</Text>
                    <Text style={styles.modalText}>Total: {formatPrice(selectedOrder.total_amount)}</Text>
                    <Text style={styles.modalText}>
                      Items: {selectedOrder.total_quantity || selectedOrder.item_count || 0} total items
                      {selectedOrder.total_quantity !== selectedOrder.item_count && 
                       ` (${selectedOrder.item_count || 0} unique products)`}
                    </Text>
                  </View>

                  {/* Order Items with Quantities */}
                  {selectedOrder.items && selectedOrder.items.length > 0 && (
                    <View style={styles.modalSection}>
                      <Text style={styles.modalLabel}>Order Items:</Text>
                      {selectedOrder.items.map((item, index) => (
                        <View key={index} style={styles.itemCard}>
                          <View style={styles.itemInfo}>
                            <Text style={styles.itemName}>{item.product_name}</Text>
                            <Text style={styles.itemDetails}>
                              {formatPrice(item.product_price)} × {item.quantity || 1}
                            </Text>
                          </View>
                          <Text style={styles.itemTotal}>
                            {formatPrice((item.product_price || 0) * (item.quantity || 1))}
                          </Text>
                        </View>
                      ))}
                      
                      {/* Order Summary */}
                      <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                          <Text style={styles.summaryLabel}>Subtotal:</Text>
                          <Text style={styles.summaryValue}>{formatPrice(selectedOrder.total_amount)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                          <Text style={styles.summaryLabel}>Shipping:</Text>
                          <Text style={styles.summaryValue}>₱0.00</Text>
                        </View>
                        <View style={[styles.summaryRow, styles.totalRow]}>
                          <Text style={styles.totalLabel}>Total:</Text>
                          <Text style={styles.totalValue}>{formatPrice(selectedOrder.total_amount)}</Text>
                        </View>
                      </View>
                    </View>
                  )}

                  <View style={styles.modalSection}>
                    <Text style={styles.modalLabel}>Current Status:</Text>
                    <View style={[styles.statusBadgeLarge, { backgroundColor: getStatusColor(selectedOrder.status) }]}>
                      <Text style={styles.statusText}>{selectedOrder.status}</Text>
                    </View>
                  </View>

                  <View style={styles.modalSection}>
                    <Text style={styles.modalLabel}>Update Status:</Text>
                    <View style={styles.statusButtons}>
                      {['Pending', 'Approved', 'Delivered', 'Cancelled'].map(status => (
                        <TouchableOpacity
                          key={status}
                          style={[
                            styles.statusButton,
                            selectedOrder.status === status && { backgroundColor: getStatusColor(status) }
                          ]}
                          onPress={() => updateOrderStatus(selectedOrder.id, status)}
                        >
                          <Text style={[
                            styles.statusButtonText,
                            selectedOrder.status === status && styles.statusButtonTextActive
                          ]}>
                            {status}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </ScrollView>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#7f8c8d',
  },
  filterContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#2c3e50',
  },
  filterButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#3498db',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
  },
  filterButtonTextActive: {
    color: 'white',
    fontWeight: '600',
  },
  countContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  countText: {
    fontSize: 14,
    color: '#666',
  },
  refreshText: {
    color: '#3498db',
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  orderId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  orderDate: {
    fontSize: 12,
    color: '#95a5a6',
  },
  orderBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderInfo: {
    flex: 1,
    marginRight: 12,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  customerEmail: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
  },
  orderItems: {
    fontSize: 14,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  orderRight: {
    alignItems: 'flex-end',
    minWidth: 100,
  },
  orderTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    minWidth: 80,
    alignItems: 'center',
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#95a5a6',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bdc3c7',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxHeight: '85%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
    textAlign: 'center',
  },
  modalScroll: {
    maxHeight: 500,
  },
  modalSection: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  modalText: {
    fontSize: 15,
    color: '#6c757d',
    marginBottom: 6,
    lineHeight: 20,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  itemDetails: {
    fontSize: 13,
    color: '#6c757d',
  },
  itemTotal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginTop: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#6c757d',
  },
  summaryValue: {
    fontSize: 15,
    color: '#6c757d',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    paddingTop: 12,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  statusBadgeLarge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  statusButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  statusButton: {
    flex: 1,
    minWidth: 80,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  statusButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  statusButtonTextActive: {
    color: 'white',
  },
  closeButton: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#3498db',
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default OrderManagement;