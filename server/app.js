import express from "express";
import cors from "cors";
import produtosRoutes from "./routes/produtos.routes.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/produtos", produtosRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
