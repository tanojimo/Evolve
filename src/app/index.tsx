import VolTaskCard from "@/components/volTaskCard";
import { ScrollView, View } from "react-native";

export default function Index() {
  return (
    <View className="bg-bgLight100 flex-1">
      <View className="flex-1 mt-9 mb-7">
        <View className="h-[6.5rem] w-full flex flex-row-reverse items-center px-6">
          <View className="aspect-square h-14 rounded-full border-2 border-textMutedLight"></View>
        </View>
        <ScrollView className="mx-4">
          <VolTaskCard place="Central Hall" volunteers={1} />
        </ScrollView>
      </View>
    </View>
  );
}
