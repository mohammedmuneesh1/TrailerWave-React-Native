import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
    className="flex-1 items-center justify-center "
    >
      <Text className="text-5xl font-bold text-dark-200  text-center ">welcome to my screen</Text>
      <Link href="/(tabs)/saved">WELCOME TO THE TABS </Link>
      
    </View>
  );
}
