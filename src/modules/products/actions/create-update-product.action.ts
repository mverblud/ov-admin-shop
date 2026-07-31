import { ovApi } from '@/api/ovApi'
import type { Product } from '@/modules/products/interfaces/product.interface'

export const createUpdateProductAction = async (product: Partial<Product>) => {

  if (product.id) {
    return await updateProduct(product)
  }
  console.log('Creating product:', product)
  return await createProduct(product)
}


const updateProduct = async (product: Partial<Product>) => {

  const productId = product.id

  const payload = {
    categoryId: product.category?.id,
    productBrandId: product.productBrand?.id,
    code: product.code,
    description: product.description,
    application: product.application,
    dimensions: product.dimensions,
    stock: product.stock,
    active: product.active,
    webEnabled: product.webEnabled,
    ubication: product.ubication,
  }

  try {
    const { data } = await ovApi.patch<Product>(`/products/${productId}`, payload)
    return data
  } catch (error) {
    console.error('Error updating product:', error)
    throw new Error('Error updating product')
  }

}

const createProduct = async (product: Partial<Product>) => {

  const payload = {
    categoryId: product.category?.id,
    productBrandId: product.productBrand?.id,
    code: product.code,
    description: product.description,
    application: product.application,
    dimensions: product.dimensions,
    stock: product.stock,
    active: product.active,
    webEnabled: product.webEnabled,
    ubication: product.ubication,
  }

  try {
    const { data } = await ovApi.post<Product>(`/products`, payload)
    return data
  } catch (error) {
    console.error('Error creating product:', error)
    throw new Error('Error creating product')
  }

}

