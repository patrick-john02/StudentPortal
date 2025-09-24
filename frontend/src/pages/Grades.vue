<script lang="ts">
export const description = "Student Portal Grades page showing courses with grade and GPA."
</script>

<script setup lang="ts">
import { ref, onMounted } from "vue"

const grades = ref<any[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const fetchGrades = async () => {
  try {
  } catch (err) {
    error.value = "Failed to load grades."
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchGrades)
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">📝 Grades</h1>

    <div class="bg-white shadow rounded-xl p-4">
      <div v-if="loading" class="text-gray-500 italic">Loading grades...</div>

      <div v-else-if="error" class="text-red-500 font-medium">
        {{ error }}
      </div>

      <div v-else-if="grades.length === 0" class="text-gray-500 italic">
        No grades found.
      </div>

      <div
        v-else
        v-for="g in grades"
        :key="g.course"
        class="flex justify-between py-2 border-b last:border-none"
      >
        <span class="font-medium">{{ g.course }}</span>
        <span class="text-gray-600">{{ g.grade }} (GPA: {{ g.gpa }})</span>
      </div>
    </div>
  </div>
</template>
