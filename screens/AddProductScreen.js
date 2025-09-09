import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Switch,
  ScrollView,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddProductScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const editingProduct = route.params?.product || null;

  // Product fields
  const [name, setName] = useState(editingProduct?.name || '');
  const [brand, setBrand] = useState(editingProduct?.brand || '');
  const [price, setPrice] = useState(editingProduct?.price || '');
  const [originalPrice, setOriginalPrice] = useState(editingProduct?.originalPrice || '');
  const [rating, setRating] = useState(editingProduct?.rating?.toString() || '');
  const [reviews, setReviews] = useState(editingProduct?.reviewCount?.toString() || '');
  const [description, setDescription] = useState(editingProduct?.description || '');
  const [features, setFeatures] = useState(editingProduct?.features?.join(', ') || '');
  const [colors, setColors] = useState(editingProduct?.colors?.join(', ') || '');
  const [sizes, setSizes] = useState(editingProduct?.sizes?.join(', ') || '');
  const [deliveryInfo, setDeliveryInfo] = useState(editingProduct?.deliveryInfo || '');
  const [returnPolicy, setReturnPolicy] = useState(editingProduct?.returnPolicy || '');
  const [stock, setStock] = useState(editingProduct?.stock?.toString() || '');
  const [category, setCategory] = useState(editingProduct?.category || '');
  const [subcategory, setSubcategory] = useState(editingProduct?.subcategory || '');
  const [status, setStatus] = useState(editingProduct?.status === 'Live');
  const [images, setImages] = useState([]);

  const [tags, setTags] = useState(editingProduct?.tags?.join(', ') || '');
  const [sku, setSku] = useState(editingProduct?.sku || '');
  const [weight, setWeight] = useState(editingProduct?.weight?.toString() || '');
  const [length, setLength] = useState(editingProduct?.dimensions?.length?.toString() || '');
  const [width, setWidth] = useState(editingProduct?.dimensions?.width?.toString() || '');
  const [height, setHeight] = useState(editingProduct?.dimensions?.height?.toString() || '');
  const [specifications, setSpecifications] = useState(
    editingProduct?.specifications ? JSON.stringify(Object.fromEntries(editingProduct.specifications)) : ''
  );
  const [isFeatured, setIsFeatured] = useState(editingProduct?.isFeatured || false);
  const [isBestSeller, setIsBestSeller] = useState(editingProduct?.isBestSeller || false);
  const [isNewArrival, setIsNewArrival] = useState(editingProduct?.isNewArrival || false);

  // All categories with subs
  const allCategories = [
    { id: '1', name: 'Grocery', subcategories: ['Fruits & Vegetables', 'Dairy & Bakery', 'Snacks', 'Beverages'] },
    { id: '2', name: 'Mobiles', subcategories: ['Smartphones', 'Feature Phones', 'Mobile Accessories'] },
    { id: '3', name: 'Fashion', subcategories: ["Men's Clothing", "Women's Clothing", 'Footwear', 'Watches'] },
    { id: '4', name: 'Home', subcategories: ['Furniture', 'Decor', 'Kitchen', 'Bedding'] },
    { id: '5', name: 'Appliances', subcategories: ['Television', 'Refrigerators', 'Washing Machines', 'AC'] },
    { id: '6', name: 'Travel', subcategories: ['Flights', 'Hotels', 'Buses', 'Train Tickets'] },
    { id: '7', name: 'Toys', subcategories: ['Educational Toys', 'Soft Toys', 'Action Figures', 'Games & Puzzles'] },
    { id: '8', name: 'Beauty', subcategories: ['Makeup', 'Skincare', 'Haircare', 'Fragrances'] },
  ];

  const [availableCategories, setAvailableCategories] = useState([]);

  // Fetch vendor subscription → filter categories
  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const vendorId = await AsyncStorage.getItem('vendorId');
        if (!vendorId) return;

        const res = await axios.get(`https://knightdigihub.onrender.com/api/vendors/${vendorId}/subscription`);
        const plan = res.data.plan;

        const categoryPlan = {
          monthly: ['Grocery', 'Mobiles'],
          yearly: ['Grocery', 'Mobiles', 'Fashion', 'Home'],
          lifetime: ['Grocery', 'Mobiles', 'Fashion', 'Home', 'Appliances', 'Travel', 'Toys', 'Beauty'],
        };

        const allowed = categoryPlan[plan] || [];
        const filteredCategories = allCategories.filter((cat) => allowed.includes(cat.name));

        setAvailableCategories(filteredCategories);

        // Reset category if it's not in allowed
        if (!allowed.includes(category)) {
          setCategory(filteredCategories[0]?.name || '');
          setSubcategory('');
        }
      } catch (error) {
        console.error('Failed to fetch subscription:', error);
      }
    };

    fetchSubscription();
  }, []);

  // Request gallery permission
  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Permission to access media library is required!');
      }
    })();
  }, []);

  // Pick images
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      const uris = result.assets.map((a) => a.uri);
      setImages((prev) => [...prev, ...uris]);
    }
  };

  // Submit product
  const handleSubmit = async () => {
    if (!name || !brand || !price || !stock || !category || images.length === 0) {
      Alert.alert('Please fill all required fields!');
      return;
    }

    try {
      const vendorId = await AsyncStorage.getItem('vendorId');
      const vendorName = await AsyncStorage.getItem('vendorName');
      if (!vendorId) {
        Alert.alert('Vendor not logged in', 'Please log in again.');
        return;
      }

      const formData = new FormData();
      formData.append('name', name);
      formData.append('brand', brand);
      formData.append('price', price);
      formData.append('originalPrice', originalPrice);
      formData.append('rating', rating || 0);
      formData.append('reviews', reviews || 0);
      formData.append('description', description);
      formData.append('features', JSON.stringify(features.split(',').map((f) => f.trim())));
      formData.append('colors', JSON.stringify(colors.split(',').map((c) => c.trim())));
      formData.append('sizes', JSON.stringify(sizes.split(',').map((s) => s.trim())));
      formData.append('deliveryInfo', deliveryInfo);
      formData.append('returnPolicy', returnPolicy);
      formData.append('stock', stock);
      formData.append('category', category);
      formData.append('subcategory', subcategory);
      formData.append('status', status ? 'Live' : 'Draft');
      formData.append('tags', JSON.stringify(tags.split(',').map((t) => t.trim())));
      formData.append('sku', sku);
      formData.append('weight', weight);
      formData.append('dimensions', JSON.stringify({ length, width, height }));
     formData.append('isFeatured', isFeatured ? 'true' : 'false');
formData.append('isBestSeller', isBestSeller ? 'true' : 'false');
formData.append('isNewArrival', isNewArrival ? 'true' : 'false');

      formData.append('vendorId', vendorId);
      formData.append('vendorName', vendorName || '');

      images.forEach((imgUri) => {
        const uriParts = imgUri.split('/');
        const fileName = uriParts[uriParts.length - 1];
        const fileType = fileName.split('.').pop();

        formData.append('images', {
          uri: imgUri,
          name: fileName,
          type: `image/${fileType}`,
        });
      });

      await axios.post('https://knightdigihub.onrender.com/api/product/add', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      Alert.alert('Product added successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Upload error:', error.response?.data || error.message);
      Alert.alert('Failed to add product');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>{editingProduct ? 'Edit Product' : 'Add New Product'}</Text>

      {/* Image Picker */}
      <View>
        <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
          <Text style={styles.imageText}>Pick Product Images</Text>
        </TouchableOpacity>

        {images.length > 0 && (
          <ScrollView horizontal style={{ marginTop: 10 }}>
            {images.map((uri, index) => (
              <Image key={index} source={{ uri }} style={styles.imagePreview} />
            ))}
          </ScrollView>
        )}
      </View>

      {/* Inputs */}
      <TextInput placeholder="Product Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Brand" value={brand} onChangeText={setBrand} style={styles.input} />
      <TextInput placeholder="Price (₹)" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Original Price (₹)" value={originalPrice} onChangeText={setOriginalPrice} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Rating" value={rating} onChangeText={setRating} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Reviews Count" value={reviews} onChangeText={setReviews} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={[styles.input, { height: 80 }]} multiline />
      <TextInput placeholder="Features (comma separated)" value={features} onChangeText={setFeatures} style={styles.input} />
      <TextInput placeholder="Colors (comma separated)" value={colors} onChangeText={setColors} style={styles.input} />
      <TextInput placeholder="Sizes (comma separated)" value={sizes} onChangeText={setSizes} style={styles.input} />
      <TextInput placeholder="Delivery Info" value={deliveryInfo} onChangeText={setDeliveryInfo} style={styles.input} />
      <TextInput placeholder="Return Policy" value={returnPolicy} onChangeText={setReturnPolicy} style={styles.input} />
      <TextInput placeholder="Stock Quantity" value={stock} onChangeText={setStock} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Tags (comma separated)" value={tags} onChangeText={setTags} style={styles.input} />
      <TextInput placeholder="SKU" value={sku} onChangeText={setSku} style={styles.input} />
      <TextInput placeholder="Weight (grams)" value={weight} onChangeText={setWeight} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Length (cm)" value={length} onChangeText={setLength} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Width (cm)" value={width} onChangeText={setWidth} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Height (cm)" value={height} onChangeText={setHeight} keyboardType="numeric" style={styles.input} />

      {/* Category Picker */}
      <Text style={styles.label}>Category:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={category}
          onValueChange={(itemValue) => {
            setCategory(itemValue);
            setSubcategory('');
          }}
        >
          <Picker.Item label="Select Category" value="" />
          {availableCategories.map((cat) => (
            <Picker.Item label={cat.name} value={cat.name} key={cat.id} />
          ))}
        </Picker>
      </View>

      {/* Subcategory Picker */}
      {category !== '' && (
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={subcategory}
            onValueChange={(itemValue) => setSubcategory(itemValue)}
          >
            <Picker.Item label="Select Subcategory" value="" />
            {availableCategories.find((cat) => cat.name === category)?.subcategories.map((sub, index) => (
              <Picker.Item label={sub} value={sub} key={index} />
            ))}
          </Picker>
        </View>
      )}

      {/* Status Switch */}
      <View style={styles.switchRow}>
        <Text style={styles.label}>Status: {status ? 'Live' : 'Draft'}</Text>
        <Switch value={status} onValueChange={setStatus} />
      </View>

      {/* Extra flags */}
      <View style={styles.switchRow}>
        <Text style={styles.label}>Featured</Text>
        <Switch value={isFeatured} onValueChange={setIsFeatured} />
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.label}>Best Seller</Text>
        <Switch value={isBestSeller} onValueChange={setIsBestSeller} />
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.label}>New Arrival</Text>
        <Switch value={isNewArrival} onValueChange={setIsNewArrival} />
      </View>

      {/* Submit */}
      <TouchableOpacity onPress={handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>{editingProduct ? 'Update Product' : 'Add Product'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f9fafb' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  imagePicker: {
    width: '100%',
    height: 150,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  imagePreview: { width: 100, height: 100, borderRadius: 8, marginRight: 10 },
  imageText: { color: '#555' },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 6, color: '#374151' },
  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    marginBottom: 16,
  },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
