import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";

const UserDetails = () => {
  const route = useRoute();
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>
        {user.firstName} {user.lastName}
      </Text>
      <Text style={styles.detail}>💼 Age: {user.age}</Text>
      <Text style={styles.detail}>📧 Email: {user.email}</Text>
      <Text style={styles.detail}>🏙️ City: {user.address.city}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  name: { fontSize: 26, fontWeight: "bold", marginBottom: 10 },
  detail: { fontSize: 18, marginVertical: 4 },
});

export default UserDetails;
