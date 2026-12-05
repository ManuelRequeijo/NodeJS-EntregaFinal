import { productService } from '../services/product.service.js';

export const productController = {
  async getAll(_req, res, next) {
    try {
      res.status(200).json(await productService.getAll());
    } catch (error) { next(error); }
  },

  async getById(req, res, next) {
    try {
      const product = await productService.getById(req.params.id);
      if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
      return res.status(200).json(product);
    } catch (error) { return next(error); }
  },

  async create(req, res, next) {
    try {
      const product = await productService.create(req.body);
      return res.status(201).json(product);
    } catch (error) { return next(error); }
  },

  async update(req, res, next) {
    try {
      const product = await productService.update(req.params.id, req.body);
      if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
      return res.status(200).json(product);
    } catch (error) { return next(error); }
  },

  async remove(req, res, next) {
    try {
      const product = await productService.delete(req.params.id);
      if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
      return res.status(200).json({ message: 'Producto eliminado', product });
    } catch (error) { return next(error); }
  },
};
