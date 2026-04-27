import { View, Text, TouchableOpacity, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";

type BaseProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  label: string;
  sublabel?: string;
};

type NavigationProps = BaseProps & {
  type: "navigation";
  onPress: () => void;
};

type ToggleProps = BaseProps & {
  type: "toggle";
  value: boolean;
  onValueChange: (v: boolean) => void;
};

type InfoProps = BaseProps & {
  type: "info";
  value: string;
};

type Props = NavigationProps | ToggleProps | InfoProps;

export function SettingsRow(props: Props) {
  const content = (
    <View className="flex-row items-center px-4 py-3.5 bg-surface gap-3">
      {props.icon && (
        <View className="w-8 h-8 rounded-lg bg-background items-center justify-center">
          <Ionicons name={props.icon} size={18} color={colors.primary} />
        </View>
      )}
      <View className="flex-1">
        <Text className="text-text-primary text-base">{props.label}</Text>
        {props.sublabel && (
          <Text className="text-text-secondary text-sm mt-0.5">{props.sublabel}</Text>
        )}
      </View>
      {props.type === "navigation" && (
        <Ionicons name="chevron-forward" size={16} color={colors.muted} />
      )}
      {props.type === "toggle" && (
        <Switch
          value={props.value}
          onValueChange={props.onValueChange}
          trackColor={{ true: colors.primary }}
        />
      )}
      {props.type === "info" && (
        <Text className="text-text-secondary text-sm">{props.value}</Text>
      )}
    </View>
  );

  if (props.type === "navigation") {
    return (
      <TouchableOpacity onPress={props.onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}
