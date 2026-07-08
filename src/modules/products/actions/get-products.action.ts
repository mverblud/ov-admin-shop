import { ovApiMs } from '@/api/ovApiMs'
import type { ResponseProduct } from '@/modules/products/interfaces/product.interface'

export const getProductsAction = async (page: number = 1, limit: number = 10) => {
  try {
    const { data } = await ovApiMs.get<ResponseProduct>(
      `/api/v1/products?page=${page}&limit=${limit}`,
    )
    return data.products
  } catch (error) {
    console.log(error)
    throw new Error('Error getting products')
  }
}
