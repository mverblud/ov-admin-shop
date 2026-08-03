<template>
  <div class="bg-ink-800 px-5 py-2 rounded text-ink-100">
    <h1 class="text-3xl text-white">
      Producto: <small class="text-primary-400">{{ code }}</small>
    </h1>
    <hr class="my-4 border-ink-700" />
  </div>

  <form
    @submit.prevent="onSubmit"
    class="grid grid-cols-1 sm:grid-cols-2 bg-ink-800 px-5 gap-5 text-ink-100"
  >
    <div class="first-col">
      <!-- Primera parte del formulario -->
      <div class="mb-4">
        <label for="code" class="form-label">Código</label>
        <CustomInput v-model="code" v-bind="codeAttrs" :error="errors.code" />
      </div>

      <div class="mb-4">
        <label for="category" class="form-label">Categoría</label>
        <select
          id="category"
          v-model.number="categoryId"
          v-bind="categoryIdAttrs"
          :class="['form-control', { 'border-red-500': errors['category.id'] }]"
        >
          <option :value="undefined" disabled>Seleccione una categoría</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
        <span class="capitalize text-red-400" v-if="errors['category.id']">{{
          errors['category.id']
        }}</span>
      </div>

      <div class="mb-4">
        <label for="productBrand" class="form-label">Marca</label>
        <select
          id="productBrand"
          v-model.number="productBrandId"
          v-bind="productBrandIdAttrs"
          :class="['form-control', { 'border-red-500': errors['productBrand.id'] }]"
        >
          <option :value="undefined" disabled>Seleccione una marca</option>
          <option
            v-for="productBrand in productBrands"
            :key="productBrand.id"
            :value="productBrand.id"
          >
            {{ productBrand.name }}
          </option>
        </select>
        <span class="capitalize text-red-400" v-if="errors['productBrand.id']">{{
          errors['productBrand.id']
        }}</span>
      </div>

      <div class="mb-4">
        <label for="application" class="form-label">Aplicación</label>
        <CustomTextArea
          v-model="application"
          v-bind="applicationAttrs"
          :error="errors.application"
        />
      </div>

      <div class="mb-4">
        <label for="dimensions" class="form-label">Dimensiones</label>
        <CustomTextArea v-model="dimensions" v-bind="dimensionsAttrs" :error="errors.dimensions" />
      </div>

      <!-- <div class="mb-4">
        <label for="price" class="form-label">Precio</label>
        <CustomInput v-model.number="price" v-bind="priceAttrs" :error="errors.price" />
      </div> -->

      <div class="flex flex-row gap-3">
        <div class="mb-4 flex-1">
          <label for="stock" class="form-label">Stock</label>
          <CustomInput v-model.number="stock" v-bind="stockAttrs" :error="errors.stock" />
        </div>

        <div class="mb-4 flex-1">
          <label for="ubication" class="form-label">Ubicación</label>
          <CustomInput v-model="ubication" v-bind="ubicationAttrs" :error="errors.ubication" />
        </div>
      </div>

      <div class="mb-4 flex items-center gap-2">
        <input id="active" type="checkbox" v-model="active" v-bind="activeAttrs" class="h-4 w-4" />
        <label for="active" class="form-label !mb-0">Habilitado</label>
        <span class="capitalize text-red-400" v-if="errors.active">{{ errors.active }}</span>
      </div>

      <div class="mb-4 flex items-center gap-2">
        <input
          id="webEnabled"
          type="checkbox"
          v-model="webEnabled"
          v-bind="webEnabledAttrs"
          class="h-4 w-4"
        />
        <label for="webEnabled" class="form-label !mb-0">Habilitado Tienda Web</label>
        <span class="capitalize text-red-400" v-if="errors.webEnabled">{{
          errors.webEnabled
        }}</span>
      </div>
    </div>

    <!-- Segunda columna -->
    <div class="first-col">
      <label for="stock" class="form-label">Imágenes</label>
      <!-- Row with scrollable horizontal -->
      <div class="flex p-2 overflow-x-auto space-x-8 w-full h-[340px] bg-ink-900 rounded">
        <div v-for="image in images" :key="image.key" class="flex-shrink-0">
          <img :src="image.value.url" :alt="code" class="w-[320px] h-[320px] rounded" />
        </div>

        <div v-for="imageFile in imageFiles" :key="imageFile.name" class="flex-shrink-0">
          <img :src="temporalImageUrl(imageFile)" :alt="code" class="w-[320px] h-[320px] rounded" />
        </div>
      </div>
      <!-- Upload image -->
      <div class="col-span-2 my-2">
        <label for="image" class="form-label">Subir imagen</label>

        <input
          multiple
          type="file"
          id="image"
          class="form-control"
          accept="image/*"
          @change="onFileChanged"
        />
      </div>

      <!-- Botón para guardar -->
      <div class="my-4 text-right">
        <button
          :disabled="isPending"
          type="submit"
          class="disabled:bg-ink-700 disabled:text-ink-400 bg-primary-500 hover:bg-primary-400 text-black font-bold py-2 px-4 rounded"
        >
          Guardar
        </button>
      </div>
    </div>
  </form>

  <!-- Información de solo lectura -->
  <div class="bg-ink-800 px-5 py-4 rounded text-ink-100 mt-5 space-y-6">
    <!-- Aplicaciones -->
    <div v-if="product?.applications?.length" class="rounded-xl border border-ink-700 bg-ink-900/60 p-4">
      <h2 class="text-lg text-white mb-3">Aplicaciones</h2>
      <div class="shadow overflow-x-auto rounded border-b border-ink-700">
        <table class="w-full text-sm bg-ink-800">
          <thead class="bg-ink-700 text-white">
            <tr>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Marca</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Modelo</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Año original</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Año desde</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Año hasta</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Posición</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Lado</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Estructura</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Descripción</th>
            </tr>
          </thead>
          <tbody class="text-ink-200">
            <tr
              v-for="(app, index) in product.applications"
              :key="app.id"
              :class="index % 2 === 0 ? 'bg-ink-900' : ''"
            >
              <td class="py-2 px-4">{{ app.manufacturerName || '—' }}</td>
              <td class="py-2 px-4">{{ app.modelName || '—' }}</td>
              <td class="py-2 px-4">{{ app.yearOriginal || '—' }}</td>
              <td class="py-2 px-4">{{ app.yearFrom ?? '—' }}</td>
              <td class="py-2 px-4">{{ app.yearTo ?? '—' }}</td>
              <td class="py-2 px-4">{{ app.position || '—' }}</td>
              <td class="py-2 px-4">{{ app.side || '—' }}</td>
              <td class="py-2 px-4">{{ app.mountingType || '—' }}</td>
              <td class="py-2 px-4">{{ app.description || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Proveedores -->
    <div
      v-if="product?.suppliers?.length"
      class="rounded-xl border border-ink-700 bg-ink-900/60 p-4"
    >
      <h2 class="text-lg text-white mb-3">Proveedores</h2>
      <div class="shadow overflow-x-auto rounded border-b border-ink-700">
        <table class="w-full text-sm bg-ink-800">
          <thead class="bg-ink-700 text-white">
            <tr>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Imagen</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Nombre</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Código de producto</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Aplicación</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Marca</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Sección</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Lista de precios</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">IVA</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Descuento</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Costo neto</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Monto IVA</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Costo con IVA</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Margen</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm text-primary-400">Precio sugerido</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Stock</th>
            </tr>
          </thead>
          <tbody class="text-ink-200">
            <tr
              v-for="(supplier, index) in product.suppliers"
              :key="index"
              :class="index % 2 === 0 ? 'bg-ink-900' : ''"
            >
              <td class="py-2 px-4">
                <img
                  v-if="supplier.imageUrl"
                  :src="supplier.imageUrl"
                  alt="Proveedor"
                  class="w-10 h-10 rounded object-cover"
                />
                <span v-else>—</span>
              </td>
              <td class="py-2 px-4">{{ supplier.supplierName || '—' }}</td>
              <td class="py-2 px-4">{{ supplier.supplierProductCode || '—' }}</td>
              <td class="py-2 px-4">{{ supplier.application || '—' }}</td>
              <td class="py-2 px-4">{{ supplier.brand || '—' }}</td>
              <td class="py-2 px-4">{{ supplier.section || '—' }}</td>
              <td class="py-2 px-4">{{ formatMoney(supplier.priceList) }}</td>
              <td class="py-2 px-4">{{ formatPercent(supplier.iva) }}</td>
              <td class="py-2 px-4">{{ formatPercent(supplier.discount) }}</td>
              <td class="py-2 px-4">{{ formatMoney(supplier.netCost) }}</td>
              <td class="py-2 px-4">{{ formatMoney(supplier.ivaAmount) }}</td>
              <td class="py-2 px-4">{{ formatMoney(supplier.costWithIva) }}</td>
              <td class="py-2 px-4">{{ formatPercent(supplier.margin) }}</td>
              <td class="py-2 px-4 font-bold text-primary-400">{{ formatMoney(supplier.suggestedPrice) }}</td>
              <td class="py-2 px-4 font-semibold" :class="supplier.stockSupplier ? 'text-green-500' : 'text-red-500'">
                {{ supplier.stockSupplier ? 'Sí' : 'No' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Equivalencias -->
    <div v-if="product?.crossReferences?.length" class="rounded-xl border border-ink-700 bg-ink-900/60 p-4">
      <h2 class="text-lg text-white mb-3">Equivalencias</h2>
      <div class="shadow overflow-x-auto rounded border-b border-ink-700">
        <table class="w-full text-sm bg-ink-800">
          <thead class="bg-ink-700 text-white">
            <tr>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Marca</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Código</th>
            </tr>
          </thead>
          <tbody class="text-ink-200">
            <tr
              v-for="(crossRef, index) in product.crossReferences"
              :key="crossRef.id"
              :class="index % 2 === 0 ? 'bg-ink-900' : ''"
            >
              <td class="py-2 px-4">{{ crossRef.brandName || '—' }}</td>
              <td class="py-2 px-4">
                <span
                  class="w-fit rounded-md border border-ink-700 bg-ink-900 px-2 py-0.5 font-mono text-xs tracking-wide text-primary-400"
                >
                  {{ crossRef.code }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script src="./ProductView.ts" lang="ts"></script>
