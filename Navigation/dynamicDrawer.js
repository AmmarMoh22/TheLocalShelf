import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import MainTabs from "./MainTabs";
import BookDetailsStack from "./BookDetailsStack";

const Drawer = createDrawerNavigator();

const DynamicDrawer = () => (
  <Drawer.Navigator
    screenOptions={{ headerShown: false, drawerActiveTintColor: "#007bff" }}
  >
    <Drawer.Screen
      name="Main"
      component={MainTabs}
      options={{ title: "Browse" }}
    />
    <Drawer.Screen
      name="Details"
      component={BookDetailsStack}
      options={{ title: "Book Details" }}
    />
  </Drawer.Navigator>
);

export default DynamicDrawer;
