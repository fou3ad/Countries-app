<template>
  <!-- Card wrapper when countries exist -->
  <div
    v-if="countries.length"
    class="rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl"
  >
    <TransitionGroup
      name="stagger"
      tag="div"
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      appear
    >
      <CountryItem
        v-for="country in countries"
        :key="country.cca3"
        :country="country"
      />
    </TransitionGroup>
  </div>

  <!-- Empty state card (with subtle shadow, no hover effect) -->
  <div
    v-else
    class="rounded-lg bg-white p-12 text-center shadow-md"
  >
    <p class="text-lg text-gray-500">No countries found. Try a different search.</p>
  </div>
</template>

<script setup>
import CountryItem from './CountryItem.vue'

defineProps({
  countries: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
/* Staggered fade + slide animation */
.stagger-enter-active {
  transition: all 0.4s ease-out;
}
.stagger-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.stagger-enter-to {
  opacity: 1;
  transform: translateY(0);
}

/* Delay each card for a cascade effect */
.stagger-enter-active:nth-child(1) { transition-delay: 0.05s; }
.stagger-enter-active:nth-child(2) { transition-delay: 0.1s; }
.stagger-enter-active:nth-child(3) { transition-delay: 0.15s; }
.stagger-enter-active:nth-child(4) { transition-delay: 0.2s; }
.stagger-enter-active:nth-child(5) { transition-delay: 0.25s; }
.stagger-enter-active:nth-child(6) { transition-delay: 0.3s; }
.stagger-enter-active:nth-child(7) { transition-delay: 0.35s; }
.stagger-enter-active:nth-child(8) { transition-delay: 0.4s; }
</style>