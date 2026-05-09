import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useFavourites } from "../Utils/FavouritesContext";
import { useNavigation } from "@react-navigation/native";
import routers from "../Utils/route";

export default function Favourites() {
  const { favourites, toggleFavourite } = useFavourites();
  const navigation = useNavigation();

  if (favourites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🤍</Text>
        <Text style={styles.emptyText}>No favourites yet</Text>
        <Text style={styles.emptySubtext}>
          Open a user and tap ♡ to save them here
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.nameArea}
        onPress={() =>
          navigation.navigate(routers.users, {
            screen: routers.profile,
            params: { user: item },
          })
        }
      >
        <Text style={styles.name}>{`${item.firstName} ${item.lastName}`}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => toggleFavourite(item)}
        style={styles.heartBtn}
      >
        <Text style={styles.heart}>❤️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Favourites</Text>
      <FlatList
        data={favourites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f3f3f3" },
  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
    elevation: 1,
  },
  nameArea: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600", color: "#222" },
  email: { fontSize: 13, color: "#888", marginTop: 2 },
  heartBtn: { paddingLeft: 10 },
  heart: { fontSize: 20 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f3f3",
  },
  emptyIcon: { fontSize: 52, marginBottom: 12 },
  emptyText: { fontSize: 20, fontWeight: "700", color: "#444" },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 6,
    textAlign: "center",
  },
});
