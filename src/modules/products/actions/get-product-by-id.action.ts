import { ovApi } from '@/api/ovApi'
import type { Product } from '../interfaces/product.interface'

export const getProductById = async (productId: string) => {
  try {
    const { data } = await ovApi.get<Product>(
      `/api/v1/products/${productId}`,
    )
    return data
  } catch (error) {
    console.log(error)
    throw new Error('Error getting product by id')
  }
}
