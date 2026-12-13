function notFound(req, res) {
  res.status(404).json({
    error: `Rota nao encontrada: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  const statusCode = error.statusCode || error.status || 500;

  res.status(statusCode).json({
    error: statusCode < 500 ? error.message : "Erro interno do servidor.",
  });
}

export { notFound, errorHandler };
