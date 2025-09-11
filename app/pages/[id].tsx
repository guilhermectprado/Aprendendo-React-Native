import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";
import { useProdutDatabase } from "../database/useProductDatabase";

export default function DetailsProduct() {
  const params = useLocalSearchParams<{ id: string }>();
  const productDatabase = useProdutDatabase();

  const [data, setData] = useState({
    nome: "",
    quantidade: 0,
  });

  useEffect(() => {
    try {
      if (params.id) {
        productDatabase.getById(Number(params.id)).then((response) => {
          if (response) {
            setData(response);
          }
        });
      }
    } catch (error) {
      console.log(error);
    }
  }, [params.id]);

  return (
    <SafeAreaView style={styles.container}>
      <Text>ID: {params.id}</Text>
      <Text>
        Produto:
        {data.quantidade} - {data.nome}
      </Text>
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
