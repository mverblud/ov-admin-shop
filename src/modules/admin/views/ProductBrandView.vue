<template>
  <div class="bg-ink-800 px-5 py-2 rounded text-ink-100">
    <h1 class="text-3xl text-white">
      Marca: <small class="text-primary-400">{{ productBrand?.name }}</small>
    </h1>
    <hr class="my-4 border-ink-700" />
  </div>

  <form
    @submit.prevent="onSubmit"
    class="grid grid-cols-1 sm:grid-cols-2 bg-ink-800 px-5 gap-5 text-ink-100"
  >
    <div class="first-col">
      <div class="mb-4">
        <label for="name" class="form-label">Nombre</label>
        <CustomInput v-model="name" v-bind="nameAttrs" :error="errors.name" />
      </div>

      <div class="mb-4">
        <label for="prefixName" class="form-label">Prefijo</label>
        <CustomInput v-model="prefixName" v-bind="prefixNameAttrs" :error="errors.prefixName" />
      </div>

      <div class="mb-4 flex items-center gap-2">
        <input id="active" type="checkbox" v-model="active" v-bind="activeAttrs" class="h-4 w-4" />
        <label for="active" class="form-label !mb-0">Activo</label>
        <span class="capitalize text-red-400" v-if="errors.active">{{ errors.active }}</span>
      </div>
    </div>

    <!-- Segunda columna -->
    <div class="first-col">
      <label for="image" class="form-label">Imagen</label>
      <div class="flex p-2 overflow-x-auto space-x-8 w-full h-[265px] bg-ink-900 rounded">
        <div v-if="productBrand?.image" class="flex-shrink-0">
          <img
            :src="productBrand.image"
            :alt="productBrand.name"
            class="w-[250px] h-[250px] rounded"
          />
        </div>
      </div>
      <!-- Upload image -->
      <div class="col-span-2 my-2">
        <label for="image" class="form-label">Subir imagen</label>

        <input type="file" id="image" class="form-control" />
      </div>

      <!-- Botón para guardar -->
      <div class="my-4 text-right">
        <button
          type="submit"
          class="bg-primary-500 hover:bg-primary-400 text-black font-bold py-2 px-4 rounded"
        >
          Guardar
        </button>
      </div>
    </div>
  </form>

  <div class="grid grid-cols-2 mt-2 text-ink-200">
    <div class="bg-ink-900 pt-2">
      {{ values }}
    </div>
    <div class="bg-ink-900 pt-2">
      {{ errors }}
    </div>
  </div>
</template>

<script src="./ProductBrandView.ts" lang="ts"></script>
