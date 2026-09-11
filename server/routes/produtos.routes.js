import express from "express";
import validarCadastro from "../middlewares/validateCreate.js";
import { CadastrarProduto } from "../controllers/produtos_controller.js";
import { ListarProdutos } from "../controllers/produtos_controller.js";

const produtosRoutes = express.Router();

produtosRoutes.post("/", validarCadastro, CadastrarProduto);
produtosRoutes.get("/", ListarProdutos);

export default produtosRoutes;
