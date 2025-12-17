import { View, Text, Button } from 'react-native';

export default function Home({ onLogout }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <Button title="Logout" onPress={onLogout} />
    </View>
  );
}
