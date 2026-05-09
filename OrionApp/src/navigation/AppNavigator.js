import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import C from '../constants/colors';

import HomeScreen from '../screens/HomeScreen';
import VoiceScreen from '../screens/VoiceScreen';
import ChatScreen from '../screens/ChatScreen';
import PlanScreen from '../screens/PlanScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F3E8FF' }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
          tabBarIcon: ({ focused }) => {
            const icons = {
              Home: 'home',
              Calendar: 'calendar',
              Voice: 'sparkles',
              Chat: 'chatbubble-ellipses',
              Profile: 'settings',
            };
            const iconName = icons[route.name];

            if (route.name === 'Voice') {
              return (
                <View style={styles.centerTabIcon}>
                  <Icon name={iconName} size={28} color="#FFF" />
                </View>
              );
            }
            return <Icon name={iconName} size={22} color={focused ? C.text : C.subText} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Calendar" component={PlanScreen} />
        <Tab.Screen name="Voice" component={VoiceScreen} />
        <Tab.Screen name="Chat" component={ChatScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainTabs} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute', bottom: 24, left: 24, right: 24,
    height: 72, backgroundColor: '#FFF', borderRadius: 36,
    borderTopWidth: 0, paddingBottom: 0,
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08, shadowRadius: 20, elevation: 10,
  },
  centerTabIcon: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: C.purple,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.purple, shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, shadowRadius: 15, elevation: 8,
  },
});
