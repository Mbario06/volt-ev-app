import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useVehicles } from '@/context/VehicleContext';

type ActionButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  active?: boolean;
  onPress: () => void;
};

function ActionButton({ icon, label, active, onPress }: ActionButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flex: 1,
        backgroundColor: active ? '#1E3A5F' : '#1A1A1A',
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: active ? '#5DAAFF' : '#2A2A2A',
      }}>
      <Ionicons name={icon} size={24} color={active ? '#5DAAFF' : '#888'} />
      <Text style={{ color: active ? '#5DAAFF' : '#888', fontSize: 11, marginTop: 6, textAlign: 'center' }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function VehicleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { vehicles, updateVehicle } = useVehicles();
  const router = useRouter();

  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0A0A0A', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#FFF' }}>Véhicule introuvable</Text>
      </View>
    );
  }

  const batteryColor =
    vehicle.batteryPercent > 50 ? '#00E676' : vehicle.batteryPercent > 20 ? '#FFD600' : '#FF1744';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0A0A0A' }} contentContainerStyle={{ padding: 16 }}>
      {/* Vehicle visual */}
      <View
        style={{
          height: 200,
          borderRadius: 20,
          backgroundColor: '#111',
          marginBottom: 20,
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: '#1A1A1A',
        }}>
        {/* Simplified car shape */}
        <View
          style={{
            width: 220,
            height: 80,
            borderRadius: 40,
            backgroundColor: '#1E3A5F',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              width: 140,
              height: 45,
              borderRadius: 22,
              backgroundColor: '#2A6496',
              position: 'absolute',
              top: -18,
            }}
          />
          {/* Wheels */}
          <View style={{ position: 'absolute', bottom: -12, left: 30, width: 28, height: 28, borderRadius: 14, backgroundColor: '#333', borderWidth: 3, borderColor: '#555' }} />
          <View style={{ position: 'absolute', bottom: -12, right: 30, width: 28, height: 28, borderRadius: 14, backgroundColor: '#333', borderWidth: 3, borderColor: '#555' }} />
          <Text style={{ color: '#5DAAFF', fontWeight: '900', fontSize: 18, letterSpacing: 4 }}>VOLT</Text>
        </View>
        <Text style={{ color: '#555', fontSize: 12, marginTop: 24 }}>{vehicle.model}</Text>
      </View>

      {/* Vehicle name */}
      <Text style={{ color: '#FFF', fontSize: 24, fontWeight: '800', marginBottom: 4 }}>{vehicle.name}</Text>
      <Text style={{ color: '#555', fontSize: 14, marginBottom: 20 }}>
        {vehicle.locked ? 'Verrouillé' : 'Déverrouillé'}
      </Text>

      {/* Battery info */}
      <View
        style={{
          backgroundColor: '#1A1A1A',
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: '#2A2A2A',
        }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <View>
            <Text style={{ color: '#888', fontSize: 12 }}>Batterie</Text>
            <Text style={{ color: batteryColor, fontSize: 36, fontWeight: '800' }}>
              {vehicle.batteryPercent}%
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ color: '#888', fontSize: 12 }}>Autonomie</Text>
            <Text style={{ color: '#FFF', fontSize: 36, fontWeight: '800' }}>
              {vehicle.rangeKm}
              <Text style={{ color: '#888', fontSize: 14, fontWeight: '400' }}> km</Text>
            </Text>
          </View>
        </View>
        <View style={{ height: 8, backgroundColor: '#222', borderRadius: 4 }}>
          <View style={{ width: `${vehicle.batteryPercent}%`, height: 8, borderRadius: 4, backgroundColor: batteryColor }} />
        </View>
      </View>

      {/* Action buttons row 1 */}
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
        <ActionButton
          icon={vehicle.locked ? 'lock-closed' : 'lock-open'}
          label={vehicle.locked ? 'Déverrouiller' : 'Verrouiller'}
          active={!vehicle.locked}
          onPress={() => updateVehicle(vehicle.id, { locked: !vehicle.locked })}
        />
        <ActionButton
          icon="snow"
          label="Climatisation"
          active={vehicle.climateOn}
          onPress={() => updateVehicle(vehicle.id, { climateOn: !vehicle.climateOn })}
        />
      </View>

      {/* Action buttons row 2 */}
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
        <ActionButton
          icon="flash"
          label="Charge"
          active={vehicle.charging}
          onPress={() => updateVehicle(vehicle.id, { charging: !vehicle.charging })}
        />
        <ActionButton
          icon="megaphone"
          label="Klaxon"
          active={false}
          onPress={() => Alert.alert('Klaxon', 'Beep beep !')}
        />
      </View>

      {/* Go to climate screen */}
      <TouchableOpacity
        onPress={() => router.push({ pathname: '/climate', params: { id: vehicle.id } })}
        style={{
          backgroundColor: '#1E3A5F',
          borderRadius: 14,
          padding: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderWidth: 1,
          borderColor: '#5DAAFF',
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Ionicons name="thermometer" size={20} color="#5DAAFF" />
          <Text style={{ color: '#FFF', fontSize: 15, fontWeight: '600' }}>Climatisation avancée</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#5DAAFF" />
      </TouchableOpacity>
    </ScrollView>
  );
}
