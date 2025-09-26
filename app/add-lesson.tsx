import { View, Text, StyleSheet } from "react-native";

export default function AddLesson() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add a New Lesson</Text>
      {/* Add your form here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
