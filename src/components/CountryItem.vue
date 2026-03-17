<template>
  <div class="overflow-hidden rounded-lg bg-white shadow-md transition hover:shadow-lg">
    <!-- Flag image -->
    <img
      :src="country.flags.png"
      :alt="country.flags.alt || `Flag of ${country.name.common}`"
      class="h-40 w-full object-cover"
    />

    <!-- Content -->
    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-800">{{ country.name.common }}</h3>
      <p class="text-sm text-gray-600">
        <span class="font-medium">Capital:</span> {{ country.capital?.[0] || 'N/A' }}
      </p>
      <p class="text-sm text-gray-600">
        <span class="font-medium">Region:</span> {{ country.region }}
      </p>

      <!-- Details button – adjust the route name as needed -->
      <router-link
        :to="{ name: 'country-details', params: { id: country.cca3 } }"
        class="mt-4 inline-block w-full rounded-md bg-orange-500 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-orange-600"
      >
        View Details
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  country: {
    type: Object,
    required: true
  }
})
</script>