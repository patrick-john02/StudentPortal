<script lang="ts">
export const description = "Student Portal login with circular logo, school name, and Google login button."
</script>

<script setup lang="ts">
import LoginForm from "@/components/LoginForm.vue"
import { useRouter } from "vue-router"

const router = useRouter()

const handleGoogleLogin = () => {
  router.push("/dashboard")
}
</script>

<template>
  <div class="flex h-screen w-full items-center justify-center px-4 bg-gradient-to-r from-blue-100 via-white to-blue-50">
    <div class="w-full max-w-md rounded-2xl bg-white/70 backdrop-blur-lg p-8 shadow-2xl border border-gray-200">
      <!-- Logo & Title -->
      <div class="flex flex-col items-center mb-6">
        <img 
          src="/logo.webp" 
          alt="Student Portal Logo" 
          class="h-24 w-24 rounded-full object-cover mb-3 shadow-lg ring-2 ring-blue-500"
        />
        
        <h1 class="text-3xl font-bold text-gray-800">Student Portal</h1>

        <p class="text-sm text-gray-600 mt-1 tracking-wide">
          Cagayan State University
        </p>
      </div>

      <LoginForm />

      <div class="flex items-center my-6">
        <hr class="flex-grow border-gray-300" />
        <span class="px-3 text-sm text-gray-500">or</span>
        <hr class="flex-grow border-gray-300" />
      </div>

      <div class="flex justify-center">
        <button
          type="button"
          @click="handleGoogleLogin"
          class="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-300 shadow-md bg-white/80 hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
        >
          <img 
            src="/google.webp" 
            alt="Google Logo" 
            class="h-5 w-5"
          />
          <span class="text-sm font-medium text-gray-700">Continue with Google</span>
        </button>
      </div>
    </div>
  </div>
</template>
