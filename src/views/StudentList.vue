<template>
  <div class="student-list-page">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-6 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Students</h1>
          <p class="text-sm text-gray-600 mt-1">Manage student records and data</p>
        </div>
        <button 
          @click="$emit('navigate', 'add-student')"
          class="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-200 shadow-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          <span>Add Student</span>
        </button>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6 bg-gray-50 min-h-screen">
      <!-- Analytics Dashboard -->
      <div v-show="showCharts" class="mb-6">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <!-- Statistics Cards -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900">Total Students</h3>
                <p class="text-3xl font-bold text-blue-600 mt-2">{{ students.length }}</p>
                <p class="text-sm text-gray-600 mt-1">
                  <span class="text-green-600">{{ activeStudentsCount }}</span> Active • 
                  <span class="text-red-600">{{ inactiveStudentsCount }}</span> Inactive
                </p>
              </div>
              <div class="p-3 bg-blue-100 rounded-full">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900">Classes</h3>
                <p class="text-3xl font-bold text-green-600 mt-2">{{ uniqueClasses.length }}</p>
                <p class="text-sm text-gray-600 mt-1">Across {{ uniqueCampuses.length }} campuses</p>
              </div>
              <div class="p-3 bg-green-100 rounded-full">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900">Gender Ratio</h3>
                <div class="mt-2">
                  <div class="flex items-center space-x-4">
                    <span class="text-sm text-blue-600">M: {{ maleCount }}</span>
                    <span class="text-sm text-pink-600">F: {{ femaleCount }}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div class="bg-blue-600 h-2 rounded-l-full" :style="`width: ${malePercentage}%`"></div>
                    <div class="bg-pink-600 h-2 rounded-r-full" :style="`width: ${femalePercentage}%; margin-top: -8px; margin-left: ${malePercentage}%`"></div>
                  </div>
                </div>
              </div>
              <div class="p-3 bg-purple-100 rounded-full">
                <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Campus Distribution Chart -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Students by Campus</h3>
              <button @click="exportChart('campus')" class="text-sm text-gray-600 hover:text-gray-900 underline">Export</button>
            </div>
            <div class="space-y-4">
              <div v-for="campus in campusDistribution" :key="campus.name" class="flex items-center">
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium text-gray-900 capitalize">{{ campus.name || 'Unknown' }} Campus</span>
                    <span class="text-sm text-gray-600">{{ campus.count }} ({{ campus.percentage }}%)</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      class="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500" 
                      :style="`width: ${campus.percentage}%`"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Class Distribution Chart -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Students by Class</h3>
              <button @click="exportChart('class')" class="text-sm text-gray-600 hover:text-gray-900 underline">Export</button>
            </div>
            <div class="space-y-3 max-h-64 overflow-y-auto">
              <div v-for="cls in classDistribution" :key="cls.name" class="flex items-center">
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium text-gray-900">{{ cls.name }}</span>
                    <span class="text-sm text-gray-600">{{ cls.count }}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div 
                      :class="cls.color"
                      class="h-1.5 rounded-full transition-all duration-500" 
                      :style="`width: ${cls.percentage}%`"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Status Timeline Chart -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Student Status Overview</h3>
            <button @click="exportChart('status')" class="text-sm text-gray-600 hover:text-gray-900 underline">Export</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div v-for="status in statusDistribution" :key="status.name" class="text-center p-4 rounded-lg" :class="status.bgClass">
              <div class="text-2xl font-bold" :class="status.textClass">{{ status.count }}</div>
              <div class="text-sm font-medium text-gray-600 mt-1">{{ status.name }} Students</div>
              <div class="text-xs text-gray-500 mt-1">{{ status.percentage }}% of total</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Advanced Filters Panel -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div 
          class="flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer bg-gray-50"
          @click="toggleFilters"
        >
          <div class="flex items-center space-x-3">
            <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 2v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"></path>
            </svg>
            <h3 class="text-lg font-semibold text-gray-900">Advanced Filters</h3>
            <span class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{{ activeFiltersCount }} Active</span>
          </div>
          <svg :class="{ 'rotate-180': showFilters }" class="w-5 h-5 text-gray-500 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
        
        <div v-show="showFilters" class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div class="space-y-2">
              <label class="text-sm font-medium text-gray-700">Campus</label>
              <select v-model="filters.campus" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">All Campuses</option>
                <option value="main">Main Campus</option>
                <option value="north">North Campus</option>
                <option value="south">South Campus</option>
              </select>
            </div>
            
            <div class="space-y-2">
              <label class="text-sm font-medium text-gray-700">Class</label>
              <select v-model="filters.class" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">All Classes</option>
                <option v-for="cls in classes" :key="cls" :value="cls">{{ cls }}</option>
              </select>
            </div>
            
            <div class="space-y-2">
              <label class="text-sm font-medium text-gray-700">Status</label>
              <select v-model="filters.status" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="graduated">Graduated</option>
              </select>
            </div>
            
            <div class="space-y-2">
              <label class="text-sm font-medium text-gray-700">Gender</label>
              <select v-model="filters.gender" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">All Genders</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>
          
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <button @click="clearFilters" class="text-sm text-gray-600 hover:text-gray-900 underline">
                Clear All Filters
              </button>
            </div>
            <div class="text-sm text-gray-600">
              {{ filteredStudents.length }} of {{ students.length }} records match your criteria
            </div>
          </div>
        </div>
      </div>

      <!-- Professional DataTable -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200">
        <!-- DataTable Header Controls -->
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div class="flex items-center justify-between flex-wrap gap-4">
            <!-- Left Controls -->
            <div class="flex items-center space-x-4">
              <!-- Bulk Actions -->
              <div class="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  :checked="selectAll"
                  @change="toggleSelectAll"
                  class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                >
                <span class="text-sm text-gray-600">{{ selectedCount }} selected</span>
              </div>
              
              <!-- Bulk Actions Dropdown -->
              <div v-if="selectedCount > 0" class="relative">
                <button @click="showBulkActions = !showBulkActions" class="bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500">
                  Bulk Actions
                  <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                
                <div v-show="showBulkActions" class="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-40">
                  <button @click="bulkDelete" class="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">Delete Selected</button>
                  <button @click="bulkExport" class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">Export Selected</button>
                  <button @click="bulkStatusChange" class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">Change Status</button>
                </div>
              </div>
              
              <!-- Page Size -->
              <div class="flex items-center space-x-2">
                <label class="text-sm text-gray-600">Show:</label>
                <select v-model="pageSize" class="border border-gray-300 rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
                <span class="text-sm text-gray-600">entries</span>
              </div>
            </div>

            <!-- Right Controls -->
            <div class="flex items-center space-x-2">
              <!-- Charts Toggle -->
              <button @click="showCharts = !showCharts" :class="[
                'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                showCharts 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white' 
                  : 'text-gray-600 hover:text-gray-900 border border-gray-300 hover:bg-gray-50'
              ]">
                <svg class="w-4 h-4 mr-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z"></path>
                </svg>
                Charts
              </button>

              <!-- Group By -->
              <div class="relative">
                <button @click="showGroupBy = !showGroupBy" class="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  <svg class="w-4 h-4 mr-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                  </svg>
                  Group By
                  <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                
                <div v-show="showGroupBy" class="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-40">
                  <div class="p-2">
                    <button @click="setGroupBy('')" :class="['block w-full px-3 py-2 text-left text-sm rounded hover:bg-gray-100', !groupBy ? 'bg-blue-50 text-blue-700' : 'text-gray-700']">
                      No Grouping
                    </button>
                    <button @click="setGroupBy('campus')" :class="['block w-full px-3 py-2 text-left text-sm rounded hover:bg-gray-100', groupBy === 'campus' ? 'bg-blue-50 text-blue-700' : 'text-gray-700']">
                      By Campus
                    </button>
                    <button @click="setGroupBy('class')" :class="['block w-full px-3 py-2 text-left text-sm rounded hover:bg-gray-100', groupBy === 'class' ? 'bg-blue-50 text-blue-700' : 'text-gray-700']">
                      By Class
                    </button>
                    <button @click="setGroupBy('status')" :class="['block w-full px-3 py-2 text-left text-sm rounded hover:bg-gray-100', groupBy === 'status' ? 'bg-blue-50 text-blue-700' : 'text-gray-700']">
                      By Status
                    </button>
                    <button @click="setGroupBy('gender')" :class="['block w-full px-3 py-2 text-left text-sm rounded hover:bg-gray-100', groupBy === 'gender' ? 'bg-blue-50 text-blue-700' : 'text-gray-700']">
                      By Gender
                    </button>
                  </div>
                </div>
              </div>

              <!-- Export Buttons -->
              <div class="flex items-center space-x-1 mr-4">
                <button @click="exportData('copy')" class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors" title="Copy">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                  </svg>
                </button>
                <button @click="exportData('excel')" class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors" title="Excel">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                </button>
                <button @click="exportData('csv')" class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors" title="CSV">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                </button>
                <button @click="exportData('pdf')" class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors" title="PDF">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </button>
                <button @click="printTable" class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors" title="Print">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
                  </svg>
                </button>
              </div>

              <!-- Column Visibility -->
              <div class="relative">
                <button @click="showColumnToggle = !showColumnToggle" class="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  Columns
                  <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                
                <div v-show="showColumnToggle" class="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-48">
                  <div class="p-3 max-h-64 overflow-y-auto">
                    <div v-for="(label, key) in columnLabels" :key="key" class="flex items-center space-x-2 py-1">
                      <input 
                        type="checkbox" 
                        :id="key"
                        v-model="visibleColumns[key]"
                        class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      >
                      <label :for="key" class="text-sm text-gray-700 cursor-pointer">{{ label }}</label>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Search -->
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
                <input 
                  v-model="searchTerm"
                  type="text" 
                  placeholder="Search students..." 
                  class="pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
                >
              </div>
            </div>
          </div>
        </div>

        <!-- Group By Results (when grouping is active) -->
        <div v-if="groupBy && !showCharts" class="mb-4">
          <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="px-6 py-3 border-b border-gray-200 bg-gray-50">
              <h3 class="text-sm font-medium text-gray-900">Grouped by {{ groupByLabel }}</h3>
            </div>
            <div class="divide-y divide-gray-200">
              <div v-for="group in groupedStudents" :key="group.key" class="p-4">
                <div class="flex items-center justify-between mb-3 cursor-pointer" @click="toggleGroup(group.key)">
                  <div class="flex items-center space-x-2">
                    <svg :class="{ 'rotate-90': expandedGroups[group.key] }" class="w-4 h-4 text-gray-400 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                    <span class="font-medium text-gray-900 capitalize">{{ group.label }}</span>
                    <span class="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">{{ group.students.length }} students</span>
                  </div>
                  <div class="w-24 bg-gray-200 rounded-full h-2">
                    <div class="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full" :style="`width: ${(group.students.length / filteredStudents.length * 100)}%`"></div>
                  </div>
                </div>
                
                <div v-show="expandedGroups[group.key]" class="ml-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div v-for="student in group.students.slice(0, 6)" :key="student.id" class="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                      <img :src="student.avatar || '/api/placeholder/32/32'" :alt="student.name" class="w-8 h-8 rounded-full">
                      <div class="flex-1 min-w-0">
                        <div class="text-sm font-medium text-gray-900 truncate">{{ student.name }}</div>
                        <div class="text-xs text-gray-500">{{ student.rollNumber }}</div>
                      </div>
                    </div>
                  </div>
                  <div v-if="group.students.length > 6" class="mt-2 text-center">
                    <button class="text-sm text-blue-600 hover:text-blue-800">
                      View all {{ group.students.length }} students
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Professional Table -->
        <div v-show="!groupBy || showCharts" class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="w-12 px-6 py-4 text-left">
                    <input 
                      type="checkbox" 
                      :checked="selectAll"
                      @change="toggleSelectAll"
                      class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    >
                  </th>
                  
                  <th v-show="visibleColumns.student" @click="sortByColumn('name')" class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors">
                    <div class="flex items-center space-x-1">
                      <span>Student</span>
                      <svg v-if="sortColumn === 'name'" :class="sortDirection === 'asc' ? '' : 'rotate-180'" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                      </svg>
                      <svg v-else class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                      </svg>
                    </div>
                  </th>
                  
                  <th v-show="visibleColumns.class" @click="sortByColumn('class')" class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors">
                    <div class="flex items-center space-x-1">
                      <span>Class</span>
                      <svg v-if="sortColumn === 'class'" :class="sortDirection === 'asc' ? '' : 'rotate-180'" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                      </svg>
                      <svg v-else class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                      </svg>
                    </div>
                  </th>
                  
                  <th v-show="visibleColumns.rollNumber" @click="sortByColumn('rollNumber')" class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors">
                    <div class="flex items-center space-x-1">
                      <span>Roll Number</span>
                      <svg v-if="sortColumn === 'rollNumber'" :class="sortDirection === 'asc' ? '' : 'rotate-180'" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                      </svg>
                      <svg v-else class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                      </svg>
                    </div>
                  </th>
                  
                  <th v-show="visibleColumns.father" @click="sortByColumn('fatherName')" class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors">
                    <div class="flex items-center space-x-1">
                      <span>Father Name</span>
                      <svg v-if="sortColumn === 'fatherName'" :class="sortDirection === 'asc' ? '' : 'rotate-180'" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                      </svg>
                      <svg v-else class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                      </svg>
                    </div>
                  </th>
                  
                  <th v-show="visibleColumns.contact" @click="sortByColumn('mobile')" class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors">
                    <div class="flex items-center space-x-1">
                      <span>Contact</span>
                      <svg v-if="sortColumn === 'mobile'" :class="sortDirection === 'asc' ? '' : 'rotate-180'" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                      </svg>
                      <svg v-else class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                      </svg>
                    </div>
                  </th>
                  
                  <th v-show="visibleColumns.status" @click="sortByColumn('status')" class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors">
                    <div class="flex items-center space-x-1">
                      <span>Status</span>
                      <svg v-if="sortColumn === 'status'" :class="sortDirection === 'asc' ? '' : 'rotate-180'" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                      </svg>
                      <svg v-else class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                      </svg>
                    </div>
                  </th>
                  
                  <th v-show="visibleColumns.actions" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="student in paginatedStudents" :key="student.id" class="hover:bg-gray-50 transition-colors">
                  <td class="w-12 px-6 py-4">
                    <input 
                      type="checkbox" 
                      :value="student.id"
                      v-model="selectedStudents"
                      class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    >
                  </td>
                  
                  <td v-show="visibleColumns.student" class="px-6 py-4">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-12 w-12">
                        <img 
                          :src="student.avatar || '/api/placeholder/48/48'" 
                          :alt="student.name"
                          class="h-12 w-12 rounded-full object-cover border-2 border-gray-200"
                        >
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-semibold text-gray-900">{{ student.name }}</div>
                        <div class="text-sm text-gray-500">{{ student.gender }} • Age {{ student.age }}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td v-show="visibleColumns.class" class="px-6 py-4">
                    <div class="text-sm text-gray-900">{{ student.class }}</div>
                    <div class="text-sm text-gray-500">Section {{ student.section }}</div>
                  </td>
                  
                  <td v-show="visibleColumns.rollNumber" class="px-6 py-4">
                    <div class="text-sm font-medium text-gray-900">{{ student.rollNumber }}</div>
                    <div class="text-sm text-gray-500">{{ student.admissionNo }}</div>
                  </td>
                  
                  <td v-show="visibleColumns.father" class="px-6 py-4">
                    <div class="text-sm text-gray-900">{{ student.fatherName }}</div>
                  </td>
                  
                  <td v-show="visibleColumns.contact" class="px-6 py-4">
                    <div class="text-sm text-gray-900">{{ student.mobile }}</div>
                    <div class="text-sm text-gray-500 truncate max-w-32">{{ student.address }}</div>
                  </td>
                  
                  <td v-show="visibleColumns.status" class="px-6 py-4">
                    <span 
                      :class="{
                        'bg-green-100 text-green-800 border-green-200': student.status === 'Active',
                        'bg-red-100 text-red-800 border-red-200': student.status === 'Inactive',
                        'bg-blue-100 text-blue-800 border-blue-200': student.status === 'Graduated'
                      }"
                      class="inline-flex items-center px-2.5 py-1.5 rounded-full text-xs font-medium border"
                    >
                      <div 
                        :class="{
                          'bg-green-400': student.status === 'Active',
                          'bg-red-400': student.status === 'Inactive',
                          'bg-blue-400': student.status === 'Graduated'
                        }"
                        class="w-1.5 h-1.5 rounded-full mr-2"
                      ></div>
                      {{ student.status }}
                    </span>
                  </td>
                  
                  <td v-show="visibleColumns.actions" class="px-6 py-4 text-right">
                    <div class="relative inline-block">
                      <button @click="toggleActionDropdown(student.id)" class="text-gray-400 hover:text-gray-600 transition-colors">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path>
                        </svg>
                      </button>
                      
                      <div v-show="activeDropdown === student.id" class="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-32">
                        <button class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">View</button>
                        <button class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">Edit</button>
                        <button class="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">Delete</button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Professional Pagination -->
        <div class="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="text-sm text-gray-700">
                Showing <span class="font-medium">{{ startIndex }}</span> to <span class="font-medium">{{ endIndex }}</span> 
                of <span class="font-medium">{{ filteredStudents.length }}</span> results
              </div>
              <div v-if="filteredStudents.length !== students.length" class="text-sm text-gray-500">
                (filtered from {{ students.length }} total entries)
              </div>
            </div>
            
            <nav class="flex items-center space-x-1">
              <button 
                @click="changePage(1)" 
                :disabled="currentPage === 1"
                class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                First
              </button>
              
              <button 
                @click="changePage(currentPage - 1)" 
                :disabled="currentPage === 1"
                class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              
              <template v-for="page in visiblePages" :key="page">
                <button 
                  v-if="page !== '...'"
                  @click="changePage(page)"
                  :class="[
                    'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                    page === currentPage 
                      ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white' 
                      : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                  ]"
                >
                  {{ page }}
                </button>
                <span v-else class="px-3 py-2 text-sm text-gray-500">...</span>
              </template>
              
              <button 
                @click="changePage(currentPage + 1)" 
                :disabled="currentPage === totalPages"
                class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
              
              <button 
                @click="changePage(totalPages)" 
                :disabled="currentPage === totalPages"
                class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Last
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

const emit = defineEmits(['navigate'])

// State
const showFilters = ref(false)
const showBulkActions = ref(false)
const showColumnToggle = ref(false)
const showCharts = ref(false)
const showGroupBy = ref(false)
const activeDropdown = ref(null)
const selectedStudents = ref([])
const groupBy = ref('')
const expandedGroups = ref({})

// Table Configuration
const pageSize = ref(25)
const currentPage = ref(1)
const searchTerm = ref('')
const sortColumn = ref('')
const sortDirection = ref('asc')

// Column Visibility
const visibleColumns = ref({
  student: true,
  class: true,
  rollNumber: true,
  father: true,
  contact: true,
  status: true,
  actions: true
})

const columnLabels = {
  student: 'Student Info',
  class: 'Class & Section',
  rollNumber: 'Roll Number',
  father: 'Father Name',
  contact: 'Contact Info',
  status: 'Status',
  actions: 'Actions'
}

// Filters
const filters = ref({
  campus: '',
  class: '',
  status: '',
  gender: ''
})

const classes = [
  'Pre-Nursery', 'Nursery', 'Prep', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'
]

// Sample Data with more students
const students = ref([
  {
    id: 1,
    name: 'IFRAN KHAN',
    gender: 'Male',
    dob: '04-01-2008',
    age: 17,
    fatherName: 'AKHTAR ALI',
    status: 'Active',
    rollNumber: 'F24-0002',
    admissionNo: 'ADM-2024-001',
    mobile: '+923468080112',
    address: 'SHALPIN KHWAZA KHELA SWAT',
    avatar: '/api/placeholder/48/48',
    campus: 'main',
    class: 'Class 10',
    section: 'A'
  },
  {
    id: 2,
    name: 'SARAH AHMED',
    gender: 'Female',
    dob: '15-03-2009',
    age: 16,
    fatherName: 'MUHAMMAD AHMED',
    status: 'Active',
    rollNumber: 'F24-0003',
    admissionNo: 'ADM-2024-002',
    mobile: '+923001234567',
    address: 'MODEL TOWN LAHORE',
    avatar: '/api/placeholder/48/48',
    campus: 'main',
    class: 'Class 9',
    section: 'B'
  },
  {
    id: 3,
    name: 'HASSAN ALI',
    gender: 'Male',
    dob: '22-07-2007',
    age: 18,
    fatherName: 'ALI HASSAN',
    status: 'Graduated',
    rollNumber: 'F24-0004',
    admissionNo: 'ADM-2024-003',
    mobile: '+923219876543',
    address: 'DEFENCE PHASE 2 KARACHI',
    avatar: '/api/placeholder/48/48',
    campus: 'north',
    class: 'Class 12',
    section: 'A'
  },
  {
    id: 4,
    name: 'FATIMA SHAH',
    gender: 'Female',
    dob: '10-11-2008',
    age: 16,
    fatherName: 'SHAH NAWAZ',
    status: 'Active',
    rollNumber: 'F24-0005',
    admissionNo: 'ADM-2024-004',
    mobile: '+923445566778',
    address: 'GULSHAN-E-IQBAL KARACHI',
    avatar: '/api/placeholder/48/48',
    campus: 'south',
    class: 'Class 9',
    section: 'C'
  },
  {
    id: 5,
    name: 'AHMED MALIK',
    gender: 'Male',
    dob: '05-09-2009',
    age: 15,
    fatherName: 'MALIK JAVED',
    status: 'Inactive',
    rollNumber: 'F24-0006',
    admissionNo: 'ADM-2024-005',
    mobile: '+923334455667',
    address: 'JOHAR TOWN LAHORE',
    avatar: '/api/placeholder/48/48',
    campus: 'main',
    class: 'Class 8',
    section: 'A'
  }
])

// Computed Properties
const activeFiltersCount = computed(() => {
  return Object.values(filters.value).filter(value => value !== '').length
})

const filteredStudents = computed(() => {
  let filtered = students.value.filter(student => {
    const matchesSearch = !searchTerm.value || 
      student.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      student.fatherName.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      student.mobile.includes(searchTerm.value) ||
      student.admissionNo.toLowerCase().includes(searchTerm.value.toLowerCase())
    
    const matchesCampus = !filters.value.campus || student.campus === filters.value.campus
    const matchesClass = !filters.value.class || student.class === filters.value.class
    const matchesStatus = !filters.value.status || student.status.toLowerCase() === filters.value.status
    const matchesGender = !filters.value.gender || student.gender.toLowerCase() === filters.value.gender
    
    return matchesSearch && matchesCampus && matchesClass && matchesStatus && matchesGender
  })

  // Apply sorting
  if (sortColumn.value) {
    filtered = filtered.sort((a, b) => {
      let aValue = a[sortColumn.value]
      let bValue = b[sortColumn.value]
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }
      
      if (sortDirection.value === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })
  }
  
  return filtered
})

const paginatedStudents = computed(() => {
  const start = (currentPage.value - 1) * parseInt(pageSize.value)
  const end = start + parseInt(pageSize.value)
  return filteredStudents.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredStudents.value.length / parseInt(pageSize.value))
})

const startIndex = computed(() => {
  if (filteredStudents.value.length === 0) return 0
  return (currentPage.value - 1) * parseInt(pageSize.value) + 1
})

const endIndex = computed(() => {
  const end = currentPage.value * parseInt(pageSize.value)
  return Math.min(end, filteredStudents.value.length)
})

const selectedCount = computed(() => {
  return selectedStudents.value.length
})

const selectAll = computed(() => {
  return paginatedStudents.value.length > 0 && selectedStudents.value.length === paginatedStudents.value.length
})

const visiblePages = computed(() => {
  const pages = []
  const total = totalPages.value
  const current = currentPage.value
  
  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) pages.push(i)
      pages.push('...')
      pages.push(total)
    } else if (current >= total - 3) {
      pages.push(1)
      pages.push('...')
      for (let i = total - 4; i <= total; i++) pages.push(i)
    } else {
      pages.push(1)
      pages.push('...')
      for (let i = current - 1; i <= current + 1; i++) pages.push(i)
      pages.push('...')
      pages.push(total)
    }
  }
  
  return pages
})

// Chart Analytics
const activeStudentsCount = computed(() => {
  return students.value.filter(s => s.status === 'Active').length
})

const inactiveStudentsCount = computed(() => {
  return students.value.filter(s => s.status !== 'Active').length
})

const maleCount = computed(() => {
  return students.value.filter(s => s.gender === 'Male').length
})

const femaleCount = computed(() => {
  return students.value.filter(s => s.gender === 'Female').length
})

const malePercentage = computed(() => {
  return students.value.length > 0 ? Math.round((maleCount.value / students.value.length) * 100) : 0
})

const femalePercentage = computed(() => {
  return students.value.length > 0 ? Math.round((femaleCount.value / students.value.length) * 100) : 0
})

const uniqueClasses = computed(() => {
  return [...new Set(students.value.map(s => s.class))]
})

const uniqueCampuses = computed(() => {
  return [...new Set(students.value.map(s => s.campus))]
})

const campusDistribution = computed(() => {
  const campuses = {}
  students.value.forEach(student => {
    const campus = student.campus || 'unknown'
    campuses[campus] = (campuses[campus] || 0) + 1
  })
  
  return Object.entries(campuses).map(([name, count]) => ({
    name,
    count,
    percentage: Math.round((count / students.value.length) * 100)
  })).sort((a, b) => b.count - a.count)
})

const classDistribution = computed(() => {
  const classes = {}
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-red-500',
    'bg-indigo-500', 'bg-pink-500', 'bg-gray-500', 'bg-orange-500', 'bg-teal-500'
  ]
  
  students.value.forEach(student => {
    const cls = student.class
    classes[cls] = (classes[cls] || 0) + 1
  })
  
  return Object.entries(classes).map(([name, count], index) => ({
    name,
    count,
    percentage: Math.round((count / students.value.length) * 100),
    color: colors[index % colors.length]
  })).sort((a, b) => b.count - a.count)
})

const statusDistribution = computed(() => {
  const statuses = {
    'Active': { count: 0, bgClass: 'bg-green-50', textClass: 'text-green-600' },
    'Inactive': { count: 0, bgClass: 'bg-red-50', textClass: 'text-red-600' },
    'Graduated': { count: 0, bgClass: 'bg-blue-50', textClass: 'text-blue-600' }
  }
  
  students.value.forEach(student => {
    if (statuses[student.status]) {
      statuses[student.status].count++
    }
  })
  
  return Object.entries(statuses).map(([name, data]) => ({
    name,
    count: data.count,
    percentage: Math.round((data.count / students.value.length) * 100),
    bgClass: data.bgClass,
    textClass: data.textClass
  }))
})

// Grouping
const groupByLabel = computed(() => {
  const labels = {
    'campus': 'Campus',
    'class': 'Class',
    'status': 'Status', 
    'gender': 'Gender'
  }
  return labels[groupBy.value] || ''
})

const groupedStudents = computed(() => {
  if (!groupBy.value) return []
  
  const groups = {}
  filteredStudents.value.forEach(student => {
    const key = student[groupBy.value] || 'Unknown'
    if (!groups[key]) {
      groups[key] = []
    }
    groups[key].push(student)
  })
  
  return Object.entries(groups).map(([key, students]) => ({
    key,
    label: key === 'Unknown' ? 'Not Specified' : key,
    students
  })).sort((a, b) => b.students.length - a.students.length)
})

// Methods
const toggleFilters = () => {
  showFilters.value = !showFilters.value
}

const clearFilters = () => {
  filters.value = {
    campus: '',
    class: '',
    status: '',
    gender: ''
  }
}

const sortByColumn = (column) => {
  if (sortColumn.value === column) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortColumn.value = column
    sortDirection.value = 'asc'
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedStudents.value = []
  } else {
    selectedStudents.value = paginatedStudents.value.map(student => student.id)
  }
}

const toggleActionDropdown = (studentId) => {
  activeDropdown.value = activeDropdown.value === studentId ? null : studentId
}

const exportData = (format) => {
  const data = selectedStudents.value.length > 0 
    ? students.value.filter(s => selectedStudents.value.includes(s.id))
    : filteredStudents.value

  switch(format) {
    case 'copy':
      const textData = data.map(s => 
        `${s.name}\t${s.class}\t${s.rollNumber}\t${s.fatherName}\t${s.mobile}\t${s.status}`
      ).join('\n')
      navigator.clipboard.writeText(textData)
      break
      
    case 'csv':
    case 'excel':
      const csvContent = [
        ['Name', 'Class', 'Roll Number', 'Father Name', 'Mobile', 'Status'].join(','),
        ...data.map(s => 
          `"${s.name}","${s.class}","${s.rollNumber}","${s.fatherName}","${s.mobile}","${s.status}"`
        )
      ].join('\n')
      
      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `students.${format === 'excel' ? 'xlsx' : 'csv'}`
      a.click()
      window.URL.revokeObjectURL(url)
      break
  }
}

const printTable = () => {
  window.print()
}

const bulkDelete = () => {
  if (confirm(`Are you sure you want to delete ${selectedCount.value} students?`)) {
    // Handle bulk delete
    selectedStudents.value = []
    showBulkActions.value = false
  }
}

const bulkExport = () => {
  exportData('csv')
  showBulkActions.value = false
}

const bulkStatusChange = () => {
  // Handle bulk status change
  showBulkActions.value = false
}

const setGroupBy = (group) => {
  groupBy.value = group
  showGroupBy.value = false
  currentPage.value = 1
  if (group) {
    // Initialize all groups as collapsed
    expandedGroups.value = {}
  }
}

const toggleGroup = (groupKey) => {
  expandedGroups.value[groupKey] = !expandedGroups.value[groupKey]
}

const exportChart = (type) => {
  // Chart export functionality
  const data = {
    'campus': campusDistribution.value,
    'class': classDistribution.value,
    'status': statusDistribution.value
  }
  
  const chartData = data[type] || []
  const csvContent = [
    ['Label', 'Count', 'Percentage'].join(','),
    ...chartData.map(item => `"${item.name}",${item.count},${item.percentage}%`)
  ].join('\n')
  
  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `student-${type}-distribution.csv`
  a.click()
  window.URL.revokeObjectURL(url)
}

// Watchers
watch([searchTerm, filters], () => {
  currentPage.value = 1
}, { deep: true })

watch(pageSize, () => {
  currentPage.value = 1
})

// Lifecycle
onMounted(() => {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.relative')) {
      activeDropdown.value = null
      showBulkActions.value = false
      showColumnToggle.value = false
      showGroupBy.value = false
    }
  })
})
</script>

<style scoped>
.student-list-page {
  min-height: 100vh;
  background-color: #f9fafb;
}

/* Professional table styling */
table {
  border-collapse: separate;
  border-spacing: 0;
}

th {
  position: sticky;
  top: 0;
  z-index: 1;
}

/* Smooth transitions */
.transition-all {
  transition: all 0.2s ease;
}

.transition-colors {
  transition: color 0.2s ease, background-color 0.2s ease;
}

.transition-transform {
  transition: transform 0.2s ease;
}

/* Focus states */
.focus\:ring-2:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
}

.focus\:ring-blue-500:focus {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
}

/* Custom scrollbar */
.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f5f9;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>