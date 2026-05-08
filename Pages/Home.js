import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { getTrendingBooks } from "../services/api";
import BookCard from "../components/BookCard";
import routers from "../Utils/route";

const Home = ({ navigation }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendingBooks()
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handlePress = (book) =>
    navigation.navigate(routers.bookDetails, { book });

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}> The Local Shelf</Text>
      <Text style={styles.sectionTitle}>Trending Now</Text>
      <FlatList
        data={books}
        renderItem={({ item }) => (
          <BookCard book={item} onPress={handlePress} />
        )}
        keyExtractor={(item) => item.key || item.id || Math.random().toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No books found</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    padding: 20,
    backgroundColor: "#007bff",
    color: "#fff",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    margin: 15,
    marginTop: 10,
    color: "#333",
  },
  list: { paddingBottom: 20 },
  empty: { textAlign: "center", color: "#999", marginTop: 40, fontSize: 16 },
});

export default Home;
