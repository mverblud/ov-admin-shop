export interface ResponseProductBrands {
  total: number
  brands: ProductBrand[]
}

export interface ProductBrand {
  id: number
  name: string
  active: boolean
  createdAt: Date
  updatedAt: Date
  prefixName: string | null
  image: string | null
  deletedAt: Date | null
}
