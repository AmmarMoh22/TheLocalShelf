import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Users from "../Pages/Users";
import UserDetails from "../Pages/UserDetails";
import routers from "../Utils/route";

const Stack = createNativeStackNavigator();

export default function DynamicStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={routers.users}
        component={Users}
        options={{ title: "Users List" }}
      />
      <Stack.Screen
        name={routers.profile}
        component={UserDetails}
        options={{ title: "User Details" }}
      />
    </Stack.Navigator>
  );
}
