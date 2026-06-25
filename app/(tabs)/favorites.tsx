import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem("favorites");

      if (saved !== null) {
        setFavorites(JSON.parse(saved));
      } else {
        setFavorites([]);
      }
    } catch (error) {
      console.log("Error loading favorites:", error);
    }
  };

  const removeFavorite = async (title: string) => {
    try {
      const updatedFavorites = favorites.filter(
        (item) => item.title !== title
      );

      setFavorites(updatedFavorites);

      await AsyncStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );
    } catch (error) {
      console.log("Error removing favorite:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⭐ Favorites</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No favorite coffees yet.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.title}</Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeFavorite(item.title)}
            >
              <Text style={styles.removeText}>
                Remove Favorite
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  emptyText: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 20,
    color: "#666",
  },

  card: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#fff",
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  description: {
    color: "#555",
    marginBottom: 10,
  },

  removeButton: {
    backgroundColor: "#444",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  removeText: {
    color: "white",
    fontWeight: "bold",
  },
});