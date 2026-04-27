import "../global.css";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { AuthGate } from "@/components/AuthGate";
import { migrateDb } from "@/db/schema";
import { requestNotificationPermissions } from "@/services/notifications";
import { colors } from "@/constants/theme";

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    requestNotificationPermissions().finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SQLiteProvider databaseName="app.db" onInit={migrateDb}>
      <AuthGate enabled={false}>
        <StatusBar style="auto" />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="settings"
            options={{ title: "Settings", presentation: "modal" }}
          />
          <Stack.Screen
            name="onboarding"
            options={{ headerShown: false, presentation: "fullScreenModal" }}
          />
        </Stack>
      </AuthGate>
    </SQLiteProvider>
  );
}
