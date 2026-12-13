import app from "./app.js";
import { AppDataSource } from "./config/database_postgres.js";

const port = process.env.PORT || 3001;

try {
  await AppDataSource.initialize();
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
} catch (error) {
  console.error("Nao foi possivel conectar ao banco de dados:", error);
  process.exit(1);
}
