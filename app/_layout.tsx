import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import './globals.css';
export default function RootLayout() {
  return (
    <>
          <StatusBar hidden={true} />   {/*TO HIDE THE BATTERY PERCENTAGEN + TIME  */}
          
    <Stack>
      {/*STACK.SCREEN IS TO HIDE THE DEFAULT TOP HEADER GIVEN ON APP START */}
      <Stack.Screen
      name="(tabs)"
      options={{headerShown:false}}
      />
      <Stack.Screen
      name="index"
      options={{
        headerShown:false,
         title: "Home Screen" 

      }}
      />

      <Stack.Screen
      name="movie/[id]"
      options={{headerShown:false}}
      />
      {/*STACK.SCREEN IS TO HIDE THE DEFAULT TOP HEADER GIVEN ON APP END */}
    </Stack>
    </>
  )
  
}
