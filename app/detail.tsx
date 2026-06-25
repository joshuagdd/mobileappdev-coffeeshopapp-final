import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

export default function Detail() {
  const { title, description } = useLocalSearchParams();

  const addToFavorites = async () => {
    try {
      const coffee = {
        title,
        description,
      };

      const saved = await AsyncStorage.getItem("favorites");

      let favorites = saved ? JSON.parse(saved) : [];

      const exists = favorites.some(
        (item: any) => item.title === title
      );

      if (!exists) {
        favorites.push(coffee);

        await AsyncStorage.setItem(
          "favorites",
          JSON.stringify(favorites)
        );

        Alert.alert("Success", "Added to Favorites!");
      } else {
        Alert.alert(
          "Already Added",
          "Coffee is already in Favorites."
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async () => {
    try {
      const coffee = {
        title,
        description,
        quantity: 1,
      };

      const saved = await AsyncStorage.getItem("cartItems");

      let cartItems = saved ? JSON.parse(saved) : [];

      const existingIndex = cartItems.findIndex(
        (item: any) => item.title === title
      );

      if (existingIndex >= 0) {
        cartItems[existingIndex].quantity += 1;
      } else {
        cartItems.push(coffee);
      }

      await AsyncStorage.setItem(
        "cartItems",
        JSON.stringify(cartItems)
      );

      Alert.alert("Added to Cart", `${title} added to cart.`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.bigName}>
        {title}
      </Text>

      <Text style={styles.desc}>
        {description}
      </Text>

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={addToFavorites}
      >
        <Text style={styles.buttonText}>
          ⭐ Add to Favorites
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cartButton}
        onPress={addToCart}
      >
        <Text style={styles.buttonText}>
          🛒 Add to Cart
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>
          Back to Menu
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
    justifyContent: "center",
  },

  bigName: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  desc: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#555",
  },

  favoriteButton: {
    backgroundColor: "#444",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },

  cartButton: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },

  backButton: {
    backgroundColor: "#333",
    padding: 14,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});