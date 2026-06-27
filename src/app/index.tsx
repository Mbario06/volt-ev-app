import { useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useVehicles, Vehicle } from '@/context/VehicleContext';

function BatteryBar({ percent }: { percent: number }) {
  return (
    <View style={{ height: 6, backgroundColor: '#222', borderRadius: 3, marginTop: 6 }}>
      <View
        style={{
          width: `${percent}%`,
          height: 6,
          borderRadius: 3,
          backgroundColor: percent > 50 ? '#00E676' : percent > 20 ? '#FFD600' : '#FF1744',
        }}
      />
    </View>
  );
}

function VehicleCard({ vehicle, onPress }: { vehicle: Vehicle; onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
      }}>
      {/* Visual placeholder for vehicle */}
      <View
        style={{
          height: 120,
          borderRadius: 12,
          backgroundColor: '#111',
          marginBottom: 16,
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}>
        <View
          style={{
            width: 160,
            height: 60,
            borderRadius: 30,
            backgroundColor: '#1E3A5F',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              width: 100,
              height: 30,
              borderRadius: 15,
              backgroundColor: '#2A6496',
              position: 'absolute',
              top: -10,
            }}
          />
          <Text style={{ color: '#5DAAFF', fontWeight: '900', fontSize: 20, letterSpacing: 4 }}>
            VOLT
          </Text>
        </View>
        <Text style={{ color: '#444', fontSize: 11, marginTop: 8 }}>{vehicle.model}</Text>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View>
          <Text style={{ color: '#FFF', fontSize: 18, fontWeight: '700' }}>{vehicle.name}</Text>
          <Text style={{ color: '#888', fontSize: 13, marginTop: 2 }}>{vehicle.rangeKm} km d'autonomie</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons
            name={vehicle.locked ? 'lock-closed' : 'lock-open'}
            size={16}
            color={vehicle.locked ? '#5DAAFF' : '#FF6B6B'}
          />
          <Text style={{ color: vehicle.locked ? '#5DAAFF' : '#FF6B6B', fontSize: 12 }}>
            {vehicle.locked ? 'Verrouillé' : 'Déverrouillé'}
          </Text>
        </View>
      </View>

      <BatteryBar percent={vehicle.batteryPercent} />
      <Text style={{ color: '#888', fontSize: 12, marginTop: 4 }}>
        {vehicle.batteryPercent}% · {vehicle.charging ? 'En charge' : 'Batterie'}
      </Text>
    </TouchableOpacity>
  );
}

export default function GarageScreen() {
  const { vehicles } = useVehicles();
  const router = useRouter();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0A0A0A' }} contentContainerStyle={{ padding: 16 }}>
      <Text style={{ color: '#5DAAFF', fontSize: 28, fontWeight: '900', marginBottom: 4, letterSpacing: 1 }}>
        VOLT
      </Text>
      <Text style={{ color: '#666', fontSize: 14, marginBottom: 24 }}>Mon Garage</Text>

      {vehicles.map((v) => (
        <VehicleCard
          key={v.id}
          vehicle={v}
          onPress={() => router.push({ pathname: '/vehicle', params: { id: v.id } })}
        />
      ))}
    </ScrollView>
  );
}
