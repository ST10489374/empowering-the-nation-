import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import screens
import HomeScreen from './screens/HomeScreen';
import CoursesScreen from './screens/CoursesScreen';
import CourseDetailScreen from './screens/CoursesDetailScreen';
import FeeCalculatorScreen from './screens/FeeCalculatorScreen';
import ContactScreen from './screens/ContactScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#2E86AB',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'Empowering the Nation' }}
          />
          <Stack.Screen 
            name="Courses" 
            component={CoursesScreen}
            options={{ title: 'Our Courses' }}
          />
          <Stack.Screen 
            name="CourseDetail" 
            component={CourseDetailScreen}
            options={{ title: 'Course Details' }}
          />
          <Stack.Screen 
            name="FeeCalculator" 
            component={FeeCalculatorScreen}
            options={{ title: 'Calculate Fees' }}
          />
          <Stack.Screen 
            name="Contact" 
            component={ContactScreen}
            options={{ title: 'Contact Us' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}