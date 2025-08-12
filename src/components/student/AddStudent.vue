<template>
  <div class="add-student">
    <div class="header-section mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Add New Student
      </h2>
      <p class="text-gray-600 dark:text-gray-400">
        Fill in the information below to add a new student to the system.
      </p>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="form-group">
            <label for="firstName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              First Name *
            </label>
            <input
              v-model="formData.firstName"
              type="text"
              id="firstName"
              required
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="{ 'border-red-500': errors.firstName }"
              placeholder="Enter first name"
            >
            <p v-if="errors.firstName" class="mt-1 text-sm text-red-600 dark:text-red-400">
              {{ errors.firstName }}
            </p>
          </div>
          
          <div class="form-group">
            <label for="lastName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Last Name *
            </label>
            <input
              v-model="formData.lastName"
              type="text"
              id="lastName"
              required
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="{ 'border-red-500': errors.lastName }"
              placeholder="Enter last name"
            >
            <p v-if="errors.lastName" class="mt-1 text-sm text-red-600 dark:text-red-400">
              {{ errors.lastName }}
            </p>
          </div>
        </div>
        
        <div class="form-group">
          <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email Address *
          </label>
          <input
            v-model="formData.email"
            type="email"
            id="email"
            required
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :class="{ 'border-red-500': errors.email }"
            placeholder="student@example.com"
          >
          <p v-if="errors.email" class="mt-1 text-sm text-red-600 dark:text-red-400">
            {{ errors.email }}
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="form-group">
            <label for="age" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Age *
            </label>
            <input
              v-model.number="formData.age"
              type="number"
              id="age"
              min="16"
              max="100"
              required
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="{ 'border-red-500': errors.age }"
              placeholder="Enter age"
            >
            <p v-if="errors.age" class="mt-1 text-sm text-red-600 dark:text-red-400">
              {{ errors.age }}
            </p>
          </div>
          
          <div class="form-group">
            <label for="gpa" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              GPA *
            </label>
            <input
              v-model.number="formData.gpa"
              type="number"
              id="gpa"
              min="0"
              max="4"
              step="0.1"
              required
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="{ 'border-red-500': errors.gpa }"
              placeholder="0.0 - 4.0"
            >
            <p v-if="errors.gpa" class="mt-1 text-sm text-red-600 dark:text-red-400">
              {{ errors.gpa }}
            </p>
          </div>
        </div>
        
        <div class="form-group">
          <label for="major" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Major *
          </label>
          <select
            v-model="formData.major"
            id="major"
            required
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :class="{ 'border-red-500': errors.major }"
          >
            <option value="">Select Major</option>
            <option v-for="major in availableMajors" :key="major" :value="major">
              {{ major }}
            </option>
          </select>
          <p v-if="errors.major" class="mt-1 text-sm text-red-600 dark:text-red-400">
            {{ errors.major }}
          </p>
        </div>
        
        <div class="form-group">
          <label for="enrollmentDate" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Enrollment Date
          </label>
          <input
            v-model="formData.enrollmentDate"
            type="date"
            id="enrollmentDate"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Leave blank to use today's date
          </p>
        </div>
        
        <div class="form-actions flex space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            type="submit"
            :disabled="isSubmitting"
            class="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span v-if="isSubmitting" class="animate-spin">⏳</span>
            <span v-else>➕</span>
            <span>{{ isSubmitting ? 'Adding Student...' : 'Add Student' }}</span>
          </button>
          
          <button
            type="button"
            @click="resetForm"
            class="flex-1 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-700 dark:text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span>🔄</span>
            <span>Reset Form</span>
          </button>
          
          <button
            type="button"
            @click="$emit('navigate', 'list-students')"
            class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center space-x-2"
          >
            <span>📋</span>
            <span>View List</span>
          </button>
        </div>
      </form>
    </div>
    
    <div v-if="successMessage" class="mt-4 p-4 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 rounded-md">
      <div class="flex items-center space-x-2">
        <span class="text-green-600 dark:text-green-400">✅</span>
        <p class="text-green-700 dark:text-green-300">{{ successMessage }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed } from 'vue'

export default {
  name: 'AddStudent',
  emits: ['navigate', 'student-added'],
  setup(props, { emit }) {
    const formData = reactive({
      firstName: '',
      lastName: '',
      email: '',
      age: null,
      major: '',
      gpa: null,
      enrollmentDate: new Date().toISOString().split('T')[0]
    })
    
    const errors = reactive({})
    const isSubmitting = ref(false)
    const successMessage = ref('')
    
    const availableMajors = [
      'Computer Science',
      'Mathematics',
      'Physics',
      'Biology',
      'Chemistry',
      'Engineering',
      'Business Administration',
      'Psychology',
      'English Literature',
      'History',
      'Economics',
      'Political Science',
      'Art & Design',
      'Music',
      'Philosophy'
    ]
    
    const validateForm = () => {
      Object.keys(errors).forEach(key => delete errors[key])
      
      if (!formData.firstName.trim()) {
        errors.firstName = 'First name is required'
      }
      
      if (!formData.lastName.trim()) {
        errors.lastName = 'Last name is required'
      }
      
      if (!formData.email.trim()) {
        errors.email = 'Email is required'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Please enter a valid email address'
      }
      
      if (!formData.age || formData.age < 16 || formData.age > 100) {
        errors.age = 'Age must be between 16 and 100'
      }
      
      if (!formData.gpa || formData.gpa < 0 || formData.gpa > 4) {
        errors.gpa = 'GPA must be between 0.0 and 4.0'
      }
      
      if (!formData.major) {
        errors.major = 'Please select a major'
      }
      
      return Object.keys(errors).length === 0
    }
    
    const handleSubmit = async () => {
      if (!validateForm()) {
        return
      }
      
      isSubmitting.value = true
      
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const newStudent = {
          ...formData,
          enrollmentDate: formData.enrollmentDate || new Date().toISOString().split('T')[0]
        }
        
        emit('student-added', newStudent)
        
        successMessage.value = `Successfully added ${formData.firstName} ${formData.lastName} to the student database!`
        
        setTimeout(() => {
          successMessage.value = ''
          resetForm()
        }, 3000)
        
      } catch (error) {
        console.error('Error adding student:', error)
      } finally {
        isSubmitting.value = false
      }
    }
    
    const resetForm = () => {
      Object.assign(formData, {
        firstName: '',
        lastName: '',
        email: '',
        age: null,
        major: '',
        gpa: null,
        enrollmentDate: new Date().toISOString().split('T')[0]
      })
      Object.keys(errors).forEach(key => delete errors[key])
      successMessage.value = ''
    }
    
    return {
      formData,
      errors,
      isSubmitting,
      successMessage,
      availableMajors,
      handleSubmit,
      resetForm
    }
  }
}
</script>

<style scoped>
.add-student {
  padding: 1.5rem;
  max-width: 56rem;
  margin-left: auto;
  margin-right: auto;
}
</style>