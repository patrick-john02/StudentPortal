<script lang="ts">
export const description = "Student Portal registration page"
</script>

<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const fullName = ref("")
const email = ref("")
const password = ref("")
const confirmPassword = ref("")

const handleRegister = () => {
  if (password.value !== confirmPassword.value) {
    alert("Passwords do not match!")
    return
  }
  console.log("Registering:", fullName.value, email.value, password.value)
  alert("Account created successfully!")
  router.push("/login")
}
</script>

<template>
  <div class="flex h-screen w-full items-center justify-center px-4 bg-gradient-to-r from-blue-100 via-white to-blue-50">
    <div class="w-full max-w-md rounded-2xl bg-white/70 backdrop-blur-lg p-8 shadow-2xl border border-gray-200">
      <div class="flex flex-col items-center mb-6">
        <img 
          src="/logo.webp" 
          alt="Student Portal Logo" 
          class="h-20 w-20 rounded-full object-cover mb-3 shadow-lg ring-2 ring-blue-500"
        />
        <h1 class="text-3xl font-bold text-gray-800">Create Account</h1>
        <p class="text-sm text-gray-600 mt-1 tracking-wide">
          Cagayan State University
        </p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <input 
          v-model="fullName"
          type="text" 
          placeholder="Full Name"
          required
          class="w-full px-4 py-3 border rounded-xl shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
        />
        <input 
          v-model="email"
          type="email" 
          placeholder="Email Address"
          required
          class="w-full px-4 py-3 border rounded-xl shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
        />
        <input 
          v-model="password"
          type="password" 
          placeholder="Password"
          required
          class="w-full px-4 py-3 border rounded-xl shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
        />
        <input 
          v-model="confirmPassword"
          type="password" 
          placeholder="Confirm Password"
          required
          class="w-full px-4 py-3 border rounded-xl shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
        />

        <button 
          type="submit"
          class="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          Register
        </button>
      </form>

      <p class="text-sm text-center text-gray-600 mt-5">
        Already have an account? 
        <a @click.prevent="router.push('/login')" href="#" class="text-blue-600 font-medium hover:underline transition">
          Login here
        </a>
      </p>
    </div>
  </div>
</template>
