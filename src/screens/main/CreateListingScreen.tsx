import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import * as ImagePicker from "expo-image-picker";
import { RootStackParamList, FoodCategory } from "../../types";
import FoodService from "../../services/FoodService";
import { Button } from "../../components/common/Button";
import { useAuth } from "../../contexts/AuthContext";
import { FOOD_CATEGORIES } from "../../utils/categoryUtils";

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const CreateListingScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "" as FoodCategory | "",
    quantity: "",
    pickupLocation: "",
    pickupTimeStart: "",
    pickupTimeEnd: "",
    images: [] as string[],
  });

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const selectImages = async () => {
    try {
      // Request permission
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert(
          "Permission Required",
          "Permission to access camera roll is required!"
        );
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: 3 - formData.images.length,
        quality: 0.8,
        aspect: [4, 3],
      });

      if (!result.canceled && result.assets) {
        const newImages = result.assets.map((asset) => asset.uri);
        handleInputChange("images", [...formData.images, ...newImages]);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to select images");
    }
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    handleInputChange("images", newImages);
  };

  const validateForm = () => {
    const {
      title,
      description,
      category,
      quantity,
      pickupLocation,
      pickupTimeStart,
      pickupTimeEnd,
      images,
    } = formData;

    if (!title.trim()) {
      Alert.alert("Error", "Please enter a food title");
      return false;
    }

    if (!description.trim()) {
      Alert.alert("Error", "Please enter a description");
      return false;
    }

    if (!category) {
      Alert.alert("Error", "Please select a food category");
      return false;
    }

    if (!quantity.trim()) {
      Alert.alert("Error", "Please enter quantity");
      return false;
    }

    if (!pickupLocation.trim()) {
      Alert.alert("Error", "Please enter pickup location");
      return false;
    }

    if (!pickupTimeStart.trim() || !pickupTimeEnd.trim()) {
      Alert.alert("Error", "Please enter pickup time window");
      return false;
    }

    if (images.length === 0) {
      Alert.alert("Error", "Please add at least one photo");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm() || !user) return;

    setLoading(true);

    try {
      await FoodService.createListing({
        donorId: user.id,
        donorName: user.name,
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category as FoodCategory,
        quantity: formData.quantity.trim(),
        pickupLocation: formData.pickupLocation.trim(),
        pickupTimeStart: formData.pickupTimeStart.trim(),
        pickupTimeEnd: formData.pickupTimeEnd.trim(),
        images: formData.images,
        status: "available",
      });

      Alert.alert(
        "Success!",
        "Your food listing has been created successfully and will appear in recent donations.",
        [
          {
            text: "OK",
            onPress: () => {
              // Reset form
              setFormData({
                title: "",
                description: "",
                category: "",
                quantity: "",
                pickupLocation: "",
                pickupTimeStart: "",
                pickupTimeEnd: "",
                images: [],
              });
              navigation.goBack();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to create listing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <Text style={styles.title}>Create Food Listing</Text>
            <Text style={styles.subtitle}>
              Share your surplus food with those in need
            </Text>

            <View style={styles.form}>
              {/* Food Title */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Food Title *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Fresh vegetables, Homemade pasta"
                  value={formData.title}
                  onChangeText={(value) => handleInputChange("title", value)}
                  maxLength={100}
                />
              </View>

              {/* Description */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Description *</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Describe the food, its condition, and any special notes..."
                  value={formData.description}
                  onChangeText={(value) =>
                    handleInputChange("description", value)
                  }
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  maxLength={500}
                />
                <Text style={styles.charCount}>
                  {formData.description.length}/500
                </Text>
              </View>

              {/* Photos */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Photos * (1-3 photos)</Text>
                <View style={styles.photoContainer}>
                  {formData.images.map((uri, index) => (
                    <View key={index} style={styles.photoWrapper}>
                      <Image source={{ uri }} style={styles.photo} />
                      <TouchableOpacity
                        style={styles.removePhoto}
                        onPress={() => removeImage(index)}
                      >
                        <Text style={styles.removePhotoText}>×</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                  {formData.images.length < 3 && (
                    <TouchableOpacity
                      style={styles.addPhoto}
                      onPress={selectImages}
                    >
                      <Text style={styles.addPhotoText}>+</Text>
                      <Text style={styles.addPhotoLabel}>Add Photo</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Quantity */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Quantity *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 2 bags, Serves 4 people, 1 kg"
                  value={formData.quantity}
                  onChangeText={(value) => handleInputChange("quantity", value)}
                  maxLength={50}
                />
              </View>

              {/* Category */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Food Category *</Text>
                <TouchableOpacity
                  style={styles.picker}
                  onPress={() => setShowCategoryPicker(!showCategoryPicker)}
                >
                  <Text
                    style={[
                      styles.pickerText,
                      !formData.category && styles.placeholder,
                    ]}
                  >
                    {formData.category
                      ? `${
                          FOOD_CATEGORIES.find(
                            (cat) => cat.value === formData.category
                          )?.emoji
                        } ${
                          FOOD_CATEGORIES.find(
                            (cat) => cat.value === formData.category
                          )?.label
                        }`
                      : "Select a category"}
                  </Text>
                  <Text style={styles.pickerArrow}>▼</Text>
                </TouchableOpacity>

                {showCategoryPicker && (
                  <View style={styles.categoryList}>
                    {FOOD_CATEGORIES.map((category) => (
                      <TouchableOpacity
                        key={category.value}
                        style={styles.categoryItem}
                        onPress={() => {
                          handleInputChange("category", category.value);
                          setShowCategoryPicker(false);
                        }}
                      >
                        <Text style={styles.categoryText}>
                          {category.emoji} {category.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              {/* Pickup Location */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Pickup Location *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter address or general area"
                  value={formData.pickupLocation}
                  onChangeText={(value) =>
                    handleInputChange("pickupLocation", value)
                  }
                  maxLength={200}
                />
              </View>

              {/* Pickup Time Window */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Pickup Time Window *</Text>
                <View style={styles.timeRow}>
                  <View style={styles.timeInput}>
                    <Text style={styles.timeLabel}>From</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="e.g., 2:00 PM"
                      value={formData.pickupTimeStart}
                      onChangeText={(value) =>
                        handleInputChange("pickupTimeStart", value)
                      }
                    />
                  </View>
                  <View style={styles.timeInput}>
                    <Text style={styles.timeLabel}>To</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="e.g., 6:00 PM"
                      value={formData.pickupTimeEnd}
                      onChangeText={(value) =>
                        handleInputChange("pickupTimeEnd", value)
                      }
                    />
                  </View>
                </View>
              </View>

              <Button
                title={loading ? "Creating Listing..." : "Create Listing"}
                onPress={handleSubmit}
                disabled={loading}
                style={styles.submitButton}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#212529",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6C757D",
    marginBottom: 32,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#212529",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE2E6",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    minHeight: 80,
  },
  charCount: {
    textAlign: "right",
    fontSize: 12,
    color: "#6C757D",
    marginTop: 4,
  },
  photoContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  photoWrapper: {
    position: "relative",
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  removePhoto: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#DC3545",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  removePhotoText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  addPhoto: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: "#DEE2E6",
    borderStyle: "dashed",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
  },
  addPhotoText: {
    fontSize: 24,
    color: "#6C757D",
  },
  addPhotoLabel: {
    fontSize: 12,
    color: "#6C757D",
    marginTop: 4,
  },
  picker: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE2E6",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pickerText: {
    fontSize: 16,
    color: "#212529",
  },
  placeholder: {
    color: "#6C757D",
  },
  pickerArrow: {
    fontSize: 12,
    color: "#6C757D",
  },
  categoryList: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE2E6",
    borderRadius: 8,
    marginTop: 5,
    maxHeight: 200,
  },
  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F9FA",
  },
  categoryText: {
    fontSize: 16,
    color: "#212529",
  },
  timeRow: {
    flexDirection: "row",
    gap: 10,
  },
  timeInput: {
    flex: 1,
  },
  timeLabel: {
    fontSize: 14,
    color: "#6C757D",
    marginBottom: 4,
  },
  submitButton: {
    marginTop: 16,
  },
});
