import React, { Component } from "react";
import { StyleSheet, Text, View, TextInput } from "react-native";
import { Picker } from "@react-native-picker/picker";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: "",
      sexo: 1,
    };
  }

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}> byron.banco </Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          underlineColorAndroid="transparent"
          onChangeText={(nome) => this.setState({ nome })}
        />

        <Picker
          selectedValue={this.state.sexo}
          onValueChange={(itemValue, itemIndex) =>
            this.setState({ sexo: itemValue })
          }
        >
          <Picker.Item key={1} value={1} label="Masculino" />
          <Picker.Item key={2} value={2} label="Feminino" />
        </Picker>

        <Text style={styles.texto}>
          Perfil do cliente:
          {this.state.nome}
          {this.state.sexo === 1 ? " (Masculino)" : " (Feminino)"}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    backgroundColor: "#fff",
  },
  input: {
    height: 45,
    borderColor: "gray",
    borderWidth: 1,
    margin: 12,
    padding: 10,
    fontSize: 20,
  },
  titulo: {
    fontSize: 30,
    textAlign: "center",
    marginTop: 20,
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
});

export default App;
