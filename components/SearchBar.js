import React from "react";
import { TextInput, StyleSheet } from "react-native";

const SearchBar = ({ value, onChangeText }) => (
  <TextInput
    style={styles.input}
    placeholder="Search books..."
    value={value}
    onChangeText={onChangeText}
    clearButtonMode="while-editing"
  />
);

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#007bff",
    fontSize: 16,
  },
});

export default SearchBar;
