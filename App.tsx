import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  ImageBackground,
  Text,
  View,
  TextInput,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  console.log(Dimensions.get("screen"));

  const PHONE_WIDTH = Dimensions.get("screen").width;
  const PHONE_HEIGHT = Dimensions.get("screen").height;

  return (
    <View style={styles.container}>
      <View
        style={{
          width: PHONE_WIDTH / 2,
          height: PHONE_HEIGHT / 2,
          backgroundColor: "orange",
        }}
      ></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
