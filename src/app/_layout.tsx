import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import "../../global.css";

import {
  Parkinsans_300Light,
  Parkinsans_400Regular,
  Parkinsans_500Medium,
  Parkinsans_600SemiBold,
  Parkinsans_700Bold,
  Parkinsans_800ExtraBold,
} from "@expo-google-fonts/parkinsans";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Parkinsans_300Light,
    Parkinsans_400Regular,
    Parkinsans_500Medium,
    Parkinsans_600SemiBold,
    Parkinsans_700Bold,
    Parkinsans_800ExtraBold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(volTabs)" />
    </Stack>
  );
}
