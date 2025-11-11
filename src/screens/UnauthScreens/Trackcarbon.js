import React from "react";
import { View, Text, StyleSheet } from "react-native";

const TrackCarbon = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello Screen 👋</Text>
    </View>
  );
};

export default TrackCarbon;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
});
