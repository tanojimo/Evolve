// import { useTheme } from "@react-navigation/native";
import Foundation from "@expo/vector-icons/Foundation";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { Pressable, Text, View } from "react-native";

type Props = {
  state: any;
  descriptors: any;
  navigateToTab: (routeKey: string) => void;
  insets: {
    bottom: number;
  };
};

export function VolTabBar({
  state,
  descriptors,
  navigateToTab,
  insets,
}: Props) {
  // const { colors } = useTheme();

  type TabName = "index" | "orgs" | "announcements" | "account";

  const icons: Record<TabName, (props: { color: string }) => React.ReactNode> =
    {
      index: (props: any) => (
        <Octicons name="tasklist" size={24} color={props.color} {...props} />
      ),
      orgs: (props: any) => (
        <MaterialIcons
          name="contacts"
          size={24}
          color={props.color}
          {...props}
        />
      ),
      announcements: (props: any) => (
        <Foundation name="megaphone" size={24} color={props.color} {...props} />
      ),
      account: (props: any) => (
        <MaterialIcons
          name="contacts"
          size={24}
          color={props.color}
          {...props}
        />
      ),
    };

  return (
    <View
      style={{
        marginBottom: insets.bottom,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 10,
        shadowOpacity: 0.1,
        elevation: 6,
      }}
      className="flex-row absolute bottom-3 self-center mx-8 bg-bgLight200 rounded-3xl justify-between items-center "
    >
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        return (
          <Pressable
            key={route.key}
            onPress={() => navigateToTab(route.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            className="flex-1 justify-center items-center py-4"
          >
            {icons[route.name as TabName]({
              color: "#000000",
            })}
            <Text>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
