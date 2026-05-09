import { createDrawerNavigator } from "@react-navigation/drawer";
import Home from "../Pages/Home";
import Favourites from "../Pages/Favourites"; // ← add
import DynamicStack from "./dynamicStack";
import routers from "../Utils/route";

const Drawer = createDrawerNavigator();

export default function DynamicDrawer() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: true }}>
      <Drawer.Screen name={routers.home} component={Home} />
      <Drawer.Screen name={routers.users} component={DynamicStack} />
      <Drawer.Screen name={routers.favourites} component={Favourites} />
    </Drawer.Navigator>
  );
}
