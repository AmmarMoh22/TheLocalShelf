import "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import DynamicDrawer from "./Navigation/dynamicDrawer";

export default function App() {
  return (
    <>
      <StatusBar hidden />
      <NavigationContainer>
        <DynamicDrawer />
      </NavigationContainer>
    </>
  );
}
