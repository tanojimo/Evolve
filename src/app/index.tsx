import { Button, ScrollView, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 mt-9 mb-7">
      <View className="h-[6.5rem] w-full flex flex-row-reverse items-center px-6">
        <View className="aspect-square h-14 rounded-full border-2 border-nt500"></View>
      </View>
      <ScrollView className="mx-4">
        <View className="bg-nt300 flex justify-between w-full h-52 rounded-xl px-4 pt-5">
          <View className="bg-red-400">
            <Text className="text-4xl font-parkinsans-semiBold">
              Room No 503
            </Text>
            <Text className="text-lg text-nt500 font-parkinsans">
              2 voluntees needed
            </Text>
          </View>
          <View className="bg-green-500">
            <Button title="WOW"></Button>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
