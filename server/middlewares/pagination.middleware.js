function validatePagination(req, res, next) {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);

  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).json({
      error: "O parametro page deve ser um inteiro maior que zero.",
    });
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({
      error: "O parametro limit deve ser um inteiro entre 1 e 100.",
    });
  }

  req.query.page = page;
  req.query.limit = limit;
  next();
}

export { validatePagination };
