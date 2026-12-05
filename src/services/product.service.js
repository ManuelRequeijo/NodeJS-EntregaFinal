import { productModel } from '../models/product.model.js';

function validateProduct(product, isUpdate = false) {
  const name = typeof product.name === 'string' ? product.name.trim() : '';
  const price = Number(product.price);

  if (!isUpdate && (!name || !Number.isFinite(price))) {
    const error = new Error('Se requieren name y un price numérico');
    error.status = 400;
    throw error;
  }
  if (name === '' && !isUpdate) {
    const error = new Error('El nombre no puede estar vacío');
    error.status = 400;
    throw error;
  }

  return {
    ...(name ? { name } : {}),
    ...(Number.isFinite(price) ? { price } : {}),
    ...(typeof product.category === 'string' ? { category: product.category.trim() } : {}),
    ...(typeof product.description === 'string' ? { description: product.description.trim() } : {}),
  };
}

export const productService = {
  getAll: () => productModel.findAll(),
  getById: (id) => productModel.findById(id),
  create: (product) => productModel.create(validateProduct(product)),
  update: (id, product) => productModel.update(id, validateProduct(product, true)),
  delete: (id) => productModel.delete(id),
};
