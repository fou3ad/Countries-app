<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Mobile menu button (visible only on small screens) -->
    <button
      @click="sidebarOpen = true"
      class="fixed left-4 top-4 z-20 rounded-lg bg-orange-500 p-2 text-white shadow-lg lg:hidden"
      aria-label="Open menu"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <!-- Overlay for mobile (closes sidebar when clicked) -->
    <transition
      enter-active-class="transition-opacity duration-300"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="sidebarOpen"
        @click="sidebarOpen = false"
        class="fixed inset-0 z-30 bg-black/50 lg:hidden"
      ></div>
    </transition>

    <!-- Sidebar -->
    <transition
      enter-active-class="transition-transform duration-300 ease-out"
      leave-active-class="transition-transform duration-200 ease-in"
      enter-from-class="-translate-x-full"
      leave-to-class="-translate-x-full"
    >
      <aside
        v-if="sidebarOpen || isLargeScreen"
        class="fixed left-0 top-0 z-40 flex h-full w-64 flex-col bg-white shadow-xl lg:static lg:translate-x-0"
      >
        <!-- Sidebar header with logo and close button (mobile) -->
        <div class="flex items-center justify-between border-b border-gray-200 px-4 py-5">
          <h2 class="text-xl font-bold text-gray-800">🌍 REST Countries</h2>
          <button
            @click="sidebarOpen = false"
            class="rounded-lg p-1 hover:bg-gray-100 lg:hidden"
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Navigation links – exactly matching your routes -->
        <nav class="flex-1 space-y-1 px-2 py-4">
          <router-link
            :to="{ name: 'country-by-name' }"
            class="flex items-center space-x-3 rounded-lg px-3 py-2 text-gray-700 transition hover:bg-orange-500 hover:text-white"
            active-class="bg-orange-500 text-white"
          >
            <span class="text-lg">🏷️</span>
            <span>Search by Name</span>
          </router-link>

          <router-link
            :to="{ name: 'country-by-capital' }"
            class="flex items-center space-x-3 rounded-lg px-3 py-2 text-gray-700 transition hover:bg-orange-500 hover:text-white"
            active-class="bg-orange-500 text-white"
          >
            <span class="text-lg">🏛️</span>
            <span>Search by Capital</span>
          </router-link>

          <router-link
            :to="{ name: 'country-by-language' }"
            class="flex items-center space-x-3 rounded-lg px-3 py-2 text-gray-700 transition hover:bg-orange-500 hover:text-white"
            active-class="bg-orange-500 text-white"
          >
            <span class="text-lg">🗣️</span>
            <span>Search by Language</span>
          </router-link>

          <router-link
               :to="{ name: 'country-by-region' }"
            class="flex items-center space-x-3 rounded-lg px-3 py-2 text-gray-700 transition-all duration-200 hover:bg-orange-500 hover:text-white "
            active-class="bg-orange-500 text-white"
            >
                 <span class="text-lg transition-transform duration-200 group-hover:scale-110">🌍</span>
                 <span>Search by Region</span>
           </router-link>
        </nav>
      </aside>
    </transition>

    <!-- Main content area – renders the child routes -->
    <main class="flex-1 overflow-y-auto p-6">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const sidebarOpen = ref(false)
const isLargeScreen = ref(window.innerWidth >= 1024) // lg breakpoint

const checkScreenSize = () => {
  isLargeScreen.value = window.innerWidth >= 1024
  // Auto-close sidebar when resizing from mobile to desktop (optional)
  if (isLargeScreen.value) {
    sidebarOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', checkScreenSize)
  checkScreenSize()
})

onUnmounted(() => {
  window.removeEventListener('resize', checkScreenSize)
})
</script>