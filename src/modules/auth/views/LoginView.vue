<template>
  <h1 class="text-2xl font-semibold mb-4">Login</h1>
  <form @submit.prevent="onLogin">
    <!-- Email Input -->
    <div class="mb-4">
      <label for="email" class="block text-gray-600">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-primary-500"
        v-model="myForm.email"
        ref="emailInputRef"
        autocomplete="off"
      />
    </div>
    <!-- Password Input -->
    <div class="mb-4">
      <label for="password" class="block text-gray-600">Password</label>
      <input
        type="password"
        id="password"
        name="password"
        class="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-primary-500"
        v-model="myForm.password"
        ref="passwordInputRef"
        autocomplete="off"
      />
    </div>
    <!-- Remember Me Checkbox -->
    <div class="mb-4 flex items-center">
      <input
        type="checkbox"
        id="remember"
        name="remember"
        class="text-primary-500"
        v-model="myForm.rememberMe"
      />
      <label for="remember" class="text-gray-600 ml-2">Remember Me</label>
    </div>
    <!-- Forgot Password Link -->
    <div class="mb-6 text-primary-600">
      <a href="#" class="hover:underline">Forgot Password?</a>
    </div>
    <!-- Login Button -->
    <button
      type="submit"
      class="bg-primary-500 hover:bg-primary-600 text-gray-900 font-semibold rounded-md py-2 px-4 w-full"
    >
      Login
    </button>
  </form>
  <!-- Sign up  Link -->
  <div class="mt-6 text-primary-600 text-center">
    <RouterLink :to="{ name: 'register' }" class="hover:underline">Sign up Here</RouterLink>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watchEffect } from 'vue'
import { useAuthStore } from '../stores/auth.store'
import { useToast } from 'vue-toastification'

const authStore = useAuthStore()
const toast = useToast()
const emailInputRef = ref<HTMLInputElement | null>(null)
const passwordInputRef = ref<HTMLInputElement | null>(null)

const myForm = reactive({
  email: '',
  password: '',
  rememberMe: false,
})

const onLogin = async () => {
  if (myForm.email === '') {
    return emailInputRef.value?.focus() // Focus on the email input if empty
  }
  if (myForm.password === '') {
    return passwordInputRef.value?.focus() // Focus on the password input if empty
  }

  if (myForm.rememberMe) {
    localStorage.setItem('email', myForm.email)
  } else {
    localStorage.removeItem('email')
  }

  const success = await authStore.login(myForm.email, myForm.password)
  if (success) {
    return
  }

  toast.error('Invalid email or password')
}

watchEffect(() => {
  const savedEmail = localStorage.getItem('email')
  if (savedEmail) {
    myForm.email = savedEmail
    myForm.rememberMe = true
  }
})
</script>
