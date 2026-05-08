import { createDrawerNavigator } from "@react-navigation/drawer";
import Home from "../Pages/Home";
import DynamicStack from "./dynamicStack";
import routers from "../Utils/route";

const Drawer = createDrawerNavigator();

export default function DynamicDrawer() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name={routers.home} component={Home} />
      <Drawer.Screen name={routers.users} component={DynamicStack} />
    </Drawer.Navigator>
  );
}
