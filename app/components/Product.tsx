import { MaterialIcons } from "@expo/vector-icons";
import {
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

type Props = PressableProps & {
  data: {
    nome: string;
    quantidade: number;
  };

  onOpen: () => void;
  onDelete: () => void;
};

export default function Product({ data, onOpen, onDelete, ...rest }: Props) {
  return (
    <Pressable {...rest} style={styles.container}>
      <Text style={styles.text}>
        {data.quantidade} - {data.nome}
      </Text>

      <TouchableOpacity onPress={onOpen}>
        <MaterialIcons name="visibility" size={24} color="green" />
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete}>
        <MaterialIcons name="delete" size={24} color="red" />
      </TouchableOpacity>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#CECECE",
    padding: 24,
    borderRadius: 5,
    gap: 12,
    flexDirection: "row",
    // justifyContent: "space-between",
  },
  text: {
    flex: 1,
  },
});
