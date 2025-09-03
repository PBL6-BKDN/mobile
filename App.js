import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import CallScreen from './screens/CallScreen';
import SOSScreen from './screens/SOSScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Hỗ Trợ Người Khiếm Thị' }} />
        <Stack.Screen name="Call" component={CallScreen} options={{ title: 'Gọi Video' }} />
        <Stack.Screen name="SOS" component={SOSScreen} options={{ title: 'Tín Hiệu SOS' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}