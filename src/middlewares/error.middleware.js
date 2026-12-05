export function notFound(req, res) {
  res.status(404).json({ error: 'Ruta no encontrada', path: req.originalUrl });
}

export function errorHandler(error, _req, res, _next) {
  console.error(error);
  if (error.status === 400) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(500).json({
    error: 'Error interno del servidor',
    detail: process.env.NODE_ENV === 'development' ? error.message : undefined,
  });
}
