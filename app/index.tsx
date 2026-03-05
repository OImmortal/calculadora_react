import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Grid, Row } from "react-native-easy-grid";

export default function Home() {
  const [contador, setContador] = useState(0);

  const [value1, setValue1] = useState("");
  const [operator, setOperator] = useState("");
  const [value2, setValue2] = useState("");

  let buttonsExtra = [
    {
      col4: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("+")}
        >
          <Text>+</Text>
        </TouchableOpacity>
      ),
      col5: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("-")}
        >
          <Text>-</Text>
        </TouchableOpacity>
      ),
    },
    {
      col4: (
        <TouchableOpacity style={styles.button}>
          <Text>*</Text>
        </TouchableOpacity>
      ),
      col5: (
        <TouchableOpacity style={styles.button}>
          <Text>/</Text>
        </TouchableOpacity>
      ),
    },
    {
      col4: (
        <TouchableOpacity style={styles.button}>
          <Text>0</Text>
        </TouchableOpacity>
      ),
      col5: (
        <TouchableOpacity style={styles.button}>
          <Text>√</Text>
        </TouchableOpacity>
      ),
    },
  ];

  function operationUse(value: string) {
    switch (value) {
      case "+":
      case "-":
        if (operator == "") {
          setOperator(value);
          break;
        }

        break;
    }
  }

  function realizarOperacao() {
    switch (operator) {
      case "+":
        return Number(value1) + Number(value2);
      case "-":
        return Number(value1) - Number(value2);
    }
  }

  function adicionarValor(valor: any) {
    if (operator == "") setValue1((prev) => prev + valor.toString());
    else setValue2((prev) => prev + valor.toString());
  }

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
        if (j == 3) row.push(buttonsExtra[i].col4);
        if (j == 4) row.push(buttonsExtra[i].col5);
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
      <Text style={styles.contadorScreen}>
        Contador {value1} {operator} {value2}
      </Text>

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
