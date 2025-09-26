import { View, Text, StyleSheet } from "react-native";

export default function AddContent() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Content</Text>
      {/* Later: form fields for title, subject, type, etc. */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },
});
