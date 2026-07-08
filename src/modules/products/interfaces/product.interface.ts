export interface ResponseProduct {
  total: number
  page: number
  limit: number
  totalPages: number
  products: Product[]
}

export interface Product {
  id: number
  code: string
  stock: number
  active: boolean
  createdAt: Date
  updatedAt: Date
  category: Category
  productBrand: Category
  images: Images[]
  applications: Application[]
  crossReferences: CrossReference[]
  description: null
  application: string
  dimensions: object
  weight: number
  mountingType: string
  position: string
  deletedAt: null
}

export interface Images {
  url: string
  displayOrder: number
  isPrimary: boolean
}

export interface Application {
  id: number
  productId: number
  modelId: number
  manufacturerName: string
  modelName: string
  createdAt: Date
  updatedAt: Date
  yearFrom: number
  yearTo: number | null
  side: null
  notes: null
}

export interface Category {
  id: number
  name: string
  active: boolean
  image: null | string
}

export interface CrossReference {
  id: number
  productId: number
  brandId: number
  brandName: string
  code: string
  createdAt: Date
  updatedAt: Date
  notes: null
}
