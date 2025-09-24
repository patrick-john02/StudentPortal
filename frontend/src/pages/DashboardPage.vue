<script lang="ts">
export const description =
  "Student Portal Dashboard with sidebar, top navbar menu, stats cards, announcements, and responsive design."
</script>

<script setup lang="ts">
import { ref } from "vue"

const sidebarOpen = ref(false)
const menuOpen = ref(false) 

const announcements = ref([
  {
    id: 1,
    title: "Exam Schedule Released",
    date: "Sept 25, 2025",
    content: "The midterm exam schedule is now available. Please check your subjects.",
  },
  {
    id: 2,
    title: "Library Notice",
    date: "Sept 22, 2025",
    content: "The library will be closed for maintenance on Saturday.",
  },
  {
    id: 3,
    title: "New Course Materials",
    date: "Sept 20, 2025",
    content: "New lecture slides for IT 201 have been uploaded.",
  },
])
</script>

<template>
  <div class="flex h-screen bg-gray-100">
    <aside
      :class="[
        'fixed inset-y-0 left-0 transform w-64 bg-white shadow-xl transition-transform duration-300 ease-in-out z-40',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        'md:translate-x-0' 
      ]"
    >
      <div class="p-6 flex flex-col items-center border-b">
        <img
          src="/logo.webp"
          alt="Logo"
          class="h-16 w-16 rounded-full object-cover mb-3 shadow ring-2 ring-blue-500"
        />
        <h2 class="text-xl font-bold text-gray-800">Student Portal</h2>
        <p class="text-sm text-gray-500">Cagayan State University</p>
      </div>

      <nav class="mt-6 space-y-2">
        <RouterLink
          to="/dashboard"
          class="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📊 Dashboard
        </RouterLink>
        <RouterLink
          to="/courses"
          class="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📚 Courses
        </RouterLink>
        <RouterLink
          to="/grades"
          class="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📝 Grades
        </RouterLink>
        <RouterLink
          to="/attendance"
          class="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📅 Attendance
        </RouterLink>
        <RouterLink
          to="/announcements"
          class="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📢 Announcements
        </RouterLink>
        <RouterLink
          to="/settings"
          class="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          ⚙️ Settings
        </RouterLink>
      </nav>
    </aside>

    <div class="flex flex-col flex-1 md:ml-64">
      <header class="flex items-center justify-between bg-white px-6 py-4 shadow relative">
        <button
          @click="sidebarOpen = !sidebarOpen"
          class="md:hidden text-gray-700 focus:outline-none"
        >
          ☰
        </button>

        <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>

        <div class="relative">
          <button
            @click="menuOpen = !menuOpen"
            class="flex items-center gap-3 focus:outline-none"
          >
            <span class="text-gray-700 font-medium">Fredie Mar</span>
            <img
              src="/student.png"
              alt="Profile"
              class="h-10 w-10 rounded-full object-cover ring-2 ring-blue-500"
            />
          </button>

          <div
            v-if="menuOpen"
            class="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50"
          >
            <RouterLink
              to="/profile"
              class="block px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              👤 Profile
            </RouterLink>
            <RouterLink
              to="/settings"
              class="block px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              ⚙️ Settings
            </RouterLink>
            <button
              class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      <main class="p-6 space-y-6 overflow-y-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 class="text-lg font-semibold text-gray-700">GPA</h3>
            <p class="text-3xl font-bold text-blue-600 mt-2">3.75</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 class="text-lg font-semibold text-gray-700">Attendance</h3>
            <p class="text-3xl font-bold text-green-600 mt-2">92%</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
             <p class="text-3xl font-bold text-purple-600 mt-2">5</p>
          </div>
        </div>

        <div class="bg-white p-6 rounded-xl shadow">
          <h2 class="text-xl font-bold text-gray-800 mb-4">📢 Announcements</h2>
          <div class="space-y-4">
            <div
              v-for="a in announcements"
              :key="a.id"
              class="p-4 border rounded-lg hover:bg-gray-50 transition"
            >
              <h3 class="font-semibold text-gray-800">{{ a.title }}</h3>
              <p class="text-sm text-gray-500">{{ a.date }}</p>
              <p class="text-gray-600 mt-1">{{ a.content }}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
