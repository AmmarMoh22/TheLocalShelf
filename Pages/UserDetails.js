import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useFavourites } from "../Utils/FavouritesContext"; // ← add

export default function UserDetails({ route }) {
  const { user } = route.params;
  const { toggleFavourite, isFavourite } = useFavourites(); // ← add
  const fav = isFavourite(user.id); // ← add

  const InfoRow = ({ label, value }) =>
    value ? (
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    ) : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        {user.image ? (
          <Image source={{ uri: user.image }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>
              {user.firstName?.[0]}
              {user.lastName?.[0]}
            </Text>
          </View>
        )}
        <Text style={styles.name}>{`${user.firstName} ${user.lastName}`}</Text>
        <Text style={styles.username}>@{user.username}</Text>

        {/* ❤️ Favourite button */}
        <TouchableOpacity
          style={styles.favBtn}
          onPress={() => toggleFavourite(user)}
        >
          <Text style={styles.favText}>
            {fav ? "❤️ Saved" : "🤍 Add to Favourites"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📬 Contact</Text>
        <InfoRow label="Email" value={user.email} />
        <InfoRow label="Phone" value={user.phone} />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>👤 Personal</Text>
        <InfoRow label="Gender" value={user.gender} />
        <InfoRow label="Birthday" value={user.birthDate} />
        <InfoRow label="Age" value={user.age?.toString()} />
        <InfoRow label="Blood" value={user.bloodGroup} />
      </View>

      {user.address && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🏠 Address</Text>
          <InfoRow label="Street" value={user.address.address} />
          <InfoRow label="City" value={user.address.city} />
          <InfoRow label="State" value={user.address.state} />
          <InfoRow label="Country" value={user.address.country} />
        </View>
      )}

      {user.company && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🏢 Company</Text>
          <InfoRow label="Name" value={user.company.name} />
          <InfoRow label="Title" value={user.company.title} />
          <InfoRow label="Department" value={user.company.department} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f3f3" },
  content: { padding: 16, paddingBottom: 40 },
  header: { alignItems: "center", marginBottom: 20, paddingTop: 10 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#ccc",
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#4a90d9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarInitials: { color: "#fff", fontSize: 28, fontWeight: "700" },
  name: { fontSize: 22, fontWeight: "700", color: "#222" },
  username: { fontSize: 14, color: "#888", marginTop: 2 },
  favBtn: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e88",
  },
  favText: { fontSize: 15, color: "#c0392b" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  label: { fontSize: 14, color: "#888", flex: 1 },
  value: { fontSize: 14, color: "#333", flex: 2, textAlign: "right" },
});
