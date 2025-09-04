import React, { Component } from "react";
import { StyleSheet, Text, View, TextInput } from "react-native";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: "",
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

        <Text style={styles.texto}>
          Perfil do cliente:
          {this.state.nome}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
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
