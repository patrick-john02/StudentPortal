<script lang="ts">
export const description = "Student Portal Attendance page showing daily attendance per course with summary stats."
</script>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue"

// ✅ Reactive states
const attendance = ref<any[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

// ✅ Fetch attendance records from API
const fetchAttendance = async () => {
  try {
  } catch (err) {
    error.value = "Failed to load attendance records."
    console.error(err)
  } finally {
    loading.value = false
  }
}

// ✅ Stats Computed
const totalPresent = computed(() =>
  attendance.value.filter(a => a.status === "Present").length
)
const totalAbsent = computed(() =>
  attendance.value.filter(a => a.status === "Absent").length
)
const totalLate = computed(() =>
  attendance.value.filter(a => a.status === "Late").length
)
const totalExcused = computed(() =>
  attendance.value.filter(a => a.status === "Excused").length
)

onMounted(fetchAttendance)
</script>

<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="hidden md:block fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
      <div class="p-6 border-b text-center">
        <img
          src="/logo.webp"
          alt="Logo"
          class="h-16 w-16 rounded-full object-cover mx-auto mb-3 shadow ring-2 ring-blue-500"
        />
        <h2 class="text-lg font-bold text-gray-800">Student Portal</h2>
        <p class="text-sm text-gray-500">Cagayan State University</p>
      </div>
      <nav class="mt-6 space-y-2">
        <RouterLink
          to="/dashboard"
          class="block px-6 py-3 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📊 Dashboard
        </RouterLink>
        <RouterLink
          to="/courses"
          class="block px-6 py-3 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📚 Courses
        </RouterLink>
        <RouterLink
          to="/grades"
          class="block px-6 py-3 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📝 Grades
        </RouterLink>
        <RouterLink
          to="/attendance"
          class="block px-6 py-3 bg-blue-100 text-blue-700 font-semibold rounded-lg"
        >
          📅 Attendance
        </RouterLink>
        <RouterLink
          to="/announcements"
          class="block px-6 py-3 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
        >
          📢 Announcements
        </RouterLink>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col md:ml-64">
      <!-- Navbar -->
      <header class="flex items-center justify-between bg-white px-6 py-4 shadow">
        <h1 class="text-2xl font-bold text-gray-800">📅 Attendance</h1>
        <div class="flex items-center gap-3">
          <span class="text-gray-700">Fredie Mar</span>
          <img
            src="/student.png"
            alt="Profile"
            class="h-10 w-10 rounded-full object-cover ring-2 ring-blue-500"
          />
        </div>
      </header>

      <!-- Page Content -->
      <main class="p-6 overflow-y-auto space-y-6">
        <!-- Stats Cards -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="bg-green-100 text-green-700 p-4 rounded-xl shadow text-center">
            <p class="text-lg font-bold">{{ totalPresent }}</p>
            <p class="text-sm">Present</p>
          </div>
          <div class="bg-red-100 text-red-700 p-4 rounded-xl shadow text-center">
            <p class="text-lg font-bold">{{ totalAbsent }}</p>
            <p class="text-sm">Absent</p>
          </div>
          <div class="bg-yellow-100 text-yellow-700 p-4 rounded-xl shadow text-center">
            <p class="text-lg font-bold">{{ totalLate }}</p>
            <p class="text-sm">Late</p>
          </div>
          <div class="bg-gray-200 text-gray-700 p-4 rounded-xl shadow text-center">
            <p class="text-lg font-bold">{{ totalExcused }}</p>
            <p class="text-sm">Excused</p>
          </div>
        </div>

        <!-- Attendance Records -->
        <div class="bg-white p-6 rounded-xl shadow">
          <h2 class="text-xl font-bold text-gray-800 mb-4">Attendance Records</h2>

          <!-- Loading -->
          <div v-if="loading" class="text-gray-500 italic">Loading attendance...</div>

          <!-- Error -->
          <div v-else-if="error" class="text-red-500 font-medium">{{ error }}</div>

          <!-- Empty -->
          <div v-else-if="attendance.length === 0" class="text-gray-500 italic">
            No attendance records found.
          </div>

          <!-- Table -->
          <div v-else class="overflow-x-auto">
            <table class="w-full border-collapse">
              <thead>
                <tr class="bg-gray-100 text-gray-700 text-left">
                  <th class="px-4 py-2 border">Date</th>
                  <th class="px-4 py-2 border">Course</th>
                  <th class="px-4 py-2 border">Status</th>
                  <th class="px-4 py-2 border">Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="a in attendance"
                  :key="a.id"
                  class="hover:bg-gray-50 transition"
                >
                  <td class="px-4 py-2 border">{{ a.date }}</td>
                  <td class="px-4 py-2 border">{{ a.course }}</td>
                  <td class="px-4 py-2 border">
                    <span
                      :class="[
                        'px-3 py-1 rounded-full text-sm font-medium',
                        a.status === 'Present'
                          ? 'bg-green-100 text-green-700'
                          : a.status === 'Absent'
                          ? 'bg-red-100 text-red-700'
                          : a.status === 'Late'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-gray-200 text-gray-600',
                      ]"
                    >
                      {{ a.status }}
                    </span>
                  </td>
                  <td class="px-4 py-2 border">
                    {{ a.remarks || '—' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
