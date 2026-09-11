import express from "express";
import validarCadastro from "../middlewares/validateCreate.js";
import { CadastrarProduto, ListarProdutos, DeletarProduto, ListarUmProduto } from "../controllers/produtos_controller.js";


const produtosRoutes = express.Router();

produtosRoutes.post("/", validarCadastro, CadastrarProduto);
produtosRoutes.get("/", ListarProdutos);
produtosRoutes.delete("/:id", DeletarProduto);
produtosRoutes.get("/:id", ListarUmProduto)

export default produtosRoutes;
