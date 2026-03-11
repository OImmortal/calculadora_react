import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Grid, Row } from "react-native-easy-grid";

export default function Home() {
  const [value1, setValue1] = useState("0");
  const [operator, setOperator] = useState("");
  const [value2, setValue2] = useState("");

  let buttonsExtra = [
    {
      col4: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => adicionarValor("0")}
        >
          <Text style={styles.buttonText}>0</Text>
        </TouchableOpacity>
      ),
      col5: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("+")}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      ),
      col6: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("-")}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
      ),
    },
    {
      col4: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => adicionarValor(".")}
        >
          <Text style={styles.buttonText}>.</Text>
        </TouchableOpacity>
      ),
      col5: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("*")}
        >
          <Text style={styles.buttonText}>*</Text>
        </TouchableOpacity>
      ),
      col6: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("/")}
        >
          <Text style={styles.buttonText}>/</Text>
        </TouchableOpacity>
      ),
    },
    {
      col4: (
        <TouchableOpacity
          style={styles.button}
          onPress={() => operationUse("√")}
        >
          <Text style={styles.buttonText}>√</Text>
        </TouchableOpacity>
      ),
      col5: (
        <TouchableOpacity style={styles.button} onPress={clearScreen}>
          <Text style={styles.buttonText}>CLS</Text>
        </TouchableOpacity>
      ),
    },
  ];

  function realizarOperacao() {
    switch (operator) {
      case "+":
        return Number(value1) + Number(value2);
      case "-":
        return Number(value1) - Number(value2);
      case "*":
        return Number(value1) * Number(value2);
      case "/":
        return Number(value1) / Number(value2);
      case "√":
        return Math.sqrt(Number(value1));

      default:
        return 0;
    }
  }

  function operationUse(value: string) {
    switch (value) {
      case "+":
      case "-":
      case "*":
      case "/":
        if (operator === "") {
          setOperator(value);
          break;
        }

        setValue1(realizarOperacao().toString());
        setOperator(value);
        setValue2("");

        break;
      case "√":
        if (operator === "") {
          setOperator(value);
          break;
        }
        break;
    }
  }

  function adicionarValor(valor: any) {
    if (operator === "") {
      setValue1((prev) => {
        if (prev === "0" && valor !== ".") {
          return valor.toString();
        }

        if (prev.includes(".") && valor === ".") {
          return prev;
        }

        return prev + valor.toString();
      });
    } else {
      setValue2((prev) => {
        if (prev === "0" && valor !== ".") {
          return valor.toString();
        }

        if (prev.includes(".") && valor === ".") {
          return prev;
        }

        return prev + valor.toString();
      });
    }
  }

  function renderMatrizButton() {
    let matrix: React.ReactNode[][] = [];

    // block.push(<View style={styles.keyboardLine}></View>);
    for (let i = 0; i < 3; i++) {
      let row: React.ReactNode[] = [];
      for (let j = 0; j < 6; j++) {
        let numeroDoBotao = i * 3 + j + 1;
        let button = (
          <TouchableOpacity
            style={styles.button}
            onPress={() => adicionarValor(numeroDoBotao)}
          >
            <Text style={styles.buttonText}>{numeroDoBotao}</Text>
          </TouchableOpacity>
        );

        if (j < 3) row.push(button);
        if (j === 3) row.push(buttonsExtra[i].col4);
        if (j === 4) row.push(buttonsExtra[i].col5);
        if (j === 5) row.push(buttonsExtra[i].col6);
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
              <View key={btnIndex} style={{ flex: 1 }}>
                {button}
              </View>
            ))}
          </Row>
        ))}
      </Grid>
    );

    return viewGrid;
  }

  function equalsButtonFunc() {
    if (operator !== "" && value1 !== "" && value2 !== "") {
      setValue1(realizarOperacao().toString());
      setValue2("");
      setOperator("");
    } else if (operator === "√" && value1 !== "") {
      setValue1(realizarOperacao().toString());
      setValue2("");
      setOperator("");
    }
  }

  function clearScreen() {
    setValue1("0");
    setValue2("");
    setOperator("");
  }

  let return1 = value1 + operator + value2;
  let return2 = operator + value1;

  return (
    <View style={styles.container}>
      {/* Área do Display */}
      <View style={styles.displayContainer}>
        <Text style={styles.contadorScreen}>
          {operator !== "√" ? return1 : return2}
        </Text>
      </View>

      {/* Área do Teclado */}
      <View style={styles.keyboardContainer}>
        {renderMatrizButton()}

        <TouchableOpacity
          style={[styles.button, styles.buttonEquals]}
          onPress={equalsButtonFunc}
        >
          <Text style={styles.buttonEqualsText}>=</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6", // Fundo cinza bem claro e moderno
  },

  // Área onde os números aparecem
  displayContainer: {
    flex: 1, // Mantemos peso 1 para o display
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 30,
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 20,
  },

  // Área do teclado
  keyboardContainer: {
    flex: 2.5, // Damos um peso muito maior para o teclado dominar a tela
    paddingHorizontal: 15,
    paddingBottom: 40,
  },

  contadorScreen: {
    fontSize: 48,
    fontWeight: "300",
    color: "#1F2937",
  },

  // Estilo base dos botões
  button: {
    flex: 1, // Isso faz o botão preencher todo o espaço vertical/horizontal disponível na linha
    margin: 6,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16, // Um arredondamento mais suave, estilo card
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },

  // Botão de igual (Destaque)
  buttonEquals: {
    backgroundColor: "#3B82F6",
    marginTop: 10,
    maxHeight: 80,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  // Texto dentro dos botões
  buttonText: {
    fontSize: 24,
    color: "#374151",
    fontWeight: "500",
  },

  // Texto do botão de igual
  buttonEqualsText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },
});
