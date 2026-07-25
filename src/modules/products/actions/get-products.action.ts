import { ovApi } from '@/api/ovApi'
import type { ResponseProduct } from '@/modules/products/interfaces/product.interface'

export const getProductsAction = async (page: number = 1, limit: number = 10) => {
  try {
    const { data } = await ovApi.get<ResponseProduct>(
      `/store/products/search?page=${page}&limit=${limit}`,
    )
    return data.products
  } catch (error) {
    console.log(error)
    throw new Error('Error getting products')
  }
}
