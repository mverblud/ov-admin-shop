import { ovApi } from '@/api/ovApi'
import type { ProductBrand } from '../interfaces/product-brand.interface'

export const getProductBrandById = async (productBrandId: string) => {
  try {
    const { data } = await ovApi.get<ProductBrand>(`/product-brands/${productBrandId}`)
    return data
  } catch (error) {
    console.log(error)
    throw new Error('Error getting product brand by id')
  }
}
