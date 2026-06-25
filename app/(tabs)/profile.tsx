import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Profile() {
  const [name, setName] = useState("");

  // Load saved name when app opens
  useEffect(() => {
    loadName();
  }, []);

  const loadName = async () => {
    try {
      const saved = await AsyncStorage.getItem("profileName");

      if (saved !== null) {
        setName(JSON.parse(saved)); // JSON.parse requirement
      }
    } catch (error) {
      console.log("Error loading name:", error);
    }
  };

  // Save name whenever user types
  const saveName = async (text: string) => {
    setName(text);

    try {
      await AsyncStorage.setItem(
        "profileName",
        JSON.stringify(text) // JSON.stringify requirement
      );
    } catch (error) {
      console.log("Error saving name:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Profile</Text>

      <Text style={styles.label}>Name:</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={saveName}
        placeholder="Enter your name"
      />

      <Text style={styles.preview}>Saved Name:</Text>
      <Text style={styles.saved}>{name}</Text>

      <Text style={styles.course}>
        Course: Multimedia Arts
      </Text>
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

  label: {
    fontSize: 16,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#fff",
  },

  preview: {
    marginTop: 20,
    fontWeight: "bold",
  },

  saved: {
    fontSize: 18,
    marginTop: 5,
  },

  course: {
    marginTop: 20,
    color: "#666",
  },
});