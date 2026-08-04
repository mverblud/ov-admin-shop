import { ovApi } from '@/api/ovApi'
import type { Product } from '../interfaces/product.interface'

export const getStoreProductById = async (productId: string): Promise<Product> => {
  try {
    const { data } = await ovApi.get<Product>(`/store/products/${productId}`)
    return data
  } catch (error) {
    console.log(error)
    throw new Error('Error getting product by id')
  }
}
