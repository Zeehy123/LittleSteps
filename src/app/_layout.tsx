import {
  Fredoka_400Regular,
  Fredoka_700Bold,
  useFonts,
} from "@expo-google-fonts/fredoka";
import { Stack } from "expo-router";

export default function Layout() {
  const [loaded] = useFonts({ Fredoka_400Regular, Fredoka_700Bold });
  if (!loaded) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}
