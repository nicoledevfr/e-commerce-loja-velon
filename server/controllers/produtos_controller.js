import { AppDataSource } from "../config/database_postgres.js";
import { ProdutoEntity } from "../entities/produto.entity.js";

export async function CadastrarProduto(request, response) {
    const produtosRepository = AppDataSource.getRepository(ProdutoEntity);
    const dados = request.body;
    const produtoCriado = await produtosRepository.save(dados);

    return response.status(201).send(produtoCriado);
}

export async function ListarProdutos(request, response) {
    const dados = request.body
    const produtosRepository = AppDataSource.getRepository(ProdutoEntity);
    const produtos = await produtosRepository.find()
    return response.status(200).json(produtos)
}