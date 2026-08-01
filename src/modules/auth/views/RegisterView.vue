<template>
  <h1 class="text-2xl font-semibold mb-4 text-white">Registrarse</h1>
  <form action="#" method="POST">
    <!-- Username Input -->
    <div class="mb-4">
      <label for="name" class="block text-ink-200">Nombre</label>
      <input type="text" id="name" name="name" class="form-control" autocomplete="off" />
    </div>

    <!-- Username Input -->
    <div class="mb-4">
      <label for="username" class="block text-ink-200">Usuario</label>
      <input type="text" id="username" name="username" class="form-control" autocomplete="off" />
    </div>
    <!-- Password Input -->
    <div class="mb-4">
      <label for="password" class="block text-ink-200">Contraseña</label>
      <input
        type="password"
        id="password"
        name="password"
        class="form-control"
        autocomplete="off"
      />
    </div>
    <!-- Forgot Password Link -->
    <div class="mb-6 text-primary-400">
      <a href="#" class="hover:underline">¿Olvidaste tu contraseña?</a>
    </div>
    <!-- Login Button -->
    <button
      type="submit"
      class="bg-primary-500 hover:bg-primary-400 text-black font-semibold rounded-md py-2 px-4 w-full"
    >
      Iniciar sesión
    </button>
  </form>
  <!-- Sign up  Link -->
  <div class="mt-6 text-primary-400 text-center">
    <RouterLink :to="{ name: 'login' }" class="hover:underline">Iniciar sesión aquí</RouterLink>
  </div>
</template>
