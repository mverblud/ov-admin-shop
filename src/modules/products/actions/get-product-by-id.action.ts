/* eslint-disable @typescript-eslint/no-explicit-any */
import { ovApi } from '@/api/ovApi'
import type { Product } from '../interfaces/product.interface'

export const getProductById = async (productId: string): Promise<Product> => {

  if (productId === 'create') {
    return {
      id: 0,
      code: '',
      category: {} as any,
      productBrand: {} as any,
      images: [],
      applications: [],
      crossReferences: [],
      suppliers: [],
      application: '',
      stock: 0,
      active: false,
      webEnabled: false,
    }
  }

  try {
    const { data } = await ovApi.get<Product>(`/products/${productId}`)
    return data
  } catch (error) {
    console.log(error)
    throw new Error('Error getting product by id')
  }
}
