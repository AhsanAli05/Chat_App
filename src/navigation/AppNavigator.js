import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ onLogout }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home">
        {(props) => <Home {...props} onLogout={onLogout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
