<template>
  <div class="space-y-6 animate-fadeIn">
    <!-- Header card -->
    <div
      class="rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <h1 class="flex items-center gap-2 text-2xl font-bold text-gray-800">
        <span class="text-3xl">🌍</span>
        <span>Search Countries by Region</span>
      </h1>
      <p class="mt-1 text-gray-600">Select a region to see all countries in that area</p>
    </div>

    <!-- Region select card -->
    <div class="rounded-lg bg-white p-6 shadow-md">
      <div class="relative">
        <select
          v-model="selectedRegion"
          @change="searchByRegion"
          class="w-full appearance-none rounded-lg border-2 border-gray-200 bg-white px-4 py-3 pl-11 pr-10 text-gray-700 transition-all duration-200 hover:border-orange-300 focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/20"
        >
          <option value="" disabled selected>Select a region</option>
          <option
            v-for="region in regions"
            :key="region"
            :value="region"
          >
            {{ region }}
          </option>
        </select>
        <!-- Region icon -->
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🌍</span>
        <!-- Custom dropdown arrow -->
        <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▼</span>
        <!-- Clear button (appears when a region is selected) -->
        <button
          v-if="selectedRegion"
          @click="clearSelection"
          class="absolute right-10 top-1/2 -translate-y-1/2 text-gray-400 transition-all duration-200 hover:scale-110 hover:text-gray-600"
          aria-label="Clear selection"
        >
          ✕
        </button>
      </div>
      <p v-if="selectedRegion" class="mt-2 animate-pulse text-sm text-gray-500">
        Showing countries in {{ selectedRegion }}
      </p>
    </div>

    <!-- Loading state -->
    <div
      v-if="countryStore.loading"
      class="flex flex-col items-center gap-4 rounded-lg bg-white p-12 text-center shadow-md"
    >
      <div
        class="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500"
      ></div>
      <p class="text-lg text-gray-500">Searching countries...</p>
    </div>

    <!-- Error state -->
    <div
      v-else-if="countryStore.error"
      class="rounded-lg bg-white p-12 text-center shadow-md border-l-4 border-red-500"
    >
      <p class="flex items-center justify-center gap-2 text-lg text-red-500">
        <span>⚠️</span> Error: {{ countryStore.error }}
      </p>
    </div>

    <!-- Results -->
    <div v-else>
      <Countries :countries="countryStore.searchedCountries" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCountriesStore } from '@/store'
import Countries from '@/components/Countries.vue'

const countryStore = useCountriesStore()
const selectedRegion = ref('')

// List of regions from REST Countries API
const regions = [
  'Africa',
  'Americas',
  'Asia',
  'Europe',
  'Oceania'
]

function searchByRegion() {
  if (selectedRegion.value) {
    countryStore.searchByRegion(selectedRegion.value)
  } else {
    countryStore.setSearchedCountries([])
  }
}

function clearSelection() {
  selectedRegion.value = ''
  countryStore.setSearchedCountries([])
}
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fadeIn {
  animation: fadeIn 0.5s ease-out;
}
</style>