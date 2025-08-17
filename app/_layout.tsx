import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="main-menu" />
        <Stack.Screen name="institutional" />
        <Stack.Screen name="web-search" />
        <Stack.Screen name="messages/index" />
        <Stack.Screen name="messages/form" />
        <Stack.Screen name="messages/display" />
      </Stack>
    </>
  );
}