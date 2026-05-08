import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { getCoverUrl } from "../services/api";

const BookCard = ({ book, onPress }) => {
  const title = book.title || "Unknown Title";
  const authors = book.author_name?.join(", ") || "Unknown Author";
  const coverUrl = getCoverUrl(book.cover_i);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(book)}>
      <Image source={{ uri: coverUrl }} style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {authors}
        </Text>
        {book.first_publish_year && (
          <Text style={styles.year}>{book.first_publish_year}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cover: {
    width: 60,
    height: 90,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: "#f0f0f0",
  },
  info: { flex: 1, justifyContent: "center" },
  title: { fontSize: 15, fontWeight: "600", color: "#333", marginBottom: 4 },
  author: { fontSize: 13, color: "#666", marginBottom: 2 },
  year: { fontSize: 12, color: "#999" },
});

export default BookCard;
