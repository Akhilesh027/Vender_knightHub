import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

const SubscriptionScreen = () => {
  const navigation = useNavigation();
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isProcessing, setIsProcessing] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // subscription plans
 // Instead of hardcoding inside component, define config
const subscriptionPlans = [
  {
    id: "monthly",
    name: "Basic Seller Monthly",
    price: 199, // keep numeric
    currency: "₹",
    period: "month",
    uploadLimit: 50,
    categoryLimit: 1,
    analytics: "Basic sales analytics",
    support: "Priority customer support",
    popular: false,
  },
  {
    id: "yearly",
    name: "Pro Seller Yearly",
    price: 1999,
    currency: "₹",
    period: "year",
    uploadLimit: 1000,
    categoryLimit: 3,
    analytics: "Advanced sales and traffic analytics",
    support: "Dedicated account manager support",
    discounts: "Discounts on transaction fees",
    featured: "Featured listings on homepage",
    popular: true,
  },
];


  // check subscription from backend
  useEffect(() => {
    const checkSubscription = async () => {
      try {
        const id = await AsyncStorage.getItem("vendorId");
        const email = await AsyncStorage.getItem("email");
        if (email) setUserEmail(email);

        if (!id) return;

        // hit backend
        const res = await axios.get(
          `https://knightdigihub.onrender.com/api/vendors/${id}/subscription`
        );

        if (res.data.plan && res.data.plan !== "none") {
          setIsSubscribed(true);
        } else {
          setIsSubscribed(false);
        }
      } catch (err) {
        console.error("Failed to check subscription:", err);
      }
    };

    checkSubscription();
  }, []);

  const handleSubscribe = async () => {
    if (isSubscribed) {
      Alert.alert("Already Subscribed", "You’re already a premium member!");
      return;
    }

    setIsProcessing(true);

    try {
      const vendorId = await AsyncStorage.getItem("vendorId");
      if (!vendorId) {
        Alert.alert("Error", "Vendor not found. Login again.");
        return;
      }

      // call backend
      const response = await axios.post(
        "https://knightdigihub.onrender.com/api/vendors/subscribe",
        {
          vendorId,
          plan: selectedPlan,
        }
      );

      if (response.data.success) {
        await AsyncStorage.setItem("isSubscribed", "true");
        await AsyncStorage.setItem("subscriptionPlan", selectedPlan);

        setIsSubscribed(true);
        Alert.alert("Subscription Successful!", "Enjoy premium features!");

        navigation.reset({
          index: 0,
          routes: [{ name: "Index" }],
        });
      } else {
        Alert.alert(
          "Subscription Failed",
          response.data.message || "Something went wrong"
        );
      }
    } catch (error) {
      console.error("Subscription error:", error);
      Alert.alert(
        "Payment Failed",
        error.response?.data?.message ||
          "Issue processing your subscription. Try again."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSkip = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Index" }],
    });
  };
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Premium Membership</Text>
        <Text style={styles.subtitle}>
          {userEmail ? `Hello ${userEmail.split('@')[0]}! ` : ''}
          Unlock exclusive benefits and features
        </Text>
      </View>
      
      <View style={styles.benefitsContainer}>
        <View style={styles.benefitCard}>
          <Ionicons name="rocket" size={28} color="#6C63FF" />
          <Text style={styles.benefitText}>Priority Shipping</Text>
        </View>
        <View style={styles.benefitCard}>
          <Ionicons name="gift" size={28} color="#FF6B6B" />
          <Text style={styles.benefitText}>Exclusive Deals</Text>
        </View>
        <View style={styles.benefitCard}>
          <Ionicons name="star" size={28} color="#FFD166" />
          <Text style={styles.benefitText}>VIP Support</Text>
        </View>
      </View>
      
      <View style={styles.plansContainer}>
        {subscriptionPlans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={[
              styles.planCard,
              selectedPlan === plan.id && styles.selectedPlanCard,
              plan.popular && styles.popularPlanCard,
            ]}
            onPress={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
              </View>
            )}
            
            <View style={styles.planHeader}>
              <Text style={[
                styles.planName,
                selectedPlan === plan.id && styles.selectedPlanText
              ]}>
                {plan.name}
              </Text>
              <View style={styles.priceContainer}>
                <Text style={[
                  styles.planPrice,
                  selectedPlan === plan.id && styles.selectedPlanText
                ]}>
                  {plan.price}
                </Text>
                <Text style={styles.planPeriod}>per {plan.period}</Text>
              </View>
            </View>
            
          <View style={styles.featuresContainer}>
  {[
    `Upload up to ${plan.uploadLimit} products`,
    `Access to up to ${plan.categoryLimit} categories`,
    plan.analytics,
    plan.featured && plan.featured,
    plan.discounts && plan.discounts,
    plan.support,
  ]
    .filter(Boolean) // remove undefined/null
    .map((feature, index) => (
      <View key={index} style={styles.featureItem}>
        <Ionicons
          name="checkmark-circle"
          size={18}
          color={selectedPlan === plan.id ? "#4CAF50" : "#888"}
        />
        <Text
          style={[
            styles.featureText,
            selectedPlan === plan.id && styles.selectedFeatureText,
          ]}
        >
          {feature}
        </Text>
      </View>
    ))}
</View>

          </TouchableOpacity>
        ))}
      </View>
      
    {/* Subscribe button */}
<TouchableOpacity
  style={[ styles.subscribeButton, isProcessing && styles.processingButton ]}
  onPress={handleSubscribe}
  disabled={isProcessing}
>
  <Text style={styles.subscribeText}>
    {isProcessing
      ? "Processing..."
      : isSubscribed
      ? "You're a Premium Member!"
      : "Subscribe Now"}
  </Text>
</TouchableOpacity>

{/* Show Skip only if not subscribed */}
{!isSubscribed && (
  <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
    <Text style={styles.skipText}>Skip for Now</Text>
  </TouchableOpacity>
)}

      
     
      <TouchableOpacity 
        style={styles.skipButton}
        onPress={handleSkip}
      >
        <Text style={styles.skipText}>
          {isSubscribed ? "Continue to App" : "Skip for Now"}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Your payment will be charged to your Google Play or App Store account
        </Text>
        <Text style={styles.footerText}>
          Subscription automatically renews unless canceled at least 24 hours before the end of the current period
        </Text>
        <Text style={styles.footerText}>
          Manage subscriptions in your account settings
        </Text>
      </View>
    </ScrollView>
  );
};

export default SubscriptionScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#f8f9fa",
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    maxWidth: "80%",
  },
  benefitsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  benefitCard: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    width: "30%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  benefitText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
    color: "#444",
  },
  plansContainer: {
    marginBottom: 24,
  },
  planCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#e9ecef",
    position: "relative",
    overflow: "hidden",
  },
  popularPlanCard: {
    borderColor: "#6C63FF",
    backgroundColor: "#f8f7ff",
  },
  selectedPlanCard: {
    borderColor: "#4CAF50",
    backgroundColor: "#f0f9f0",
  },
  popularBadge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#6C63FF",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderBottomLeftRadius: 12,
  },
  popularBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  planHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  planName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  selectedPlanText: {
    color: "#2E7D32",
  },
  priceContainer: {
    alignItems: "flex-end",
  },
  planPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  planPeriod: {
    fontSize: 14,
    color: "#888",
  },
  featuresContainer: {
    marginTop: 8,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  featureText: {
    marginLeft: 8,
    color: "#555",
    fontSize: 15,
  },
  selectedFeatureText: {
    color: "#333",
    fontWeight: "500",
  },
  subscribeButton: {
    backgroundColor: "#4CAF50",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#4CAF50",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  processingButton: {
    backgroundColor: "#81C784",
  },
  subscribeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  restoreButton: {
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
  },
  restoreText: {
    color: "#2196F3",
    fontWeight: "500",
    fontSize: 16,
  },
  skipButton: {
    padding: 16,
    alignItems: "center",
    marginBottom: 24,
  },
  skipText: {
    color: "#666",
    fontWeight: "500",
    fontSize: 16,
  },
  footer: {
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 12,
    color: "#777",
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 16,
  },
});