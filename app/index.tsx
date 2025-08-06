import { useState } from "react";
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const [valorMensal, setValorMensal] = useState("");
  const [meses, setMeses] = useState("");
  const [taxaJuros, setTaxaJuros] = useState("");

  const [semJuros, setSemJuros] = useState(0);
  const [comJuros, setComJuros] = useState(0);

  function calcularInvestimento() {
    const v = parseFloat(valorMensal);
    const n = parseInt(meses);
    const j = (parseFloat(taxaJuros) || 0) / 100;

    if (!v || !n || j < 0) {
      Alert.alert("Erro", "Preencha todos os campos corretamente.");
      return;
    }

    const montanteSemJuros = v * n;

    // Fórmula dos juros compostos:
    const montanteComJuros = v * ((Math.pow(1 + j, n) - 1) / j);

    setSemJuros(montanteSemJuros);
    setComJuros(montanteComJuros);

    Alert.alert(
      "Resultado",
      `Valor total com juros compostos: R$ ${montanteComJuros.toFixed(2)}`
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Investimento mensal:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valorMensal}
        onChangeText={setValorMensal}
      />

      <Text style={styles.label}>Número de meses:</Text>
      <TextInput
        style={styles.input}
        placeholder="Quantos meses deseja investir"
        keyboardType="numeric"
        value={meses}
        onChangeText={setMeses}
      />

      <Text style={styles.label}>Taxa de juros ao mês (%):</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a taxa de juros"
        keyboardType="numeric"
        value={taxaJuros}
        onChangeText={setTaxaJuros}
      />

      <View style={styles.button}>
        <Button title="Simular" onPress={calcularInvestimento} color="#2f4f4f" />
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={styles.result}>
          Valor total sem juros: R$ {semJuros.toFixed(2)}
        </Text>
        <Text style={styles.result}>
          Valor total com juros compostos: R$ {comJuros.toFixed(2)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f8ff",
    flexGrow: 1,
    justifyContent: "center",
  },
  label: {
    fontSize: 18,
    color: "#2f4f4f",
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    marginTop: 20,
  },
  result: {
    fontSize: 16,
    marginVertical: 4,
    color: "#333",
  },
});