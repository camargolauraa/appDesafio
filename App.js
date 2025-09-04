import React, { Component } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Switch,
  Button,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import Slider from "@react-native-community/slider";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: "",
      sexo: 1,
      valor: 0,
      perfil: 1,
    };
  }

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}> byron.banco </Text>

        <Text style={styles.texto}>Nome:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          underlineColorAndroid="transparent"
          onChangeText={(nome) => this.setState({ nome })}
        />

        <Text style={[styles.texto, { marginBottom: -30 }]}>Sexo:</Text>
        <Picker
          selectedValue={this.state.sexo}
          onValueChange={(itemValue, itemIndex) =>
            this.setState({ sexo: itemValue })
          }
        >
          <Picker.Item key={1} value={1} label="Masculino" />
          <Picker.Item key={2} value={2} label="Feminino" />
        </Picker>

        <Slider
          style={styles.slider}
          value={this.state.valor}
          onValueChange={(valor) => this.setState({ valor })}
          minimumValue={0}
          maximumValue={10000}
          step={100}
          minimumTrackTintColor="#2f9df8"
          maximumTrackTintColor="#ccc"
          thumbTintColor="#2f9df8"
        />
        <Text style={styles.texto}>R$ {this.state.valor.toFixed(0)}</Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 20,
            margin: 20,
          }}
        >
          <Text style={styles.texto}>Estudante</Text>
          <Switch
            style={{ marginBottom: -20 }}
            value={this.state.perfil === 2}
            onValueChange={(valorSwitch) =>
              this.setState({ perfil: valorSwitch ? 2 : 1 })
            }
            trackColor={{ false: "#ccc", true: "#2f9df8" }}
            thumbColor={this.state.perfil === 2 ? "#1b82d1" : "#f4f3f4"}
          />
        </View>

        <Button
          style={styles.buttonContainer}
          title="Abrir Conta"
          onPress={() => {
            const { nome, sexo, valor, perfil } = this.state;
            const sexoLabel = sexo === 1 ? "Masculino" : "Feminino";
            const perfilLabel = perfil === 2 ? "Estudante" : "Comum";
            Alert.alert(
              "Dados do Perfil",
              `Nome: ${nome}\nSexo: ${sexoLabel}\nLimite do cartão: ${valor}\nPerfil: ${perfilLabel}`
            );
          }}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  input: {
    height: 45,
    borderColor: "#2f9df8ff",
    borderWidth: 1,
    borderRadius: 8,
    margin: 12,
    padding: 10,
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    textAlign: "center",
    marginTop: 15,
    marginBottom: 20,
    fontWeight: "bold",
    color: "#2f9df8ff",
  },
  texto: {
    fontSize: 25,
    textAlign: "center",
    marginTop: 20,
    color: "#000000",
  },
  buttonContainer: {
    marginTop: 20,
    borderRadius: 8,
    overflow: "hidden",
  },
});

export default App;
