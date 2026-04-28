import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function Jogo() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* 🔙 BOTÃO DE VOLTA */}
      <TouchableOpacity style={styles.botao} onPress={() => router.replace('/')}>
        <Text style={styles.textoBotao}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>⚽ FINAL DE FUTSAL</Text>

      <View style={styles.card}>
        <View style={styles.linha}>
          <Text style={styles.time}>🇧🇷 Brasil</Text>
          <Text style={styles.gol}>3</Text>
        </View>

        <View style={styles.divisor} />

        <View style={styles.linha}>
          <Text style={styles.time}>🇦🇷 Argentina</Text>
          <Text style={styles.gol}>2</Text>
        </View>
      </View>

      <Text style={styles.status}>🔥 Jogo Encerrado</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center"
  },

  // 🔙 botão
  botao: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "#22c55e",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    zIndex: 10
  },
  textoBotao: {
    color: "#000",
    fontWeight: "bold"
  },

  titulo: {
    color: "#22c55e",
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold"
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 25,
    borderRadius: 15,
    width: "80%",
    elevation: 5 // sombra Android
  },

  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15
  },

  divisor: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 10
  },

  time: {
    color: "#fff",
    fontSize: 18
  },

  gol: {
    color: "#22c55e",
    fontSize: 32,
    fontWeight: "bold"
  },

  status: {
    marginTop: 20,
    color: "#facc15",
    fontSize: 16
  }
});