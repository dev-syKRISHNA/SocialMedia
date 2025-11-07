import { Stack } from "expo-router";
import { Platform } from "react-native";

if (Platform.OS === "web") {
  require("../styles/tailwind.css");
}

export default function RootLayout() {
  return <Stack />;
}
