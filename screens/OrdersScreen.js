// src/screens/OrdersScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const vendorId = await AsyncStorage.getItem('vendorId');

      if (!vendorId) {
        console.warn('⚠️ No vendorId found in AsyncStorage');
        setOrders([]);
        return;
      }

      const res = await axios.get(`https://knightdigihub.onrender.com/api/orders/vendor/${vendorId}`);
      console.log('📦 Vendor Orders Response:', res.data);

      setOrders(res.data?.orders || []);
    } catch (error) {
      console.error('❌ Error fetching vendor orders', error);
      setOrders([]);
    }
  };

  const openDetails = (order) => {
    setSelectedOrder(order);
    setModalVisible(true);
  };

const renderItem = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.rowBetween}>
      <Text style={styles.orderId}>Order #{item?._id}</Text>
      <Text style={styles.date}>
        {item?.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
      </Text>
    </View>
    <Text style={styles.product}>
      🛍️ {item?.products?.[0]?.name || 'No products'}
    </Text>
    <Text style={styles.status}>Status: {item?.orderStatus || 'N/A'}</Text>

    <TouchableOpacity style={styles.viewBtn} onPress={() => openDetails(item)}>
      <Text style={styles.viewBtnText}>View Details</Text>
    </TouchableOpacity>
  </View>
);


  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Orders</Text>

      {orders.length > 0 ? (
        <FlatList
          data={orders}
          keyExtractor={(item, index) => item?._id || index.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      ) : (
        <View style={styles.emptyBox}>
          <Feather name="package" size={50} color="#9ca3af" />
          <Text style={{ color: '#6b7280', marginTop: 10 }}>No orders yet</Text>
        </View>
      )}

      {/* Order Details Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              {selectedOrder && (
                <>
                  <Text style={styles.modalHeading}>
                    Order #{selectedOrder?._id}
                  </Text>

<Text style={styles.sectionTitle}>📦 Products:</Text>
{(selectedOrder?.products || []).map((product, index) => (
  <Text key={index} style={styles.detailText}>
    {product?.name || 'Unknown'} x {product?.quantity || 0} — ₹{product?.price || 0}
  </Text>
))}

<Text style={styles.sectionTitle}>👤 Customer:</Text>
<Text style={styles.detailText}>{selectedOrder?.customer?.name || 'N/A'}</Text>
<Text style={styles.detailText}>{selectedOrder?.customer?.email || 'N/A'}</Text>
<Text style={styles.detailText}>{selectedOrder?.customer?.phone || 'N/A'}</Text>
<Text style={styles.detailText}>
  {selectedOrder?.customer?.address?.street || ''}{' '}
  {selectedOrder?.customer?.address?.city || ''}{' '}
  {selectedOrder?.customer?.address?.state || ''} - 
  {selectedOrder?.customer?.address?.postalCode || ''}
</Text>

<Text style={styles.sectionTitle}>💳 Payment:</Text>
<Text style={styles.detailText}>
  Method: {selectedOrder?.paymentInfo?.method || 'N/A'}
</Text>
<Text style={styles.detailText}>
  Amount Paid: ₹{selectedOrder?.paymentInfo?.amountPaid || 0}
</Text>
<Text style={styles.detailText}>
  Status: {selectedOrder?.paymentInfo?.paymentStatus || 'N/A'}
</Text>

                </>
              )}

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 14, elevation: 2 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  orderId: { fontSize: 14, fontWeight: '600' },
  date: { fontSize: 12, color: '#6b7280' },
  product: { fontSize: 16, fontWeight: '500', marginTop: 6 },
  status: { fontSize: 14, color: '#374151', marginTop: 4 },
  viewBtn: { backgroundColor: '#2563eb', paddingVertical: 8, borderRadius: 6, marginTop: 10 },
  viewBtnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', borderRadius: 10, padding: 16, maxHeight: '80%' },
  modalHeading: { fontSize: 20, fontWeight: 'bold', marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 4 },
  detailText: { fontSize: 14, color: '#374151' },
  closeBtn: { backgroundColor: '#ef4444', paddingVertical: 10, borderRadius: 6, marginTop: 20 },
  closeBtnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});
