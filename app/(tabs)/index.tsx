import { View, Text, ScrollView } from "react-native";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { EmptyState } from "@/components/EmptyState";

export default function HomeScreen() {
  useFocusEffect(
    useCallback(() => {
      // Reload data when screen comes into focus
    }, []),
  );

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="px-4 pt-6 pb-4">
        <Text className="text-2xl font-bold text-text-primary">Home</Text>
      </View>

      {/* Replace with your content */}
      <EmptyState
        icon="👋"
        title="Welcome"
        subtitle="Start building your app here."
      />
    </ScrollView>
  );
}
