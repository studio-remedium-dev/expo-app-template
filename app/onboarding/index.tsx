import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { setSetting } from "@/db/settings";

export default function OnboardingScreen() {
  const router = useRouter();
  const db = useSQLiteContext();

  async function finish() {
    await setSetting(db, "onboarding_completed", "true");
    router.replace("/(tabs)");
  }

  return (
    <View className="flex-1 bg-background items-center justify-center px-8 gap-6">
      <Text className="text-4xl">👋</Text>
      <Text className="text-3xl font-bold text-text-primary text-center">
        Welcome
      </Text>
      <Text className="text-text-secondary text-base text-center">
        Add your onboarding content here.
      </Text>

      <TouchableOpacity
        onPress={finish}
        className="bg-primary w-full py-4 rounded-2xl items-center mt-4"
      >
        <Text className="text-white text-base font-semibold">Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
