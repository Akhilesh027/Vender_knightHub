// src/screens/PaymentsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';

const withdrawals = [
  { id: '1', amount: 2500, status: 'Completed', date: '2025-08-03' },
  { id: '2', amount: 1500, status: 'Pending', date: '2025-08-02' },
  { id: '3', amount: 3200, status: 'Completed', date: '2025-07-28' },
];

export default function PaymentsScreen() {
  const [withdrawData, setWithdrawData] = useState(withdrawals);

  const handleWithdraw = () => {
    Alert.alert('Withdrawal Requested', 'Your withdrawal request has been sent.');
    // Add logic to call backend API
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.rowBetween}>
        <Text style={styles.amount}>₹{item.amount}</Text>
        <Text
          style={[
            styles.status,
            {
              color:
                item.status === 'Completed'
                  ? '#16a34a'
                  : item.status === 'Pending'
                  ? '#f59e0b'
                  : '#6b7280',
            },
          ]}
        >
          {item.status}
        </Text>
      </View>
      <Text style={styles.date}>Requested on: {item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Payments</Text>

      {/* Earnings Summary */}
      <View style={styles.summaryBox}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryTitle}>Total Earned</Text>
          <Text style={styles.summaryValue}>₹12,500</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryTitle}>Withdrawable</Text>
          <Text style={styles.summaryValue}>₹3,200</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryTitle}>Pending</Text>
          <Text style={styles.summaryValue}>₹1,500</Text>
        </View>
      </View>

      {/* Withdraw History */}
      <Text style={styles.sectionTitle}>Withdrawal History</Text>
      <FlatList
        data={withdrawData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Withdraw Button */}
      <TouchableOpacity onPress={handleWithdraw} style={styles.button}>
        <Text style={styles.buttonText}>Request Withdrawal</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  summaryBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    marginBottom: 20,
  },
  summaryItem: {
    marginBottom: 14,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#111827',
  },
  itemCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
  },
  date: {
    fontSize: 13,
    color: '#6b7280',
  },
  button: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 30,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
