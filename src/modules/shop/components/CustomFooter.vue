<template>
  <footer class="py-6 bg-ink-900 text-ink-200">
    <div
      class="container px-6 mx-auto space-y-6 divide-y divide-ink-700 md:space-y-12 divide-opacity-50"
    >
      <div class="grid justify-center lg:justify-between">
        <div
          class="flex flex-col self-center text-sm text-center md:block lg:col-start-1 md:space-x-6"
        >
          <span>Copyright © {{ new Date().getFullYear() }} por el equipo verblud </span>
          <a rel="noopener noreferrer" href="#">
            <span>Política de privacidad</span>
          </a>
          <a rel="noopener noreferrer" href="#">
            <span>Términos de servicio</span>
          </a>
        </div>
        <div class="flex justify-center pt-4 space-x-4 lg:pt-0 lg:col-end-13">
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.facebook.com/ovsuspension/"
            title="Facebook"
            class="flex items-center justify-center w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-400 duration-150 text-black"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              class="w-5 h-5"
            >
              <path
                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.987C18.343 21.128 22 16.991 22 12z"
              ></path>
            </svg>
          </a>
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.instagram.com/ovsuspension/"
            title="Instagram"
            class="flex items-center justify-center w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-400 duration-150 text-black"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              class="w-5 h-5"
            >
              <path
                d="M12 2c-2.716 0-3.056.012-4.123.06-1.064.049-1.791.218-2.427.465a4.902 4.902 0 00-1.772 1.153A4.902 4.902 0 002.525 5.45c-.247.636-.416 1.363-.465 2.427C2.012 8.944 2 9.284 2 12s.012 3.056.06 4.123c.049 1.064.218 1.791.465 2.427a4.902 4.902 0 001.153 1.772 4.902 4.902 0 001.772 1.153c.636.247 1.363.416 2.427.465C8.944 21.988 9.284 22 12 22s3.056-.012 4.123-.06c1.064-.049 1.791-.218 2.427-.465a4.902 4.902 0 001.772-1.153 4.902 4.902 0 001.153-1.772c.247-.636.416-1.363.465-2.427.048-1.067.06-1.407.06-4.123s-.012-3.056-.06-4.123c-.049-1.064-.218-1.791-.465-2.427a4.902 4.902 0 00-1.153-1.772A4.902 4.902 0 0018.55 2.525c-.636-.247-1.363-.416-2.427-.465C15.056 2.012 14.716 2 12 2zm0 1.802c2.67 0 2.987.01 4.042.059.976.045 1.505.207 1.858.344.467.182.8.399 1.15.748.35.35.566.683.748 1.15.137.353.3.882.344 1.858.048 1.055.058 1.372.058 4.042s-.01 2.987-.058 4.042c-.045.976-.207 1.505-.344 1.858a3.1 3.1 0 01-.748 1.15 3.1 3.1 0 01-1.15.748c-.353.137-.882.3-1.858.344-1.055.048-1.372.058-4.042.058s-2.987-.01-4.042-.058c-.976-.045-1.505-.207-1.858-.344a3.1 3.1 0 01-1.15-.748 3.1 3.1 0 01-.748-1.15c-.137-.353-.3-.882-.344-1.858-.048-1.055-.058-1.372-.058-4.042s.01-2.987.058-4.042c.045-.976.207-1.505.344-1.858.182-.467.399-.8.748-1.15.35-.35.683-.566 1.15-.748.353-.137.882-.3 1.858-.344 1.055-.048 1.372-.059 4.042-.059zm0 3.063a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-8.671a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z"
              ></path>
            </svg>
          </a>
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://api.whatsapp.com/send/?phone=5493517687201&text=Hola+OV+Suspension%2C+me+gustar%C3%ADa+consultar+sobre+un+repuesto.&type=phone_number&app_absent=0"
            title="WhatsApp"
            class="flex items-center justify-center w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-400 duration-150 text-black"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              class="w-5 h-5"
            >
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.148.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.412-.074-.124-.272-.198-.57-.347z"
              ></path>
              <path
                d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.947.549 3.784 1.5 5.334L2 22l4.782-1.451A9.955 9.955 0 0012.004 22C17.522 22 22 17.522 22 12.004 22 6.486 17.522 2 12.004 2zm0 18.181a8.16 8.16 0 01-4.157-1.132l-.298-.176-2.837.861.854-2.766-.194-.284A8.161 8.161 0 013.823 12c0-4.517 3.666-8.183 8.181-8.183 4.517 0 8.183 3.666 8.183 8.183 0 4.516-3.666 8.181-8.183 8.181z"
              ></path>
            </svg>
          </a>
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.google.com/maps/place/OV+Suspension/@-31.4042228,-64.1889777,19z/data=!3m1!4b1!4m6!3m5!1s0x9432987b6291086d:0xfdb6a151af00e8dc!8m2!3d-31.4042228!4d-64.1889777!16s%2Fg%2F11bymxpz7f?entry=ttu&g_ep=EgoyMDI2MDcyMi4wIKXMDSoASAFQAw%3D%3D"
            title="Ubicación"
            class="flex items-center justify-center w-10 h-10 rounded-full bg-primary-500 hover:bg-primary-400 duration-150 text-black"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              class="w-5 h-5"
            >
              <path
                d="M12 2C7.589 2 4 5.589 4 9.995 4 15.993 10.895 21.348 11.19 21.57a1.5 1.5 0 001.62 0c.295-.222 7.19-5.577 7.19-11.575C20 5.589 16.411 2 12 2zm0 11a3 3 0 110-6 3 3 0 010 6z"
              ></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
