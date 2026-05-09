import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import DynamicDrawer from "./Navigation/dynamicDrawer";
import { FavouritesProvider } from "./Utils/FavouritesContext"; // ← add

export default function App() {
  return (
    <FavouritesProvider>
      <StatusBar hidden />
      <NavigationContainer>
        <DynamicDrawer />
      </NavigationContainer>
    </FavouritesProvider>
  );
}
