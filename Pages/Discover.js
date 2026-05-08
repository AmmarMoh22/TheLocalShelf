import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { searchBooks } from "../services/api";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import routers from "../Utils/route";

const Discover = ({ navigation }) => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (search.trim().length < 2) return;
    setLoading(true);
    searchBooks(search, 20)
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search]);

  const handlePress = (book) =>
    navigation.navigate(routers.bookDetails, { book });

  return (
    <View style={styles.container}>
      <SearchBar value={search} onChangeText={setSearch} />
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      ) : (
        <FlatList
          data={books}
          renderItem={({ item }) => (
            <BookCard book={item} onPress={handlePress} />
          )}
          keyExtractor={(item) =>
            item.key || item.id || Math.random().toString()
          }
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {search.trim().length >= 2
                ? `No books for "${search}"`
                : "Type to search books"}
            </Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { paddingBottom: 20 },
  empty: {
    textAlign: "center",
    color: "#999",
    marginTop: 40,
    fontSize: 16,
    marginHorizontal: 30,
  },
});

export default Discover;
