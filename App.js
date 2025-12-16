import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Camera } from 'lucide-react-native';

const App = () => {
  return (
    <View>
      <Text>App</Text>
      <Camera color="red" size={48} />
      <Camera color="red" size={48} />
      <Camera color="red" size={48} />
      <Camera color="red" size={48} />
      <Camera color="red" size={48} />
      <Camera color="red" size={48} />
    </View>
  )
}

export default App

const styles = StyleSheet.create({})