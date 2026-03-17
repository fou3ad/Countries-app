<template>
  <div class="space-y-6 animate-fadeIn">
    <!-- Header card with hover lift -->
    <div
      class="rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <h1 class="flex items-center gap-2 text-2xl font-bold text-gray-800">
        <span class="text-3xl">🔍</span>
        <span>Search Countries by Name</span>
      </h1>
      <p class="mt-1 text-gray-600">Find countries by their common or official name</p>
    </div>

    <!-- Search input card -->
    <div class="rounded-lg bg-white p-6 shadow-md">
      <div class="relative">
        <input
          type="text"
          v-model="keyword"
          class="w-full rounded-lg border-2 border-gray-200 bg-white px-4 py-3 pl-11 text-gray-700 transition-all duration-200 hover:border-orange-300 focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/20"
          placeholder="e.g. France, Brazil, Japan"
          @input="debouncedSearch"
        />
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        <!-- Clear button -->
        <button
          v-if="keyword"
          @click="clearSearch"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-all duration-200 hover:scale-110 hover:text-gray-600"
          aria-label="Clear search"
        >
          ✕
        </button>
      </div>
      <p v-if="keyword" class="mt-2 animate-pulse text-sm text-gray-500">
        Showing results for "{{ keyword }}"
      </p>
    </div>

    <!-- Loading state with spinner -->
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

    <!-- Results (Countries component handles its own card) -->
    <div v-else>
      <Countries :countries="countryStore.searchedCountries" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCountriesStore } from '@/store'
import Countries from '@/components/Countries.vue'

const route = useRoute()
const countryStore = useCountriesStore()
const keyword = ref('')
let debounceTimer = null

function searchCountries() {
  if (keyword.value) {
    countryStore.searchCountries(keyword.value)
  } else {
    countryStore.setSearchedCountries([])
  }
}

const debouncedSearch = () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    searchCountries()
  }, 300)
}

function clearSearch() {
  keyword.value = ''
  countryStore.setSearchedCountries([])
}

onMounted(() => {
  keyword.value = route.params.name
  if (keyword.value) {
    searchCountries()
  }
})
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