import { useSQLiteContext } from "expo-sqlite";

export interface IProducDatabase {
  id: number;
  nome: string;
  quantidade: number;
}

// Omit serve para 'remover' uma chave de uma tipagem
export function useProdutDatabase() {
  const database = useSQLiteContext();

  async function create(data: Omit<IProducDatabase, "id">) {
    const statement = await database.prepareAsync(
      "INSERT INTO products (nome, quantidade) VALUES ($nome, $quantidade)"
    );

    try {
      const result = await statement.executeAsync({
        $nome: data.nome,
        $quantidade: data.quantidade,
      });

      const insertedRowId = result.lastInsertRowId.toString();

      return { insertedRowId };
    } catch (error) {
      throw error;
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function searchByName(nome: string) {
    const query = "SELECT * FROM products WHERE nome LIKE ?";

    try {
      const result = await database.getAllAsync<IProducDatabase>(
        query,
        `%${nome}%`
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  async function getById(id: number) {
    const query = "SELECT * FROM products WHERE id = " + id;

    try {
      const result = await database.getFirstAsync<IProducDatabase>(query);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async function update(data: IProducDatabase) {
    const statement = await database.prepareAsync(
      "UPDATE products SET nome = $nome, quantidade = $quantidade WHERE id = $id"
    );

    try {
      await statement.executeAsync({
        $id: data.id,
        $nome: data.nome,
        $quantidade: data.quantidade,
      });
    } catch (error) {
      throw error;
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function remove(id: number) {
    try {
      await database.execAsync("DELETE FROM products WHERE id = " + id);
    } catch (error) {
      throw error;
    }
  }

  return { create, searchByName, update, remove, getById };
}
