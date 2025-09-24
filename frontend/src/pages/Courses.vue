<script lang="ts">
export const description = "Student Portal Courses page showing enrolled subjects with details."
</script>

<script setup lang="ts">
import { ref, onMounted } from "vue"
const courses = ref<any[]>([])

const fetchCourses = async () => {
  try {
  } catch (error) {
    console.error("Error fetching courses:", error)
  }
}

onMounted(fetchCourses)
</script>

<template>
  <div class="flex h-screen bg-gray-100">
    <aside
      class="hidden md:block fixed inset-y-0 left-0 w-64 bg-white shadow-lg"
    >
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
          class="block px-6 py-3 bg-blue-100 text-blue-700 font-semibold rounded-lg"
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
          class="block px-6 py-3 hover:bg-blue-100 hover:text-blue-700 rounded-lg"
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
        <h1 class="text-2xl font-bold text-gray-800">📚 Courses</h1>
        <div class="flex items-center gap-3">
          <span class="text-gray-700">Fredie Mar</span>
          <img
            src="/student.png"
            alt="Profile"
            class="h-10 w-10 rounded-full object-cover ring-2 ring-blue-500"
          />
        </div>
      </header>

      <!-- Courses Content -->
      <main class="p-6 overflow-y-auto">
        <div class="bg-white p-6 rounded-xl shadow">
          <h2 class="text-xl font-bold text-gray-800 mb-4">Enrolled Courses</h2>

          <!-- Loading / Empty state -->
          <div v-if="courses.length === 0" class="text-gray-500 italic">
            No enrolled courses found.
          </div>

          <!-- Courses table -->
          <div v-else class="overflow-x-auto">
            <table class="w-full border-collapse">
              <thead>
                <tr class="bg-gray-100 text-gray-700 text-left">
                  <th class="px-4 py-2 border">Code</th>
                  <th class="px-4 py-2 border">Course Name</th>
                  <th class="px-4 py-2 border">Instructor</th>
                  <th class="px-4 py-2 border">Schedule</th>
                  <th class="px-4 py-2 border">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="c in courses"
                  :key="c.id"
                  class="hover:bg-gray-50 transition"
                >
                  <td class="px-4 py-2 border font-semibold">{{ c.code }}</td>
                  <td class="px-4 py-2 border">{{ c.name }}</td>
                  <td class="px-4 py-2 border">{{ c.instructor }}</td>
                  <td class="px-4 py-2 border">{{ c.schedule }}</td>
                  <td class="px-4 py-2 border">
                    <span
                      :class="[ 
                        'px-3 py-1 rounded-full text-sm font-medium',
                        c.status === 'Ongoing'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-200 text-gray-600',
                      ]"
                    >
                      {{ c.status }}
                    </span>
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
