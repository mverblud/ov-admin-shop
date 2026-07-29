import { ovApi } from '@/api/ovApi'
import type { ResponseCategories } from '@/modules/categories/interfaces/category.interface'

export const getCategoriesAction = async () => {
  try {
    const { data } = await ovApi.get<ResponseCategories>('/categories/')
    return data.categories
  } catch (error) {
    console.log(error)
    throw new Error('Error getting categories')
  }
}
