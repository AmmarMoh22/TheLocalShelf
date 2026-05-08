import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { getBookDetails, getCoverUrl } from "../services/api";

const BookDetails = ({ route }) => {
  const { book } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (book?.key) {
      getBookDetails(book.key)
        .then((data) => {
          setDetails(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [book]);

  const handleShelf = (s) => {
    setStatus(s);
    alert(`Added to ${s.replace("-", " ")}`);
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );

  const title = book?.title || details?.title || "Unknown";
  const authors =
    book?.author_name?.join(", ") ||
    details?.authors?.map((a) => a.name).join(", ") ||
    "Unknown";
  const desc =
    typeof details?.description === "string"
      ? details.description
      : details?.description?.value || "No description.";
  const cover = getCoverUrl(book?.cover_i || details?.covers?.[0]);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: cover }} style={styles.cover} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.author}>by {authors}</Text>
      <View style={styles.actions}>
        {["want-to-read", "reading", "finished"].map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.btn, status === s && styles.active]}
            onPress={() => handleShelf(s)}
          >
            <Text style={styles.btnText}>{s.replace("-", " ")}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.desc}>{desc}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  cover: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
    backgroundColor: "#eee",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 16,
    marginTop: 20,
    color: "#333",
  },
  author: { fontSize: 16, color: "#666", marginLeft: 16, marginBottom: 20 },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  active: { backgroundColor: "#28a745" },
  btnText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  section: {
    backgroundColor: "#fff",
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },
  desc: { fontSize: 15, color: "#555", lineHeight: 22 },
});

export default BookDetails;
