// src/screens/ProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function ProfileScreen() {
  const [logo, setLogo] = useState(null);
  const [shopName, setShopName] = useState('Kallem Collections');
  const [gstNumber, setGstNumber] = useState('27ABCDE1234F1Z5');
  const [email, setEmail] = useState('vendor@example.com');
  const [password, setPassword] = useState('');

  const pickLogo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted === false) {
      Alert.alert('Permission required', 'Enable media access to upload logo.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.cancelled) {
      setLogo(result.assets[0].uri);
    }
  };

  const handleUpdate = () => {
    if (!shopName || !gstNumber) {
      Alert.alert('Missing Info', 'Please fill all required fields.');
      return;
    }

    // Simulate profile update
    Alert.alert('Profile Updated', 'Your profile has been updated successfully!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Vendor Profile</Text>

      <TouchableOpacity onPress={pickLogo} style={styles.logoContainer}>
        {logo ? (
          <Image source={{ uri: logo }} style={styles.logo} />
        ) : (
          <Text style={styles.uploadText}>Upload Logo</Text>
        )}
      </TouchableOpacity>

      <TextInput
        placeholder="Shop Name"
        value={shopName}
        onChangeText={setShopName}
        style={styles.input}
      />

      <TextInput
        placeholder="GST Number"
        value={gstNumber}
        onChangeText={setGstNumber}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        editable={false}
        style={[styles.input, { backgroundColor: '#e5e7eb', color: '#6b7280' }]}
      />

      <TextInput
        placeholder="New Password (optional)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity onPress={handleUpdate} style={styles.button}>
        <Text style={styles.buttonText}>Update Profile</Text>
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
  logoContainer: {
    height: 120,
    width: 120,
    borderRadius: 60,
    backgroundColor: '#e5e7eb',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  uploadText: {
    color: '#6b7280',
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
