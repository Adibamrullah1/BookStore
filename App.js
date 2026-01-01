import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import FormScreen from './src/screens/FormScreen';
import { BookProvider } from './src/context/BookContext';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <BookProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: {
                backgroundColor: 'white',
                elevation: 0, // Remove shadow on Android
                shadowOpacity: 0, // Remove shadow on iOS
                borderBottomWidth: 1,
                borderBottomColor: '#F3F4F6',
              },
              headerTintColor: '#1F2937',
              headerTitleStyle: {
                fontWeight: '800',
                fontSize: 18,
              },
              headerBackTitleVisible: false,
            }}
          >
            <Stack.Screen 
              name="Home" 
              component={HomeScreen} 
              options={{ title: 'Bookstore' }}
            />
            <Stack.Screen 
              name="Detail" 
              component={DetailScreen} 
              options={{ title: 'Detail Buku' }}
            />
            <Stack.Screen 
              name="Form" 
              component={FormScreen} 
              options={({ route }) => ({ 
                title: route.params?.book ? 'Edit Buku' : 'Tambah Buku' 
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </BookProvider>
    </SafeAreaProvider>
  );
}
