export interface ResponseCategories {
  total: number
  categories: Category[]
}

export interface Category {
  id: number
  name: string
  active: boolean
  createdAt: Date
  updatedAt: Date
  image: string | null
  deletedAt: Date | null
}
