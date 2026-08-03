<template>
  <a
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    title="Consultar por WhatsApp"
    class="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform duration-200 hover:scale-110 sm:bottom-6 sm:right-6"
  >
    <span class="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      class="relative h-7 w-7"
    >
      <path
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.148.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.412-.074-.124-.272-.198-.57-.347z"
      ></path>
      <path
        d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.947.549 3.784 1.5 5.334L2 22l4.782-1.451A9.955 9.955 0 0012.004 22C17.522 22 22 17.522 22 12.004 22 6.486 17.522 2 12.004 2zm0 18.181a8.16 8.16 0 01-4.157-1.132l-.298-.176-2.837.861.854-2.766-.194-.284A8.161 8.161 0 013.823 12c0-4.517 3.666-8.183 8.181-8.183 4.517 0 8.183 3.666 8.183 8.183 0 4.516-3.666 8.181-8.183 8.181z"
      ></path>
    </svg>
  </a>
</template>

<script setup lang="ts">
const whatsappUrl =
  'https://api.whatsapp.com/send/?phone=5493517687201&text=Hola+OV+Suspension%2C+me+gustar%C3%ADa+consultar+sobre+un+repuesto.&type=phone_number&app_absent=0'
</script>
