<template>
  <div class="mx-auto max-w-[900px] space-y-6 p-8 animate-fadeIn">
    <!-- Back button with hover animation -->
    <button
      @click="$router.back()"
      class="mb-2 flex items-center gap-2 text-gray-600 transition-all duration-200 hover:-translate-x-1 hover:text-orange-500"
    >
      <span class="text-xl">←</span> Back
    </button>

    <!-- Main card with hover lift -->
    <div
      v-if="countryStore.currentCountry"
      class="rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <!-- Title -->
      <h1 class="mb-2 text-4xl font-bold text-gray-800">
        {{ countryStore.currentCountry.name.common }}
      </h1>
      <p class="mb-6 text-lg text-gray-600">
        {{ countryStore.currentCountry.name.official }}
      </p>

      <!-- Flag and basic info grid -->
      <div class="flex flex-col gap-6 md:flex-row">
        <!-- Flag with zoom on hover -->
        <div class="group overflow-hidden rounded-lg md:w-1/3">
          <img
            :src="countryStore.currentCountry.flags.png"
            :alt="countryStore.currentCountry.flags.alt || `Flag of ${countryStore.currentCountry.name.common}`"
            class="w-full rounded-lg shadow transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <!-- Key facts grid -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:w-2/3">
          <div>
            <strong class="font-semibold text-gray-700">Capital:</strong>
            {{ countryStore.currentCountry.capital?.[0] || 'N/A' }}
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Region:</strong>
            {{ countryStore.currentCountry.region }}
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Subregion:</strong>
            {{ countryStore.currentCountry.subregion || 'N/A' }}
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Population:</strong>
            {{ formatNumber(countryStore.currentCountry.population) }}
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Area:</strong>
            {{ formatNumber(countryStore.currentCountry.area) }} km²
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Languages:</strong>
            {{ formatLanguages(countryStore.currentCountry.languages) }}
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Currencies:</strong>
            {{ formatCurrencies(countryStore.currentCountry.currencies) }}
          </div>
          <div>
            <strong class="font-semibold text-gray-700">Timezones:</strong>
            {{ countryStore.currentCountry.timezones?.join(', ') }}
          </div>
        </div>
      </div>

      <!-- Borders section with pill hover effect -->
      <div v-if="countryStore.currentCountry.borders?.length" class="mt-6">
        <h2 class="mb-3 text-2xl font-semibold text-gray-800">Bordering Countries</h2>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="border in countryStore.currentCountry.borders"
            :key="border"
            class="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-all duration-200 hover:scale-105 hover:bg-orange-500 hover:text-white"
          >
            {{ border }}
          </span>
        </div>
      </div>

      <!-- Additional info rows -->
      <div class="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div><strong class="font-semibold">CCA3:</strong> {{ countryStore.currentCountry.cca3 }}</div>
        <div><strong class="font-semibold">Independent:</strong> {{ countryStore.currentCountry.independent ? 'Yes' : 'No' }}</div>
        <div><strong class="font-semibold">UN Member:</strong> {{ countryStore.currentCountry.unMember ? 'Yes' : 'No' }}</div>
        <div><strong class="font-semibold">Landlocked:</strong> {{ countryStore.currentCountry.landlocked ? 'Yes' : 'No' }}</div>
        <div><strong class="font-semibold">Start of week:</strong> {{ countryStore.currentCountry.startOfWeek || 'N/A' }}</div>
      </div>

      <!-- Map links with button hover effects -->
      <div class="mt-6 flex flex-wrap gap-3">
        <a
          v-if="countryStore.currentCountry.maps?.googleMaps"
          :href="countryStore.currentCountry.maps.googleMaps"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-orange-600 hover:shadow-md active:scale-95"
        >
          <span>🗺️</span> Google Maps
        </a>
        <a
          v-if="countryStore.currentCountry.maps?.openStreetMaps"
          :href="countryStore.currentCountry.maps.openStreetMaps"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 active:scale-95"
        >
          <span>📍</span> OpenStreetMap
        </a>
      </div>
    </div>

    <!-- Loading state with spinner -->
    <div
      v-else-if="countryStore.loading"
      class="flex flex-col items-center gap-4 rounded-lg bg-white p-12 text-center shadow-md"
    >
      <div class="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500"></div>
      <p class="text-lg text-gray-500">Loading country details...</p>
    </div>

    <!-- Not found state -->
    <div v-else class="rounded-lg bg-white p-12 text-center shadow-md">
      <p class="text-lg text-red-500">Country not found.</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCountriesStore } from '@/store'

const route = useRoute()
const countryStore = useCountriesStore()

// Formatting helpers
const formatNumber = (num) => num?.toLocaleString() ?? 'N/A'
const formatLanguages = (langs) => {
  if (!langs) return 'N/A'
  return Object.values(langs).join(', ')
}
const formatCurrencies = (currs) => {
  if (!currs) return 'N/A'
  return Object.values(currs).map(c => `${c.name} (${c.symbol})`).join(', ')
}

onMounted(() => {
  countryStore.fetchCountryByCode(route.params.id)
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