import { View, Text } from "react-native";

type Props = {
  icon: string;
  title: string;
  subtitle?: string;
};

export function EmptyState({ icon, title, subtitle }: Props) {
  return (
    <View className="flex-1 items-center justify-center px-8 gap-3">
      <Text className="text-5xl">{icon}</Text>
      <Text className="text-text-primary text-xl font-semibold text-center">{title}</Text>
      {subtitle && (
        <Text className="text-text-secondary text-base text-center">{subtitle}</Text>
      )}
    </View>
  );
}
