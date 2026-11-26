import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar, TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import DashboardScreen from './screens/DashboardScreen';
import DetailsScreen from './screens/DetailsScreen';
import SettingsScreen from './screens/SettingsScreen'; // New sub-module
import { colors,styles } from './styles';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={colors.bgDark} />
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.bgDark,
            shadowColor: 'transparent',
            elevation: 0,
          },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { fontWeight: '600' },
          cardStyle: { backgroundColor: colors.bgDark }
        }}
      >
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={({ navigation }) => ({ 
            title: 'MeteoPulse Hub',
            headerRight: () => (
              <TouchableOpacity 
                style={{ marginRight: 20 }} 
                onPress={() => navigation.navigate('Settings')}
              >
                <Text style={styles.settingstext}>Settings</Text>
              </TouchableOpacity>
            )
          })}
        />
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ title: 'Deep Metrics' }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen} 
          options={{ title: 'Configuration' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}