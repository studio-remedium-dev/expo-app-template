import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";

type Props = {
  children: React.ReactNode;
  enabled?: boolean;
};

export function AuthGate({ children, enabled = true }: Props) {
  const [authenticated, setAuthenticated] = useState(!enabled);

  useEffect(() => {
    if (enabled) authenticate();
  }, [enabled]);

  async function authenticate() {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Authenticate to continue",
      fallbackLabel: "Use passcode",
    });
    if (result.success) setAuthenticated(true);
  }

  if (!authenticated) {
    return (
      <View className="flex-1 items-center justify-center bg-background gap-4">
        <Ionicons name="lock-closed" size={48} color={colors.muted} />
        <Text className="text-text-primary text-lg font-semibold">App Locked</Text>
        <TouchableOpacity
          onPress={authenticate}
          className="bg-primary px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-semibold">Unlock</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return <>{children}</>;
}
