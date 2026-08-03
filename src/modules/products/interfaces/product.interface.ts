export interface ResponseProduct {
  total: number
  page: number
  limit: number
  totalPages: number
  products: Product[]
}

export interface ProductSearchFilters {
  term?: string
  categoryId?: number
  productBrandId?: number
  position?: string
  side?: string
  year?: number
  active?: boolean
  webEnabled?: boolean
}

export interface Product {
  id: number
  code: string
  stock: number
  category: Category
  productBrand: Category
  images: Image[]
  applications: Application[]
  crossReferences: CrossReference[]
  supplier?: Supplier
  suppliers?: Supplier[]
  active?: boolean
  webEnabled?: boolean
  ubication?: string | null
  description?: string
  application: string
  dimensions?: Record<string, string | number> | null
}

export interface Application {
  id: number
  productId: number
  manufacturerId: number
  modelName: string
  manufacturerName: string
  createdAt: Date
  updatedAt: Date
  mountingType: string
  position: string
  side: string | null
  yearOriginal: string
  yearFrom: number | null
  yearTo: null
  ubication: null
  description: string
}
export interface Category {
  id: number
  name: string
  active?: boolean
  image?: null | string
}
export interface CrossReference {
  id: number
  productId?: number
  brandId?: number
  brandName: string
  code: string
  createdAt?: Date
  updatedAt?: Date
  notes: null
}

export interface Image {
  id?: number
  productId?: number
  url: string
  displayOrder?: number
  isPrimary?: boolean
  createdAt?: Date
  updatedAt?: Date
}

export interface Supplier {
  id: number
  productId: number
  supplierId: number
  currency: string
  stockSupplier: boolean
  active: boolean
  createdAt: string
  updatedAt: string
  supplierName: string
  supplierProductCode: string
  application: string
  brand: string
  section: string
  priceList: number
  iva: number
  discount: number
  netCost: number
  ivaAmount: number
  costWithIva: number
  margin: number
  suggestedPrice: number
  imageUrl: string
}
