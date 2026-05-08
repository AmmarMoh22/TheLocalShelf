import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import routers from "../Utils/route";
import Home from "../Pages/Home";
import Discover from "../Pages/Discover";
import Library from "../Pages/Library";

const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: "#007bff",
      tabBarInactiveTintColor: "#999",
    }}
  >
    <Tab.Screen
      name={routers.home}
      component={Home}
      options={{ title: "Home" }}
    />
    <Tab.Screen
      name={routers.discover}
      component={Discover}
      options={{ title: "Discover" }}
    />
    <Tab.Screen
      name={routers.library}
      component={Library}
      options={{ title: "Library" }}
    />
  </Tab.Navigator>
);

export default MainTabs;
