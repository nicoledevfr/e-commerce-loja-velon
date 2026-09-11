function notFound(req, res) {
  res.status(404).json({
    error: `Rota nao encontrada: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  res.status(error.statusCode || 500).json({
    error: error.statusCode ? error.message : "Erro interno do servidor.",
  });
}

export { notFound, errorHandler };
