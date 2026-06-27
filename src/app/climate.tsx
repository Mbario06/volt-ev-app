import Slider from '@react-native-community/slider';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useVehicles } from '@/context/VehicleContext';

type ToggleRowProps = {
  label: string;
  value: boolean;
  onToggle: () => void;
};

function ToggleRow({ label, value, onToggle }: ToggleRowProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#1A1A1A',
      }}>
      <Text style={{ color: '#CCC', fontSize: 15 }}>{label}</Text>
      <TouchableOpacity
        onPress={onToggle}
        style={{
          width: 50,
          height: 28,
          borderRadius: 14,
          backgroundColor: value ? '#5DAAFF' : '#333',
          justifyContent: 'center',
          padding: 3,
        }}>
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: '#FFF',
            alignSelf: value ? 'flex-end' : 'flex-start',
          }}
        />
      </TouchableOpacity>
    </View>
  );
}

export default function ClimateScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { vehicles, updateVehicle } = useVehicles();

  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0A0A0A', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#FFF' }}>Véhicule introuvable</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0A0A0A' }} contentContainerStyle={{ padding: 16 }}>
      {/* Header info */}
      <Text style={{ color: '#FFF', fontSize: 20, fontWeight: '700', marginBottom: 2 }}>{vehicle.name}</Text>
      <Text style={{ color: '#555', fontSize: 13, marginBottom: 24 }}>Contrôle climatisation</Text>

      {/* Temperature display */}
      <View
        style={{
          backgroundColor: '#1A1A1A',
          borderRadius: 20,
          padding: 24,
          marginBottom: 20,
          alignItems: 'center',
          borderWidth: 1,
          borderColor: '#2A2A2A',
        }}>
        <Ionicons name="thermometer-outline" size={32} color="#5DAAFF" />
        <Text style={{ color: '#888', fontSize: 14, marginTop: 8, marginBottom: 4 }}>Température cible</Text>
        <Text style={{ color: '#FFF', fontSize: 56, fontWeight: '800' }}>
          {vehicle.targetTemp}
          <Text style={{ color: '#888', fontSize: 24, fontWeight: '400' }}>°C</Text>
        </Text>

        <Slider
          style={{ width: '100%', height: 40, marginTop: 8 }}
          minimumValue={15}
          maximumValue={30}
          step={1}
          value={vehicle.targetTemp}
          onValueChange={(val) => updateVehicle(vehicle.id, { targetTemp: val })}
          minimumTrackTintColor="#5DAAFF"
          maximumTrackTintColor="#333"
          thumbTintColor="#5DAAFF"
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: -4 }}>
          <Text style={{ color: '#555', fontSize: 12 }}>15°C</Text>
          <Text style={{ color: '#555', fontSize: 12 }}>30°C</Text>
        </View>
      </View>

      {/* Preheat / Cool buttons */}
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
        <TouchableOpacity
          onPress={() => {
            const newTemp = Math.min(30, vehicle.targetTemp + 2);
            updateVehicle(vehicle.id, { targetTemp: newTemp, climateOn: true });
          }}
          style={{
            flex: 1,
            backgroundColor: '#3D1F00',
            borderRadius: 14,
            padding: 16,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#FF6B00',
          }}>
          <Ionicons name="flame" size={28} color="#FF6B00" />
          <Text style={{ color: '#FF6B00', fontWeight: '600', marginTop: 6 }}>Préchauffer</Text>
          <Text style={{ color: '#666', fontSize: 11, marginTop: 2 }}>+2°C</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            const newTemp = Math.max(15, vehicle.targetTemp - 2);
            updateVehicle(vehicle.id, { targetTemp: newTemp, climateOn: true });
          }}
          style={{
            flex: 1,
            backgroundColor: '#001F3D',
            borderRadius: 14,
            padding: 16,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#5DAAFF',
          }}>
          <Ionicons name="snow" size={28} color="#5DAAFF" />
          <Text style={{ color: '#5DAAFF', fontWeight: '600', marginTop: 6 }}>Refroidir</Text>
          <Text style={{ color: '#666', fontSize: 11, marginTop: 2 }}>-2°C</Text>
        </TouchableOpacity>
      </View>

      {/* Toggles */}
      <View
        style={{
          backgroundColor: '#1A1A1A',
          borderRadius: 16,
          paddingHorizontal: 16,
          borderWidth: 1,
          borderColor: '#2A2A2A',
        }}>
        <ToggleRow
          label="Siège chauffant conducteur"
          value={vehicle.seatHeatDriver}
          onToggle={() => updateVehicle(vehicle.id, { seatHeatDriver: !vehicle.seatHeatDriver })}
        />
        <ToggleRow
          label="Siège chauffant passager"
          value={vehicle.seatHeatPassenger}
          onToggle={() => updateVehicle(vehicle.id, { seatHeatPassenger: !vehicle.seatHeatPassenger })}
        />
        <ToggleRow
          label="Climatisation active"
          value={vehicle.climateOn}
          onToggle={() => updateVehicle(vehicle.id, { climateOn: !vehicle.climateOn })}
        />
      </View>
    </ScrollView>
  );
}
