import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Cart() {
  const [note, setNote] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);

  const loadData = async () => {
    try {
      const savedNote = await AsyncStorage.getItem("cartNote");

      if (savedNote) {
        setNote(JSON.parse(savedNote));
      }

      const savedCart = await AsyncStorage.getItem("cartItems");

      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const saveCart = async (updatedCart: any[]) => {
    setCartItems(updatedCart);

    await AsyncStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );
  };

  const increaseQuantity = async (title: string) => {
    const updatedCart = cartItems.map((item) =>
      item.title === title
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    saveCart(updatedCart);
  };

  const decreaseQuantity = async (title: string) => {
    const updatedCart = cartItems
      .map((item) =>
        item.title === title
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  const saveNote = async (text: string) => {
    setNote(text);

    await AsyncStorage.setItem(
      "cartNote",
      JSON.stringify(text)
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>🛒 Cart</Text>

        <FlatList
          data={cartItems}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Your cart is empty.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.itemName}>
                {item.title}
              </Text>

              <View style={styles.quantityRow}>
                <TouchableOpacity
                  style={styles.qtyButton}
                  onPress={() =>
                    decreaseQuantity(item.title)
                  }
                >
                  <Text>-</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  style={styles.qtyButton}
                  onPress={() =>
                    increaseQuantity(item.title)
                  }
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        <Text style={styles.label}>
          Special Instructions:
        </Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. No sugar, extra ice..."
          value={note}
          onChangeText={saveNote}
          multiline
        />
      </View>
    </TouchableWithoutFeedback>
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

  empty: {
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },

  card: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#fff",
  },

  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  qtyButton: {
    borderWidth: 1,
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  quantity: {
    marginHorizontal: 15,
    fontSize: 18,
    fontWeight: "bold",
  },

  label: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    minHeight: 100,
    textAlignVertical: "top",
    backgroundColor: "#fff",
  },
});