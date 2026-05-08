import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import routers from "../Utils/route";
import BookDetails from "../Pages/BookDetails";

const Stack = createStackNavigator();

const BookDetailsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={routers.bookDetails} component={BookDetails} />
  </Stack.Navigator>
);

export default BookDetailsStack;
