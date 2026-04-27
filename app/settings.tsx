import { View, Text, ScrollView } from "react-native";
import Constants from "expo-constants";
import { SettingsRow } from "@/components/SettingsRow";

export default function SettingsScreen() {
  const version = Constants.expoConfig?.version ?? "—";
  const env = (Constants.expoConfig?.extra?.appEnv as string) ?? "development";

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="mt-6 mx-4 rounded-xl overflow-hidden border border-gray-100">
        <SettingsRow type="info" label="Version" value={version} />
        <View className="h-px bg-gray-100" />
        <SettingsRow type="info" label="Environment" value={env} />
      </View>

      {/* Add your settings rows here */}
    </ScrollView>
  );
}
