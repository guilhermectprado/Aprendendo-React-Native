import { StatusBar } from "expo-status-bar";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  SafeAreaView,
} from "react-native";
import { useEffect, useState } from "react";
import Input from "./components/Input";
import {
  IProducDatabase,
  useProdutDatabase,
} from "./database/useProductDatabase";
import Product from "./components/Product";
import { router } from "expo-router";

export default function App() {
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [buscarPor, setBuscarPor] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [produtos, setProdutos] = useState<IProducDatabase[]>([]);

  const productDatabase = useProdutDatabase();

  async function create() {
    try {
      // if (!quantidade) return;
      // productDatabase.create({ nome, quantidade });

      if (isNaN(Number(quantidade))) {
        return Alert.alert(
          "Quantidade",
          "Quantidade deve ser um número inteiro."
        );
      }

      const response = await productDatabase.create({
        nome,
        quantidade: Number(quantidade),
      });

      Alert.alert("Produto cadastrado com o ID: ", response.insertedRowId);
    } catch (error) {
      console.log(error);
    }
  }

  async function list() {
    try {
      const response = await productDatabase.searchByName(buscarPor);
      setProdutos(response);
    } catch (error) {
      console.log(error);
    }
  }

  async function update() {
    try {
      if (isNaN(Number(quantidade))) {
        return Alert.alert(
          "Quantidade",
          "Quantidade deve ser um número inteiro."
        );
      }

      await productDatabase.update({
        id: Number(id),
        nome,
        quantidade: Number(quantidade),
      });

      Alert.alert("Produto atualizado");
    } catch (error) {
      console.log(error);
    }
  }

  async function remove(id: number) {
    try {
      await productDatabase.remove(id);
      list();
    } catch (error) {
      console.log(error);
    }
  }

  async function handleSave() {
    if (id) {
      update();
    } else {
      create();
    }

    setId("");
    setNome("");
    setQuantidade("");
    await list();
  }

  function details(item: IProducDatabase) {
    setNome(item.nome);
    setQuantidade(String(item.quantidade));
    setId(String(item.id));
  }

  useEffect(() => {
    list();
  }, [buscarPor]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ textAlign: "center" }}>Inicio</Text>
      <Input placeholder="Nome" onChangeText={setNome} value={nome} />
      <Input
        placeholder="Quantidade"
        onChangeText={setQuantidade}
        value={quantidade}
      />
      <Button title="Salvar" onPress={handleSave} />

      <Input
        placeholder="Buscar por"
        onChangeText={setBuscarPor}
        value={buscarPor}
      />
      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Product
            data={item}
            onPress={() => details(item)}
            onDelete={() => remove(item.id)}
            onOpen={() => router.navigate(("pages/" + item.id) as any)}
          />
        )}
        contentContainerStyle={{ gap: 12 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ebceceff",
    flex: 1,
    justifyContent: "center",
    padding: 32,
    gap: 16,
  },
});
