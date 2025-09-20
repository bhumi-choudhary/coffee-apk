import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Register from './android/app/src/main/component/auth/Register';
import Otp from './android/app/src/main/component/auth/Otp';
import CoffeeHome from './android/app/src/main/component/screens/CoffeeHome'
import NotificationScreen from './android/app/src/main/component/screens/NotificationScreen'
import SplashScreen from './android/app/src/main/component/screens/SplashScreen'
import OnboardingScreen from './android/app/src/main/component/screens/OnboardingScreen'
import OnboardingScreen_two from './android/app/src/main/component/screens/OnboardingScreen_two'
import OnboardingScreen_three from './android/app/src/main/component/screens/OnboardingScreen_three'
import NotificationDetails from './android/app/src/main/component/screens/NotificationDetails'
import Toast from 'react-native-toast-message';
import SearchScreen from './android/app/src/main/component/screens/SearchScreen'
const Stack = createStackNavigator();

const App = () => {
  return (
    <>
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }} // ✅ header hide kiya
      >
        <Stack.Screen name="screen" component={SplashScreen } />
        <Stack.Screen name="onboard" component={OnboardingScreen  } />
        <Stack.Screen name="onboard_two" component={OnboardingScreen_two  } />
        <Stack.Screen name="onboard_three" component={OnboardingScreen_three  } />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Otp" component={Otp} />
        <Stack.Screen name="Home" component={CoffeeHome} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="notify" component={NotificationScreen} />
        <Stack.Screen name="single-notify" component={NotificationDetails } />
      </Stack.Navigator>
    </NavigationContainer>
       <Toast />
    </>
    
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F2',
  },
});
