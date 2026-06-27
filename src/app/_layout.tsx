import { Stack } from 'expo-router';
import { VehicleProvider } from '@/context/VehicleContext';

export default function RootLayout() {
  return (
    <VehicleProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700', color: '#FFFFFF' },
          contentStyle: { backgroundColor: '#0A0A0A' },
        }}>
        <Stack.Screen name="index" options={{ title: 'Garage' }} />
        <Stack.Screen name="vehicle" options={{ title: 'Véhicule' }} />
        <Stack.Screen name="climate" options={{ title: 'Climatisation' }} />
      </Stack>
    </VehicleProvider>
  );
}
