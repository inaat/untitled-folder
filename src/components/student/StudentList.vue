<template>
  <div class="student-list">
    <div class="header-section mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Student List
      </h2>
      <div class="flex justify-between items-center">
        <p class="text-gray-600 dark:text-gray-400">
          Total Students: <span class="font-semibold">{{ students.length }}</span>
        </p>
        <button
          @click="$emit('navigate', 'add-student')"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors"
        >
          <span>➕</span>
          <span>Add Student</span>
        </button>
      </div>
    </div>
    
    <div class="filters mb-4">
      <div class="flex space-x-4">
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search students..."
          class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
        <select
          v-model="filterMajor"
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Majors</option>
          <option v-for="major in uniqueMajors" :key="major" :value="major">
            {{ major }}
          </option>
        </select>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead class="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                ID
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Name
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Email
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Major
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Age
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                GPA
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            <tr 
              v-for="student in filteredStudents" 
              :key="student.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                #{{ student.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <div class="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                      <span class="text-white font-semibold text-sm">
                        {{ student.firstName.charAt(0) }}{{ student.lastName.charAt(0) }}
                      </span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900 dark:text-white">
                      {{ student.firstName }} {{ student.lastName }}
                    </div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">
                      Enrolled: {{ formatDate(student.enrollmentDate) }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ student.email }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {{ student.major }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ student.age }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <span class="text-sm font-medium text-gray-900 dark:text-white mr-2">
                    {{ student.gpa }}
                  </span>
                  <div class="w-16 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div 
                      class="h-2 rounded-full transition-all duration-300"
                      :class="getGpaColor(student.gpa)"
                      :style="{ width: `${(student.gpa / 4) * 100}%` }"
                    ></div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <button
                  @click="viewStudent(student)"
                  class="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  View
                </button>
                <button
                  @click="editStudent(student)"
                  class="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                >
                  Edit
                </button>
                <button
                  @click="deleteStudent(student.id)"
                  class="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div v-if="filteredStudents.length === 0" class="text-center py-12">
          <div class="text-gray-400 text-6xl mb-4">👥</div>
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No students found
          </h3>
          <p class="text-gray-500 dark:text-gray-400">
            {{ searchTerm || filterMajor ? 'Try adjusting your search criteria.' : 'Get started by adding your first student.' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'

export default {
  name: 'StudentList',
  emits: ['navigate'],
  setup(props, { emit }) {
    const students = ref([
      {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@email.com",
        age: 20,
        major: "Computer Science",
        gpa: 3.5,
        enrollmentDate: "2023-09-01"
      },
      {
        id: 2,
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.smith@email.com",
        age: 19,
        major: "Mathematics",
        gpa: 3.8,
        enrollmentDate: "2023-09-01"
      },
      {
        id: 3,
        firstName: "Mike",
        lastName: "Johnson",
        email: "mike.johnson@email.com",
        age: 21,
        major: "Physics",
        gpa: 3.2,
        enrollmentDate: "2022-09-01"
      },
      {
        id: 4,
        firstName: "Emily",
        lastName: "Davis",
        email: "emily.davis@email.com",
        age: 20,
        major: "Biology",
        gpa: 3.9,
        enrollmentDate: "2023-09-01"
      },
      {
        id: 5,
        firstName: "Alex",
        lastName: "Wilson",
        email: "alex.wilson@email.com",
        age: 22,
        major: "Chemistry",
        gpa: 3.6,
        enrollmentDate: "2022-09-01"
      }
    ])
    
    const searchTerm = ref('')
    const filterMajor = ref('')
    
    const filteredStudents = computed(() => {
      return students.value.filter(student => {
        const matchesSearch = !searchTerm.value || 
          student.firstName.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
          student.lastName.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
          student.major.toLowerCase().includes(searchTerm.value.toLowerCase())
        
        const matchesMajor = !filterMajor.value || student.major === filterMajor.value
        
        return matchesSearch && matchesMajor
      })
    })
    
    const uniqueMajors = computed(() => {
      return [...new Set(students.value.map(student => student.major))].sort()
    })
    
    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }
    
    const getGpaColor = (gpa) => {
      if (gpa >= 3.5) return 'bg-green-500'
      if (gpa >= 3.0) return 'bg-yellow-500'
      if (gpa >= 2.5) return 'bg-orange-500'
      return 'bg-red-500'
    }
    
    const viewStudent = (student) => {
      console.log('Viewing student:', student)
    }
    
    const editStudent = (student) => {
      console.log('Editing student:', student)
    }
    
    const deleteStudent = (studentId) => {
      if (confirm('Are you sure you want to delete this student?')) {
        students.value = students.value.filter(student => student.id !== studentId)
      }
    }
    
    const addStudentToList = (newStudent) => {
      const maxId = Math.max(...students.value.map(s => s.id), 0)
      students.value.push({
        ...newStudent,
        id: maxId + 1,
        enrollmentDate: new Date().toISOString().split('T')[0]
      })
    }
    
    return {
      students,
      searchTerm,
      filterMajor,
      filteredStudents,
      uniqueMajors,
      formatDate,
      getGpaColor,
      viewStudent,
      editStudent,
      deleteStudent,
      addStudentToList
    }
  }
}
</script>

<style scoped>
.student-list {
  padding: 1.5rem;
}
</style>