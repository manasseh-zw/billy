import { Button } from "heroui-native";
import { View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Button onPress={() => console.log("HeroUI Native works!")}>
        Get Started
      </Button>
    </View>
  );
}
