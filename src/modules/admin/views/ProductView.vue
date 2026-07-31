<template>
  <div class="bg-white px-5 py-2 rounded">
    <h1 class="text-3xl">
      Producto: <small class="text-blue-500">{{ code }}</small>
    </h1>
    <hr class="my-4" />
  </div>

  <form @submit.prevent="onSubmit" class="grid grid-cols-1 sm:grid-cols-2 bg-white px-5 gap-5">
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
      <div class="flex p-2 overflow-x-auto space-x-8 w-full h-[265px] bg-gray-200 rounded">
        <div v-for="image in images" :key="image.key" class="flex-shrink-0">
          <img :src="image.value.url" :alt="code" class="w-[250px] h-[250px] rounded" />
        </div>

        <div v-for="imageFile in imageFiles" :key="imageFile.name" class="flex-shrink-0">
          <img :src="temporalImageUrl(imageFile)" :alt="code" class="w-[250px] h-[250px] rounded" />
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
          class="disabled:bg-gray-200 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Guardar
        </button>
      </div>
    </div>
  </form>
</template>

<script src="./ProductView.ts" lang="ts"></script>

<style scoped lang="postcss">
.form-label {
  @apply block text-gray-700 text-sm font-bold mb-2;
}
.form-control {
  @apply shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none;
}
</style>
