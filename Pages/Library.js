import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import BookCard from "../components/BookCard";
import routers from "../Utils/route";

const MOCK = {
  "want-to-read": [
    {
      key: "/works/OL45804W",
      title: "The Great Gatsby",
      author_name: ["F. Scott Fitzgerald"],
      cover_i: 8472937,
    },
  ],
  reading: [],
  finished: [],
  favorites: [],
};

const Library = ({ navigation }) => {
  const [tab, setTab] = useState("want-to-read");
  const shelves = ["want-to-read", "reading", "finished", "favorites"];
  const handlePress = (book) =>
    navigation.navigate(routers.bookDetails, { book });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Library</Text>
      <View style={styles.tabs}>
        {shelves.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.tab, tab === s && styles.activeTab]}
            onPress={() => setTab(s)}
          >
            <Text style={[styles.tabText, tab === s && styles.activeText]}>
              {s.replace("-", " ")}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={MOCK[tab]}
        renderItem={({ item }) => (
          <BookCard book={item} onPress={handlePress} />
        )}
        keyExtractor={(item) => item.key || item.id || Math.random().toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No books in {tab.replace("-", " ")}</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    padding: 20,
    backgroundColor: "#007bff",
    color: "#fff",
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center" },
  activeTab: { borderBottomWidth: 2, borderBottomColor: "#007bff" },
  tabText: { fontSize: 13, color: "#666", textTransform: "capitalize" },
  activeText: { color: "#007bff", fontWeight: "600" },
  list: { padding: 15, paddingBottom: 30 },
  empty: { textAlign: "center", color: "#999", marginTop: 40, fontSize: 16 },
});

export default Library;
