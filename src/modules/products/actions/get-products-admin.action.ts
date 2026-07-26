import { ovApi } from '@/api/ovApi'
import type { ResponseProduct } from '@/modules/products/interfaces/product.interface'

export const getProductsAdminAction = async (page: number = 1, limit: number = 10) => {
  try {
    const { data } = await ovApi.get<ResponseProduct>(`/products/?page=${page}&limit=${limit}`)
    return data.products
  } catch (error) {
    console.log(error)
    throw new Error('Error getting admin products')
  }
}
