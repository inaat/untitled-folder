<template>
  <div class="add-student-page">
    <!-- Header -->
    <div class="bg-surface-white border-b border-outline-gray-1 px-6 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-green-600">Student Admission Form</h1>
          <p class="text-sm text-ink-gray-6 mt-1">Fill in all required information</p>
        </div>
        <button 
          @click="$emit('navigate', 'student-list')"
          class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <ArrowLeft :size="16" />
          <span>Back to List</span>
        </button>
      </div>
    </div>
    
    <!-- Content -->
    <div class="p-8 bg-gray-50 min-h-screen">
      <div class="max-w-6xl mx-auto">
        <div class="bg-white rounded-lg shadow-sm p-8">
          <form @submit.prevent="handleSubmit" class="space-y-8">
            
            <!-- Basic Information Section -->
            <div class="form-section">
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <!-- Left side - Form fields -->
                <div class="md:col-span-3 space-y-4">
                  <!-- Row 1 -->
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="form-group">
                      <label class="form-label">Campuses:*</label>
                      <select v-model="formData.campus" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="main">Main Campus</option>
                        <option value="north">North Campus</option>
                        <option value="south">South Campus</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Sessions:*</label>
                      <select v-model="formData.session" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="2024-25">2024-25</option>
                        <option value="2025-26">2025-26</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Admission No:*</label>
                      <input 
                        v-model="formData.admissionNo" 
                        type="text" 
                        class="form-input" 
                        placeholder="Adm-2025-0322"
                        required
                      >
                    </div>
                  </div>
                  
                  <!-- Row 2 -->
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="form-group">
                      <label class="form-label">Admission Date:*</label>
                      <input 
                        v-model="formData.admissionDate" 
                        type="date" 
                        class="form-input" 
                        required
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Roll Number:*</label>
                      <input 
                        v-model="formData.rollNumber" 
                        type="text" 
                        class="form-input" 
                        placeholder="Roll Number"
                        required
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Classes:*</label>
                      <select v-model="formData.class" class="form-select" required>
                        <option value="">Please select</option>
                        <option v-for="cls in classes" :key="cls" :value="cls">{{ cls }}</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Sections:*</label>
                      <select v-model="formData.section" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                      </select>
                    </div>
                  </div>
                  
                  <!-- Row 3 -->
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="form-group">
                      <label class="form-label">First Name:*</label>
                      <input 
                        v-model="formData.firstName" 
                        type="text" 
                        class="form-input" 
                        placeholder="First Name"
                        required
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Last Name:*</label>
                      <input 
                        v-model="formData.lastName" 
                        type="text" 
                        class="form-input" 
                        placeholder="Last Name"
                        required
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Gender:*</label>
                      <select v-model="formData.gender" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Date of Birth:*</label>
                      <input 
                        v-model="formData.dateOfBirth" 
                        type="date" 
                        class="form-input" 
                        required
                      >
                    </div>
                  </div>
                  
                  <!-- Row 4 -->
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="form-group">
                      <label class="form-label">Student Categories:*</label>
                      <select v-model="formData.category" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="general">General</option>
                        <option value="obc">OBC</option>
                        <option value="sc">SC</option>
                        <option value="st">ST</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Domicile:*</label>
                      <select v-model="formData.domicile" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="local">Local</option>
                        <option value="non-local">Non-Local</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Religion:*</label>
                      <select v-model="formData.religion" class="form-select" required>
                        <option value="">Please select</option>
                        <option value="islam">Islam</option>
                        <option value="christianity">Christianity</option>
                        <option value="hinduism">Hinduism</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Mobile:</label>
                      <div class="mobile-input">
                        <span class="country-code">🇵🇰 +92</span>
                        <input 
                          v-model="formData.mobile" 
                          type="tel" 
                          class="form-input mobile-number" 
                          placeholder="Mobile Number"
                        >
                      </div>
                    </div>
                  </div>
                  
                  <!-- Row 5 -->
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="form-group">
                      <label class="form-label">Email:</label>
                      <input 
                        v-model="formData.email" 
                        type="email" 
                        class="form-input" 
                        placeholder="Email"
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Cnic Number:*</label>
                      <input 
                        v-model="formData.cnicNumber" 
                        type="text" 
                        class="form-input" 
                        placeholder="XXXXX-XXXXXXX-X"
                        required
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Blood Group:</label>
                      <select v-model="formData.bloodGroup" class="form-select">
                        <option value="">Please select</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Nationality:</label>
                      <input 
                        v-model="formData.nationality" 
                        type="text" 
                        class="form-input" 
                        placeholder="Pakistani"
                      >
                    </div>
                  </div>
                  
                  <!-- Row 6 -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="form-group">
                      <label class="form-label">Mother Tongue:</label>
                      <input 
                        v-model="formData.motherTongue" 
                        type="text" 
                        class="form-input" 
                        placeholder="Mother Tongue"
                      >
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label">Medical History:</label>
                      <textarea 
                        v-model="formData.medicalHistory" 
                        class="form-textarea" 
                        placeholder="Medical History"
                        rows="2"
                      ></textarea>
                    </div>
                  </div>
                </div>
                
                <!-- Right side - Student Image -->
                <div class="md:col-span-1">
                  <div class="student-image-section">
                    <h3 class="text-lg font-medium text-gray-800 mb-4">Student Image</h3>
                    <div class="image-upload-area">
                      <div class="student-avatar">
                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzUiIHI9IjE1IiBmaWxsPSIjOTdBM0IyIi8+CjxwYXRoIGQ9Ik0yMCA3NUMzMCA2NSA3MCA2NSA4MCA3NVY5MEgyMFY3NVoiIGZpbGw9IiM5N0EzQjIiLz4KPC9zdmc+" alt="Student" class="w-full h-full object-cover">
                      </div>
                      <div class="upload-controls">
                        <label class="upload-button">
                          <input type="file" accept="image/*" class="hidden" @change="handleImageUpload">
                          Choose File
                        </label>
                        <span class="upload-text">No file chosen</span>
                      </div>
                    </div>
                    
                    <button type="button" class="add-sibling-btn">
                      📁 Add Sibling
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Parent Detail Section -->
            <div class="form-section">
              <h2 class="section-title">Parent Detail</h2>
              
              <!-- Father's Details -->
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div class="form-group">
                  <label class="form-label">Father's Name:*</label>
                  <input 
                    v-model="formData.fatherName" 
                    type="text" 
                    class="form-input" 
                    placeholder="Father's Name"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Father's Phone:*</label>
                  <div class="mobile-input">
                    <span class="country-code">🇵🇰 +92</span>
                    <input 
                      v-model="formData.fatherPhone" 
                      type="tel" 
                      class="form-input mobile-number" 
                      placeholder="Father's Phone"
                      required
                    >
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Father's Occupation:*</label>
                  <input 
                    v-model="formData.fatherOccupation" 
                    type="text" 
                    class="form-input" 
                    placeholder="Father's Occupation"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Father's Cnic Number:*</label>
                  <input 
                    v-model="formData.fatherCnic" 
                    type="text" 
                    class="form-input" 
                    placeholder="XXXXX-XXXXXXX-X"
                    required
                  >
                </div>
              </div>
              
              <!-- Mother's Details -->
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div class="form-group">
                  <label class="form-label">Mother Name:*</label>
                  <input 
                    v-model="formData.motherName" 
                    type="text" 
                    class="form-input" 
                    placeholder="Mother Name"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Mother Phone:*</label>
                  <div class="mobile-input">
                    <span class="country-code">🇵🇰 +92</span>
                    <input 
                      v-model="formData.motherPhone" 
                      type="tel" 
                      class="form-input mobile-number" 
                      placeholder="Mother Phone"
                      required
                    >
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Mother Occupation:*</label>
                  <input 
                    v-model="formData.motherOccupation" 
                    type="text" 
                    class="form-input" 
                    placeholder="Mother Occupation"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Mother Cnic Number:*</label>
                  <input 
                    v-model="formData.motherCnic" 
                    type="text" 
                    class="form-input" 
                    placeholder="XXXXX-XXXXXXX-X"
                    required
                  >
                </div>
              </div>
              
              <!-- Guardian Selection -->
              <div class="form-group mb-4">
                <label class="form-label">If Guardian Is:</label>
                <div class="radio-group">
                  <label class="radio-option">
                    <input type="radio" v-model="formData.guardianType" value="father" name="guardian">
                    <span>Father's</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" v-model="formData.guardianType" value="mother" name="guardian">
                    <span>Mother</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" v-model="formData.guardianType" value="other" name="guardian">
                    <span>Other</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Parent/Guardian Details Section -->
            <div class="form-section">
              <h2 class="section-title">Parent / Guardian Details</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div class="form-group">
                  <label class="form-label">Guardian Name:*</label>
                  <input 
                    v-model="formData.guardianName" 
                    type="text" 
                    class="form-input" 
                    placeholder="Guardian Name"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Guardian Relation:*</label>
                  <input 
                    v-model="formData.guardianRelation" 
                    type="text" 
                    class="form-input" 
                    placeholder="Guardian Relation"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Guardian Occupation:*</label>
                  <input 
                    v-model="formData.guardianOccupation" 
                    type="text" 
                    class="form-input" 
                    placeholder="Guardian Occupation"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Guardian Email:*</label>
                  <input 
                    v-model="formData.guardianEmail" 
                    type="email" 
                    class="form-input" 
                    placeholder="Guardian Email"
                    required
                  >
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="form-group">
                  <label class="form-label">Guardian Phone:*</label>
                  <div class="mobile-input">
                    <span class="country-code">🇵🇰 +92</span>
                    <input 
                      v-model="formData.guardianPhone" 
                      type="tel" 
                      class="form-input mobile-number" 
                      placeholder="Guardian Phone"
                      required
                    >
                  </div>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Guardian Address:*</label>
                  <input 
                    v-model="formData.guardianAddress" 
                    type="text" 
                    class="form-input" 
                    placeholder="Guardian Address"
                    required
                  >
                </div>
              </div>
            </div>

            <!-- Student Address Details Section -->
            <div class="form-section">
              <h2 class="section-title">Student Address Details</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div class="form-group">
                  <label class="form-label">Country Name:*</label>
                  <select v-model="formData.countryName" class="form-select" required>
                    <option value="">Please select</option>
                    <option value="pakistan">Pakistan</option>
                    <option value="india">India</option>
                    <option value="bangladesh">Bangladesh</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Provinces:*</label>
                  <select v-model="formData.province" class="form-select" required>
                    <option value="">Please select</option>
                    <option value="punjab">Punjab</option>
                    <option value="sindh">Sindh</option>
                    <option value="kpk">KPK</option>
                    <option value="balochistan">Balochistan</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label class="form-label">District Name:*</label>
                  <select v-model="formData.districtName" class="form-select" required>
                    <option value="">Please select</option>
                    <option value="lahore">Lahore</option>
                    <option value="karachi">Karachi</option>
                    <option value="islamabad">Islamabad</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label class="form-label">City Name:*</label>
                  <input 
                    v-model="formData.cityName" 
                    type="text" 
                    class="form-input" 
                    placeholder="City Name"
                    required
                  >
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="form-group">
                  <label class="form-label">Regions:*</label>
                  <select v-model="formData.region" class="form-select" required>
                    <option value="">Please select</option>
                    <option value="north">North</option>
                    <option value="south">South</option>
                    <option value="east">East</option>
                    <option value="west">West</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Current Address:*</label>
                  <textarea 
                    v-model="formData.currentAddress" 
                    class="form-textarea" 
                    placeholder="Current Address"
                    rows="2"
                    required
                  ></textarea>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Permanent Address:*</label>
                  <textarea 
                    v-model="formData.permanentAddress" 
                    class="form-textarea" 
                    placeholder="Permanent Address"
                    rows="2"
                    required
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Miscellaneous Details Section -->
            <div class="form-section">
              <h2 class="section-title">Miscellaneous Details</h2>
              
              <div class="form-group mb-4">
                <label class="form-label">If Is Transport:</label>
                <div class="radio-group">
                  <label class="radio-option">
                    <input type="radio" v-model="formData.isTransport" value="yes" name="transport">
                    <span>Yes</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" v-model="formData.isTransport" value="no" name="transport">
                    <span>No</span>
                  </label>
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div class="form-group">
                  <label class="form-label">Student Tuition Fee:*</label>
                  <input 
                    v-model="formData.tuitionFee" 
                    type="number" 
                    class="form-input" 
                    placeholder="Student Tuition Fee"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">english.discount_per:*</label>
                  <input 
                    v-model="formData.discountPer" 
                    type="text" 
                    class="form-input" 
                    placeholder="english.discount_per"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Student Transport Fee:*</label>
                  <input 
                    v-model="formData.transportFee" 
                    type="number" 
                    class="form-input" 
                    placeholder="Student Transport Fee"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Vehicles:*</label>
                  <select v-model="formData.vehicle" class="form-select" required>
                    <option value="">Please select</option>
                    <option value="bus1">Bus 1</option>
                    <option value="bus2">Bus 2</option>
                    <option value="van1">Van 1</option>
                  </select>
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="form-group">
                  <label class="form-label">Opening Balance:</label>
                  <input 
                    v-model="formData.openingBalance" 
                    type="number" 
                    class="form-input" 
                    placeholder="0"
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Previous School Name:</label>
                  <input 
                    v-model="formData.previousSchool" 
                    type="text" 
                    class="form-input" 
                    placeholder="Previous School Name"
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Last Grade:</label>
                  <input 
                    v-model="formData.lastGrade" 
                    type="text" 
                    class="form-input" 
                    placeholder="Last Grade"
                  >
                </div>
                
                <div class="form-group">
                  <label class="form-label">Remark:</label>
                  <textarea 
                    v-model="formData.remark" 
                    class="form-textarea" 
                    placeholder="Remark"
                    rows="2"
                  ></textarea>
                </div>
              </div>
            </div>
            
            <!-- Form Actions -->
            <div class="flex justify-center space-x-4 pt-8 border-t">
              <button
                type="button"
                @click="resetForm"
                class="px-8 py-3 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Reset Form
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 disabled:opacity-50 text-white rounded-lg transition-colors font-medium flex items-center space-x-2"
              >
                <span v-if="isSubmitting" class="animate-spin">⏳</span>
                <UserPlus v-else :size="16" />
                <span>{{ isSubmitting ? 'Adding Student...' : 'Submit Application' }}</span>
              </button>
            </div>
          </form>
        
          <!-- Success Message -->
          <div v-if="successMessage" class="mt-6 p-4 bg-green-100 border border-green-300 rounded-lg">
            <div class="flex items-center space-x-2">
              <span class="text-green-600">✅</span>
              <p class="text-green-700">{{ successMessage }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { UserPlus, ArrowLeft } from 'lucide-vue-next'

const emit = defineEmits(['navigate'])

const formData = reactive({
  // Basic Information
  campus: '',
  session: '',
  admissionNo: 'Adm-2025-0322',
  admissionDate: new Date().toISOString().split('T')[0],
  rollNumber: '',
  class: '',
  section: '',
  firstName: '',
  lastName: '',
  gender: '',
  dateOfBirth: '',
  category: '',
  domicile: '',
  religion: '',
  mobile: '',
  email: '',
  cnicNumber: '',
  bloodGroup: '',
  nationality: 'Pakistani',
  motherTongue: '',
  medicalHistory: '',
  
  // Parent Details
  fatherName: '',
  fatherPhone: '',
  fatherOccupation: '',
  fatherCnic: '',
  motherName: '',
  motherPhone: '',
  motherOccupation: '',
  motherCnic: '',
  guardianType: '',
  
  // Guardian Details
  guardianName: '',
  guardianRelation: '',
  guardianOccupation: '',
  guardianEmail: '',
  guardianPhone: '',
  guardianAddress: '',
  
  // Address Details
  countryName: '',
  province: '',
  districtName: '',
  cityName: '',
  region: '',
  currentAddress: '',
  permanentAddress: '',
  
  // Miscellaneous Details
  isTransport: '',
  tuitionFee: '',
  discountPer: '',
  transportFee: '',
  vehicle: '',
  openingBalance: 0,
  previousSchool: '',
  lastGrade: '',
  remark: ''
})

const isSubmitting = ref(false)
const successMessage = ref('')

const classes = [
  'Pre-Nursery', 'Nursery', 'Prep', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'
]

const handleSubmit = async () => {
  isSubmitting.value = true
  
  try {
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    successMessage.value = `Successfully submitted admission application for ${formData.firstName} ${formData.lastName}!`
    
    setTimeout(() => {
      emit('navigate', 'student-list')
    }, 3000)
    
  } catch (error) {
    console.error('Error submitting application:', error)
  } finally {
    isSubmitting.value = false
  }
}

const resetForm = () => {
  Object.keys(formData).forEach(key => {
    if (key === 'admissionNo') formData[key] = 'Adm-2025-0322'
    else if (key === 'admissionDate') formData[key] = new Date().toISOString().split('T')[0]
    else if (key === 'nationality') formData[key] = 'Pakistani'
    else if (key === 'openingBalance') formData[key] = 0
    else formData[key] = ''
  })
  successMessage.value = ''
}

const handleImageUpload = (event) => {
  console.log('Image uploaded:', event.target.files[0])
}
</script>

<style scoped>
.add-student-page {
  min-height: 100vh;
  background-color: #f9fafb;
}

.form-section {
  background: #ffffff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid #e5e7eb;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #991b1b;
  margin-bottom: 20px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e7eb;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 8px 12px;
  background-color: #f3f4f6;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 14px;
  color: #374151;
  transition: all 0.2s ease;
  outline: none;
  height: 36px;
}

.form-input:focus {
  background-color: #ffffff;
  border-color: #d1d5db;
  box-shadow: 0 0 0 1px #d1d5db;
}

.form-input::placeholder {
  color: #9ca3af;
}

.form-select {
  width: 100%;
  padding: 8px 12px;
  background-color: #f3f4f6;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 14px;
  color: #374151;
  transition: all 0.2s ease;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 8px center;
  background-repeat: no-repeat;
  background-size: 12px;
  padding-right: 32px;
  height: 36px;
}

.form-select:focus {
  background-color: #ffffff;
  border-color: #d1d5db;
  box-shadow: 0 0 0 1px #d1d5db;
}

.form-textarea {
  width: 100%;
  padding: 8px 12px;
  background-color: #f3f4f6;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 14px;
  color: #374151;
  transition: all 0.2s ease;
  outline: none;
  resize: vertical;
  min-height: 60px;
}

.form-textarea:focus {
  background-color: #ffffff;
  border-color: #d1d5db;
  box-shadow: 0 0 0 1px #d1d5db;
}

.mobile-input {
  display: flex;
  align-items: center;
  background-color: #f3f4f6;
  border-radius: 4px;
  height: 36px;
}

.country-code {
  padding: 8px 12px;
  font-size: 14px;
  color: #374151;
  border-right: 1px solid #d1d5db;
}

.mobile-number {
  background-color: transparent;
  border: none;
  height: auto;
  padding: 8px;
}

.radio-group {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.radio-option input[type="radio"] {
  margin: 0;
}

.student-image-section {
  text-align: center;
}

.image-upload-area {
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
}

.student-avatar {
  width: 120px;
  height: 120px;
  margin: 0 auto 16px;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f3f4f6;
}

.upload-controls {
  text-align: center;
}

.upload-button {
  background-color: #6b7280;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.upload-text {
  display: block;
  margin-top: 8px;
  font-size: 12px;
  color: #6b7280;
}

.add-sibling-btn {
  background-color: #991b1b;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.add-sibling-btn:hover {
  background-color: #7f1d1d;
}
</style>