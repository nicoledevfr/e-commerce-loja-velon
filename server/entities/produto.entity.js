import { EntitySchema } from "typeorm";

const ProdutoEntity = new EntitySchema({
  name: "Produto",
  tableName: "produtos",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: "increment",
    },
    nome: {
      type: "varchar",
      length: 150,
      nullable: false,
    },
    descricao: {
      type: "text",
      nullable: true,
    },
    preco: {
      type: "decimal",
      precision: 10,
      scale: 2,
      nullable: false,
    },
    imagem: {
      type: "varchar",
      length: 500,
      nullable: true,
    },
    categoria: {
      type: "varchar",
      length: 20,
      nullable: false,
      default: "Populares",
    },
    disponivel: {
      type: "boolean",
      default: true,
    },
    criado_em: {
      type: "timestamp with time zone",
      nullable: false,
      default: () => "CURRENT_TIMESTAMP",
    },
    atualizado_em: {
      type: "timestamp with time zone",
      nullable: false,
      default: () => "CURRENT_TIMESTAMP",
    },
  },
});

export { ProdutoEntity };
