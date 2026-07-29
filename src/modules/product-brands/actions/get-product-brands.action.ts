import { ovApi } from '@/api/ovApi'
import type { ResponseProductBrands } from '@/modules/product-brands/interfaces/product-brand.interface'

export const getProductBrandsAction = async () => {
  try {
    const { data } = await ovApi.get<ResponseProductBrands>('/product-brands/')
    return data.brands
  } catch (error) {
    console.log(error)
    throw new Error('Error getting product brands')
  }
}
