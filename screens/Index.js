import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardScreen({ vendorId }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, [vendorId]); // refetch when vendorId changes

  const fetchDashboardStats = async () => {
    try {
            const vendorId = await AsyncStorage.getItem('vendorId');

      const url = vendorId
        ? `https://knightdigihub.onrender.com/api/vender/dashboard?vendorId=${vendorId}`
        : 'https://knightdigihub.onrender.com/api/vender/dashboard';

      const res = await axios.get(url);
      setStats(res.data);
    } catch (error) {
      console.error('Error fetching dashboard stats', error);
    } finally {
      setLoading(false);
    }
  };

  const cards = stats
    ? [
        { title: 'Total Products', value: stats.totalProducts, icon: 'shopping-bag', color: '#3b82f6' },
        { title: 'Total Orders', value: stats.totalOrders, icon: 'package', color: '#f59e0b' },
        { title: 'Total Earnings', value: `₹${stats.totalEarnings}`, icon: 'credit-card', color: '#10b981' },
        { title: 'This Week', value: `₹${stats.thisWeek}`, icon: 'calendar', color: '#8b5cf6' },
      ]
    : [];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Dashboard Overview</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 40 }} />
      ) : (
        <View style={styles.cardContainer}>
          {cards.map((item, index) => (
            <View key={index} style={[styles.card, { backgroundColor: item.color }]}>
              <Feather name={item.icon} size={28} color="#fff" />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sales Chart (Coming Soon)</Text>
        <View style={styles.chartPlaceholder}>
          <MaterialIcons name="show-chart" size={32} color="#aaa" />
          <Text style={{ color: '#aaa', marginTop: 8 }}>Chart Component Placeholder</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9fafb',
    padding: 16,
    flex: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 14,
    color: '#f3f4f6',
    marginTop: 8,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  chartPlaceholder: {
    backgroundColor: '#e5e7eb',
    padding: 40,
    borderRadius: 10,
    alignItems: 'center',
  },
});
