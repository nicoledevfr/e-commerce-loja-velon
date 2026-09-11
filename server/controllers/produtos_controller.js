import { AppDataSource } from "../config/database_postgres.js";
import { ProdutoEntity } from "../entities/produto.entity.js";
import {
  BAD_REQUEST_ERROR,
  CREATED_SUCCESS_REQUEST,
  NOT_FOUND_ERROR,
  SUCCESS_REQUEST,
} from "../constants/server.js";
export async function CadastrarProduto(request, response) {
  const produtosRepository = AppDataSource.getRepository(ProdutoEntity);
  const dados = request.body;
  const produtoCriado = await produtosRepository.save(dados);

  return response.status(CREATED_SUCCESS_REQUEST).send(produtoCriado);
}

export async function ListarProdutos(request, response) {
  const produtosRepository = AppDataSource.getRepository(ProdutoEntity);
  const produtos = await produtosRepository.find();
  return response.status(SUCCESS_REQUEST).json(produtos);
}

export async function ListarUmProduto(request, response) {
  const idRecebido = Number(request.params.id);

  if (!Number.isInteger(idRecebido) || idRecebido <= 0) {
    return response.status(BAD_REQUEST_ERROR).json({
      mensagem: "O id do produto deve ser um numero inteiro positivo.",
    });
  }

  const produtosRepository = AppDataSource.getRepository(ProdutoEntity);
  const produto = await produtosRepository.findOneBy({ id: idRecebido });

  if (!produto) {
    return response.status(NOT_FOUND_ERROR).json({
      mensagem: `Produto com id ${idRecebido} nao encontrado.`,
    });
  }

  return response.status(SUCCESS_REQUEST).json(produto);
}

export async function DeletarProduto(request, response) {
  const idRecebido = Number(request.params.id);

  if (!Number.isInteger(idRecebido) || idRecebido <= 0) {
    return response.status(BAD_REQUEST_ERROR).json({
      mensagem: "O id do produto deve ser um numero inteiro positivo.",
    });
  }

  const produtosRepository = AppDataSource.getRepository(ProdutoEntity);
  const produto = await produtosRepository.findOneBy({ id: idRecebido });

  if (!produto) {
    return response.status(NOT_FOUND_ERROR).json({
      mensagem: `Produto com id ${idRecebido} nao encontrado.`,
    });
  }

  await produtosRepository.delete(idRecebido);
  return response.status(SUCCESS_REQUEST).json({
    mensagem: `Produto com id ${idRecebido} deletado com sucesso.`,
  });
}
