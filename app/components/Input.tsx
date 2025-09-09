import { TextInput, TextInputProps } from "react-native";

export default function Input({ ...rest }: TextInputProps) {
  return (
    <TextInput
      style={{
        height: 54,
        borderWidth: 1,
        borderColor: "#999",
        paddingHorizontal: 12,
      }}
      {...rest}
    />
  );
}
