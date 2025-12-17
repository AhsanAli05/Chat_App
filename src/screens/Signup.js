import { View, Text, Button } from 'react-native';

export default function Signup({ onLogin }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Signup Screen</Text>
      <Button title="Signup" onPress={onLogin} />
    </View>
  );
}
