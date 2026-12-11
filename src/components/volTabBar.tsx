// import { useTheme } from "@react-navigation/native";
import Foundation from "@expo/vector-icons/Foundation";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { useEffect } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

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

  const icons: Record<
    TabName,
    (props: { color: string; size: number }) => React.ReactNode
  > = {
    index: (props: any) => (
      <Octicons
        name="tasklist"
        size={props.size}
        color={props.color}
        {...props}
      />
    ),
    orgs: (props: any) => (
      <MaterialIcons
        name="contacts"
        size={props.size}
        color={props.color}
        {...props}
      />
    ),
    announcements: (props: any) => (
      <Foundation
        name="megaphone"
        size={props.size}
        color={props.color}
        {...props}
      />
    ),
    account: (props: any) => (
      <MaterialIcons
        name="contacts"
        size={props.size}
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
      className="flex-row absolute bottom-3 self-center mx-8 bg-bgLight200 rounded-[3rem] justify-between items-center "
    >
      {state.routes.map((route: any, index: number) => {
        const scale = useSharedValue(0);

        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        useEffect(() => {
          scale.value = withSpring(
            typeof isFocused === "boolean" ? (isFocused ? 1 : 0) : isFocused,
            { duration: 350 },
          );
        }, [scale, isFocused]);

        const animatedIconStyle = useAnimatedStyle(() => {
          const scaleValue = interpolate(scale.value, [0, 1], [1, 1.2]);
          const top = interpolate(scale.value, [0, 1], [0, 7]);
          return {
            transform: [
              {
                scale: scaleValue,
              },
            ],
            top,
          };
        });

        const animatedTextStyle = useAnimatedStyle(() => {
          const opacity = interpolate(scale.value, [0, 1], [1, 0]);
          return { opacity };
        });

        return (
          <Pressable
            key={route.key}
            onPress={() => navigateToTab(route.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            className="flex-1 justify-center items-center py-4"
          >
            <Animated.View style={animatedIconStyle}>
              {icons[route.name as TabName]({
                color: isFocused ? "#FB853C" : "#000000",
                size: 21,
              })}
            </Animated.View>
            <Animated.Text
              className={`font-parkinsans text-xs mt-1 ${isFocused ? "text-accent" : "text-textLight"}`}
              style={[animatedTextStyle]}
            >
              {label}
            </Animated.Text>
          </Pressable>
        );
      })}
    </View>
  );
}
