export default function validarCadastro(request, response, next) {
  const { nome, descricao, preco, imagem, disponivel, categoria } = request.body ?? {};

  if (typeof nome !== "string" || nome.trim() === "") {
    return response
      .status(400)
      .json({
        mensagem: 'O campo "nome" e obrigatorio e deve ser um texto valido.',
      });
  }

  if (typeof preco !== "number" || !Number.isFinite(preco) || preco <= 0) {
    return response
      .status(400)
      .json({ mensagem: 'O campo "preco" deve ser um numero maior que zero.' });
  }

  if (
    descricao !== undefined &&
    descricao !== null &&
    typeof descricao !== "string"
  ) {
    return response
      .status(400)
      .json({ mensagem: 'O campo "descricao" deve ser um texto.' });
  }

  if (imagem !== undefined && imagem !== null && typeof imagem !== "string") {
    return response
      .status(400)
      .json({ mensagem: 'O campo "imagem" deve ser um texto.' });
  }

  if (disponivel !== undefined && typeof disponivel !== "boolean") {
    return response
      .status(400)
      .json({ mensagem: 'O campo "disponivel" deve ser booleano.' });
  }

  if (categoria !== "Noir" && categoria !== "Populares") {
    return response
      .status(400)
      .json({ mensagem: 'O campo "categoria" deve ser "Noir" ou "Populares"' });
  }

  next();
}
