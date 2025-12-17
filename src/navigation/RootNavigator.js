import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';

import Splash from '../screens/Splash';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const [authState, setAuthState] = useState('UNKNOWN'); 
  // UNKNOWN | LOGGED_OUT | LOGGED_IN

  useEffect(() => {
    // simulate auth check (later Firebase / storage)
    setTimeout(() => {
      setAuthState('LOGGED_OUT');
    }, 1500);
  }, []);

  if (authState === 'UNKNOWN') {
    return <Splash />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {authState === 'LOGGED_IN' ? (
        <Stack.Screen name="App">
          {() => <AppNavigator onLogout={() => setAuthState('LOGGED_OUT')} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Auth">
          {() => <AuthNavigator onLogin={() => setAuthState('LOGGED_IN')} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}
