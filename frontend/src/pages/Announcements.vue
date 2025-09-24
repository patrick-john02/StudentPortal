<script setup lang="ts">
import { ref } from "vue"

const announcements = ref([
  {
    id: 1,
    title: "No Classes on Monday",
    date: "2025-09-23",
    content: "In observance of the holiday, all classes are suspended.",
    author: "Admin Office"
  },
  {
    id: 2,
    title: "Midterm Exams",
    date: "2025-09-30",
    content: "Midterm exams will start next week. Please check your schedule.",
    author: "Registrar"
  },
  {
    id: 3,
    title: "New Library Books",
    date: "2025-10-02",
    content: "The library has added 200+ new reference books. Visit to explore!",
    author: "Library Staff"
  }
])
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">📢 Announcements</h1>

    <div class="space-y-4">
      <div
        v-for="a in announcements"
        :key="a.id"
        class="bg-white shadow rounded-xl p-4 border border-gray-100 hover:shadow-md transition"
      >
        <div class="flex items-center justify-between mb-2">
          <h2 class="text-lg font-semibold text-gray-800">{{ a.title }}</h2>
          <span class="text-sm text-gray-500">{{ a.date }}</span>
        </div>
        <p class="text-gray-600 mb-2">
          {{ a.content }}
        </p>
        <p class="text-sm text-gray-400 italic">— {{ a.author }}</p>
      </div>
    </div>

    <!-- If empty -->
    <div v-if="announcements.length === 0" class="text-center text-gray-500 italic mt-6">
      No announcements available.
    </div>
  </div>
</template>
