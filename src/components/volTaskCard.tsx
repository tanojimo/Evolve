import { Pressable, Text, View } from "react-native";

type Props = {
  place: string;
  volunteers: number;
};

export default function VolTaskCard({ place, volunteers }: Props) {
  return (
    <View className="bg-bgLight200 flex justify-between w-full h-52 rounded-xl px-4 pt-5 pb-4">
      <View>
        <Text className="text-4xl text-textLight font-parkinsans-semiBold">
          {place}
        </Text>
        <Text className="text-lg text-textMutedLight font-parkinsans ml-1">
          • {volunteers} volunteers needed
        </Text>
      </View>
      <View className="flex flex-row items-center justify-between">
        <Text className="text-sm font-parkinsans text-textLight">
          From Tanjim
        </Text>
        <Pressable>
          <View className="w-36 h-12 bg-accent rounded-2xl flex items-center justify-center">
            <Text className="text-lg font-parkinsans">Join</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}
