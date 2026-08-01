import { ovApi } from '@/api/ovApi'
import type {
  ProductSearchFilters,
  ResponseProduct,
} from '@/modules/products/interfaces/product.interface'

export const getProductsAdminAction = async (
  filters: ProductSearchFilters = {},
  page: number = 1,
  limit: number = 25,
) => {
  try {
    const params: Record<string, string | number | boolean> = { page, limit }

    if (filters.term) params.term = filters.term
    if (filters.categoryId) params.categoryId = filters.categoryId
    if (filters.productBrandId) params.productBrandId = filters.productBrandId
    if (filters.position) params.position = filters.position
    if (filters.side) params.side = filters.side
    if (filters.year) params.year = filters.year
    if (filters.active) params.active = true
    if (filters.webEnabled) params.webEnabled = true

    const { data } = await ovApi.get<ResponseProduct>('/products/search', { params })
    return data
  } catch (error) {
    console.log(error)
    throw new Error('Error getting admin products')
  }
}
