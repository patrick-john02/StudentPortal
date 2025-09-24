<script lang="ts">
export const description = "Landing page for Student Portal"
</script>

<script setup lang="ts">
import { useRouter } from "vue-router"

const router = useRouter()

const goToLogin = () => {
  router.push("/register") 
}
</script>

<template>
  <div class="flex h-screen w-full items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300 px-4">
    <div class="text-center bg-white p-10 rounded-2xl shadow-lg max-w-lg w-full">
      <img 
        src="/logo.webp" 
        alt="University Logo" 
        class="h-28 w-28 rounded-full object-cover mx-auto shadow-md mb-6"
      />

      <h1 class="text-3xl font-bold text-gray-800">Student Portal</h1>

      <p class="text-lg text-gray-600 mt-2">
        Cagayan State University
      </p>

      <p class="mt-4 text-sm text-gray-500">
        Welcome to the official Student Portal.  
        Manage your account, access student services, and more.
      </p>

      <button 
        @click="goToLogin"
        class="mt-8 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
      >
        Register
      </button>
    </div>
  </div>
</template>
