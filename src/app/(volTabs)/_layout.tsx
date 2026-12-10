import { VolTabBar } from "@/components/volTabBar";
import { Tabs } from "expo-router";

export default function VolTabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <VolTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Tasks",
        }}
      />
      <Tabs.Screen
        name="orgs"
        options={{
          title: "Orgs",
        }}
      />
      <Tabs.Screen
        name="announcements"
        options={{
          title: "Updates",
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
        }}
      />
    </Tabs>
  );
}
