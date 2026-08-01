<template>
  <!-- component -->
  <div class="bg-ink-950 flex justify-center items-center h-screen">
    <!-- Left: Image -->
    <div class="hidden h-screen w-1/2 items-center justify-center bg-black lg:flex">
      <img
        src="/PERFIL%201.png"
        alt="OV Suspensión"
        class="h-auto max-h-[70%] w-auto max-w-[70%] object-contain"
      />
    </div>
    <!-- Right: Login Form -->
    <div class="lg:p-36 md:p-52 sm:20 p-8 w-full lg:w-1/2 text-ink-100">
      <img src="/logo.png" alt="OV Suspensión" class="mx-auto mb-8 h-10" />
      <RouterView />
    </div>
  </div>
</template>
