import { ovApi } from '@/api/ovApi'
import type { Category } from '../interfaces/category.interface'

export const getCategoryById = async (categoryId: string) => {
  try {
    const { data } = await ovApi.get<Category>(`/categories/${categoryId}`)
    return data
  } catch (error) {
    console.log(error)
    throw new Error('Error getting category by id')
  }
}
