<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Desktop Sidebar -->
    <aside class="fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 hidden lg:flex flex-col">
      <!-- Logo -->
      <div class="h-20 px-8 flex items-center border-b border-gray-100">
        <NuxtLink to="/dashboard" class="flex items-center gap-3 group">
          <div class="w-10 h-10 bg-black rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <Store class="text-white w-5 h-5" />
          </div>
          <div class="flex flex-col">
            <span class="text-base font-black text-gray-900 tracking-tight leading-none">SellerHub</span>
            <span class="text-[10px] font-bold text-gray-400 mt-1">CampusLink</span>
          </div>
        </NuxtLink>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        <p class="px-4 mb-4 text-[10px] font-bold text-gray-400 tracking-[0.2em]">Management</p>
        <NuxtLink 
          v-for="item in navItems" 
          :key="item.to" 
          :to="item.to" 
          class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all group" 
          :class="isActive(item.to) 
            ? 'bg-black text-white' 
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'"
        >
          <component :is="item.icon" class="w-5 h-5 transition-transform group-hover:scale-110" />
          <span>{{ item.name }}</span>
        </NuxtLink>
      </nav>

      <!-- Bottom User Section -->
      <div class="p-4 border-t border-gray-100">
        <button 
          @click="logout" 
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all group"
        >
          <LogOut class="w-5 h-5 transition-transform group-hover:translate-x-1" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Wrapper -->
    <div class="lg:pl-64 min-h-screen flex flex-col">
      <!-- Top Bar -->
      <header class="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 px-6 lg:px-10 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button @click="showMobileMenu = true" class="lg:hidden w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50">
            <Menu class="w-5 h-5" />
          </button>
          <div class="flex flex-col">
            <h2 class="text-sm font-black text-gray-900">{{ currentPageTitle }}</h2>
            <p class="text-[10px] text-gray-400 font-bold mt-0.5">Welcome back, {{ user?.name?.split(' ')[0] }}</p>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <!-- Campus Badge -->
          <div class="hidden md:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gray-50 border border-gray-100">
            <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span class="text-xs font-bold text-gray-600 tracking-tight">{{ currentCampus || 'Campus' }}</span>
          </div>

          <!-- User Profile -->
          <div class="flex items-center gap-4 pl-6 border-l border-gray-100">
            <div class="hidden sm:block text-right">
              <p class="text-sm font-black text-gray-900 leading-none">{{ user?.name || 'Seller' }}</p>
              <p class="text-[10px] text-gray-400 font-bold mt-1">Store Manager</p>
            </div>
            <div class="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden">
              <img 
                :src="user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Seller'}`" 
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-6 lg:p-10">
        <slot />
      </main>
    </div>

    <!-- Mobile Menu -->
    <transition name="fade">
      <div v-if="showMobileMenu" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden" @click="showMobileMenu = false">
        <transition name="slide">
          <aside v-if="showMobileMenu" class="absolute left-0 top-0 w-80 h-full bg-white flex flex-col shadow-2xl" @click.stop>
            <div class="h-20 px-8 flex items-center justify-between border-b border-gray-100">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                  <Store class="text-white w-5 h-5" />
                </div>
                <span class="text-base font-black text-gray-900 tracking-tight">SellerHub</span>
              </div>
              <button @click="showMobileMenu = false" class="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
                <X class="w-5 h-5" />
              </button>
            </div>

            <nav class="flex-1 px-4 py-8 space-y-2">
              <NuxtLink 
                v-for="item in navItems" 
                :key="item.to" 
                :to="item.to" 
                @click="showMobileMenu = false"
                class="flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold transition-all" 
                :class="isActive(item.to) 
                  ? 'bg-black text-white' 
                  : 'text-gray-500 hover:bg-gray-100'"
              >
                <component :is="item.icon" class="w-5 h-5" />
                <span>{{ item.name }}</span>
              </NuxtLink>
            </nav>

            <div class="p-6 border-t border-gray-100">
              <button @click="logout" class="w-full flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all">
                <LogOut class="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </transition>
      </div>
    </transition>

    <ChatWidget />
  </div>
</template>

<script setup>
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  TrendingUp, 
  Wallet, 
  UserCircle, 
  Store, 
  LogOut, 
  Menu, 
  X,
  MessageSquare
} from 'lucide-vue-next'

const route = useRoute()
const { user, logOut: logoutUser } = useUser()
const showMobileMenu = ref(false)

const navItems = [
  { name: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { name: 'Orders', to: '/dashboard/orders', icon: ShoppingCart },
  { name: 'Products', to: '/dashboard/products', icon: Package },
  { name: 'Analytics', to: '/dashboard/analytics', icon: TrendingUp },
  { name: 'Payouts', to: '/dashboard/payouts', icon: Wallet },
  { name: 'Profile', to: '/dashboard/profile', icon: UserCircle },
  { name: 'Support Hub', to: '/dashboard/support', icon: MessageSquare },
]

const isActive = (path) => {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}

const currentPageTitle = computed(() => {
  const activeItem = navItems.find(item => isActive(item.to))
  return activeItem ? activeItem.name : 'Dashboard'
})

const currentCampus = computed(() => user.value?.campus?.name)

const { confirm } = useConfirmDialog()

const logout = async () => {
  const confirmed = await confirm({
    title: 'Confirm Sign Out',
    message: 'Are you sure you want to sign out? You will need to log back in to manage your store.',
    confirmText: 'Sign out',
    cancelText: 'Stay logged in',
    variant: 'danger'
  })

  if (confirmed) {
    logoutUser()
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

body {
  background-color: #f9fafb;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.15s ease;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
}

.slide-enter-active, .slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(-100%);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

* {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #d1d5db;
}
</style>
