import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const AuthScreen = ( {setIsLoggedIn} ) => {
  const navigation = useNavigation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
const handleSignup = async () => {
  if (!email || !password || !confirmPassword) {
    Alert.alert("All fields are required!");
    return;
  }
  if (password !== confirmPassword) {
    Alert.alert("Passwords don't match!");
    return;
  }

  try {
    const response = await axios.post(
      "https://knightdigihub.onrender.com/api/vendors/register",
      { email, password }
    );
    
    const vendor = response.data.vendor;
    const token = response.data.token;

    if (token) {
      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("vendorId", vendor._id);
      await AsyncStorage.setItem("isSubscribed", "false"); // default

      Alert.alert("Registration Successful", "Please subscribe to continue");

      // Navigate to subscription page
      navigation.reset({
        index: 0,
        routes: [{ name: "Subscription" }],
      });
    }
  } catch (error) {
    Alert.alert(
      "Registration Failed",
      error.response?.data?.message || "Something went wrong"
    );
  }
};

const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("All fields are required!");
    return;
  }

  try {
    const response = await axios.post(
      "https://knightdigihub.onrender.com/api/vendors/login",
      { email, password }
    );

    const { token, vendor, isSubscribed } = response.data;

    if (token) {
      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("vendorId", vendor._id);
      setIsLoggedIn(true);
      const subscribed = await AsyncStorage.getItem("isSubscribed");
      await AsyncStorage.removeItem('isSubscribed');

      if (subscribed === "true") {
        navigation.reset({
          index: 0,
          routes: [{ name: "Index" }],
        });
      } else {
        Alert.alert("Subscription Required", "Please subscribe to continue");
        navigation.reset({
          index: 0,
          routes: [{ name: "Subscription" }],
        });
      }
    }
  } catch (error) {
    Alert.alert(
      "Login Failed",
      error.response?.data?.message || "Something went wrong"
    );
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logo}>Vendor Portal</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
        />

        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
        />

        {!isLogin && (
          <TextInput
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            style={styles.input}
            secureTextEntry
          />
        )}

        <TouchableOpacity
          onPress={isLogin ? handleLogin : handleSignup}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {isLogin ? "Login" : "Register"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={styles.toggleText}>
            {isLogin
              ? "Don't have an account? Register"
              : "Already have an account? Login"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 20,
    justifyContent: "center",
  },
  logo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },
  form: {
    gap: 15,
  },
  input: {
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  toggleText: {
    textAlign: "center",
    marginTop: 20,
    color: "#2563eb",
  },
});
