import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View>
      <Text>Tela Home</Text>
      <Button title="Ver Jogadores" onPress={() => router.push('/lista')} />
    </View>
  );
}