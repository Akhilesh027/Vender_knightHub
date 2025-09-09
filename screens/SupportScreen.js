// src/screens/SupportScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { MaterialIcons, Entypo, Ionicons } from '@expo/vector-icons';

const faqs = [
  {
    question: 'How do I add a new product?',
    answer: 'Go to the "Products" tab and tap the "+" button to add a new product.',
  },
  {
    question: 'How do I update my shop details?',
    answer: 'Navigate to the "Profile" tab and update your shop name, logo, or GST number.',
  },
  {
    question: 'How long does it take to process payments?',
    answer: 'Withdrawals are usually processed within 2–3 working days.',
  },
];

export default function SupportScreen() {
  const handleSupport = () => {
    Alert.alert('Support', 'We have received your request. Our team will contact you soon.');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Support & Help</Text>

      <Text style={styles.subHeading}>📖 Frequently Asked Questions</Text>
      {faqs.map((faq, idx) => (
        <View key={idx} style={styles.faqCard}>
          <Text style={styles.question}>Q: {faq.question}</Text>
          <Text style={styles.answer}>A: {faq.answer}</Text>
        </View>
      ))}

      <Text style={styles.subHeading}>📞 Contact Us</Text>
      <TouchableOpacity
        style={styles.contactRow}
        onPress={() => Linking.openURL('mailto:support@vendorapp.com')}
      >
        <MaterialIcons name="email" size={20} color="#2563eb" />
        <Text style={styles.contactText}>support@vendorapp.com</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.contactRow}
        onPress={() => Linking.openURL('tel:+919123456789')}
      >
        <Entypo name="phone" size={20} color="#2563eb" />
        <Text style={styles.contactText}>+91 91234 56789</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleSupport} style={styles.button}>
        <Ionicons name="help-circle" size={20} color="#fff" />
        <Text style={styles.buttonText}>Need More Help?</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9fafb',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subHeading: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  faqCard: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  question: {
    fontWeight: '600',
    marginBottom: 4,
    fontSize: 14,
  },
  answer: {
    fontSize: 13,
    color: '#374151',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  contactText: {
    color: '#2563eb',
    fontSize: 15,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    gap: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
