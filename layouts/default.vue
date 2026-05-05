<template>
  <div class="min-h-screen bg-dark-50 flex">
    <!-- Desktop Sidebar -->
    <aside class="hidden md:flex w-72 bg-white border-r border-dark-100 flex-col h-screen sticky top-0">
      <div class="p-8">
        <h1 class="text-2xl font-black text-primary-600 tracking-tight">CAMPUSLINK</h1>
        <p class="text-[10px] font-black text-dark-400 uppercase tracking-widest mt-1">Seller Dashboard</p>
      </div>

      <nav class="flex-1 px-4 space-y-2">
        <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" class="flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold transition-all" :class="route.path === item.to ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-500/5' : 'text-dark-500 hover:bg-dark-50'">
          <Icon :name="item.icon" class="text-2xl" />
          {{ item.name }}
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-dark-100">
        <button @click="logout" class="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-all">
          <Icon name="ph:power-bold" class="text-2xl" />
          Logout
        </button>
      </div>
    </aside>

    <!-- Mobile Header -->
    <header class="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-dark-100 px-6 flex items-center justify-between z-50">
      <h1 class="text-xl font-black text-primary-600 tracking-tight">CAMPUSLINK</h1>
      <button @click="showMobileMenu = !showMobileMenu" class="w-10 h-10 flex items-center justify-center rounded-xl bg-dark-50">
        <Icon :name="showMobileMenu ? 'ph:x-bold' : 'ph:list-bold'" class="text-xl" />
      </button>
    </header>

    <!-- Mobile Menu Overlay -->
    <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-4" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-4">
      <div v-if="showMobileMenu" class="md:hidden fixed inset-0 top-16 bg-white z-40 p-6 flex flex-col">
        <nav class="flex-1 space-y-4">
          <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" @click="showMobileMenu = false" class="flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-lg" :class="route.path === item.to ? 'bg-primary-50 text-primary-600' : 'text-dark-500'">
            <Icon :name="item.icon" class="text-2xl" />
            {{ item.name }}
          </NuxtLink>
        </nav>
        <button @click="logout" class="flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-lg text-red-500 bg-red-50 mt-4">
          <Icon name="ph:power-bold" class="text-2xl" />
          Logout
        </button>
      </div>
    </transition>

    <!-- Main Content -->
    <main class="flex-1 pt-20 md:pt-8 px-6 md:px-12 pb-12 overflow-x-hidden">
      <div class="max-w-6xl mx-auto">
        <slot />
        <ChatWidget />
      </div>
    </main>
  </div>
</template>

<script setup>
const route = useRoute()
const { logOut: logout } = useUser()
const showMobileMenu = ref(false)

const navItems = [
  { name: 'Dashboard', to: '/dashboard', icon: 'ph:layout-duotone' },
  { name: 'Orders', to: '/dashboard/orders', icon: 'ph:shopping-cart-duotone' },
  { name: 'Products', to: '/dashboard/products', icon: 'ph:package-duotone' },
  { name: 'Profile', to: '/dashboard/profile', icon: 'ph:user-circle-duotone' },
]
</script>
