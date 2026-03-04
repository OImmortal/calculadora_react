import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Grid, Row } from "react-native-easy-grid";

export default function Home() {
  const [contador, setContador] = useState(0);

  function adicionarValor(valor: any) {
    setContador(contador + valor);
  }

  function addExtraButton(numberA: number, numberB: number) {}

  function renderMatrizButton() {
    let matrix: React.ReactNode[][] = [];

    // block.push(<View style={styles.keyboardLine}></View>);
    for (let i = 0; i < 3; i++) {
      let row: React.ReactNode[] = [];
      for (let j = 0; j < 5; j++) {
        let numeroDoBotao = i * 3 + j + 1;
        let button = (
          <TouchableOpacity
            style={styles.button}
            onPress={() => adicionarValor(numeroDoBotao)}
          >
            <Text>{numeroDoBotao}</Text>
          </TouchableOpacity>
        );

        if (j < 3) row.push(button);
        //TODO: Adicionar os botões de operção de forma dinamica
      }
      matrix.push(row);
    }

    console.log(matrix);

    let viewGrid = (
      <Grid>
        {matrix.map((row, index) => (
          <Row key={`row-${index}`}>
            {row.map((button, btnIndex) => (
              <View key={btnIndex}>{button}</View>
            ))}
          </Row>
        ))}
      </Grid>
    );

    return viewGrid;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.contadorScreen}>Contador {contador}</Text>

      <View style={styles.keyboardLine}>{renderMatrizButton()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  botao: {
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    // alignItems: "center",
    justifyContent: "space-between",
  },

  keyboard: {
    alignItems: "center",
    justifyContent: "center",
  },

  keyboardLine: {
    flexDirection: "row",
  },

  button: {
    flex: 1, // Fill available space
    margin: 5,
    alignItems: "center",
    backgroundColor: "#ddd",
    padding: 15,
  },

  contadorScreen: {
    padding: 30,
    alignItems: "baseline",
  },
});
