<template>
  <div class="min-h-screen bg-white">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-dark-100/50">
      <div class="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6">
            <Store class="text-white w-6 h-6" />
          </div>
          <div class="flex flex-col">
            <span class="text-xl font-bold tracking-tight text-dark-900 leading-none">CampusLink</span>
            <span class="text-[10px] font-bold text-indigo-600 tracking-[0.2em] mt-1 uppercase">Seller Academy</span>
          </div>
        </NuxtLink>
        <div class="flex items-center gap-4">
          <NuxtLink to="/login" class="font-bold text-dark-900 hover:text-indigo-600 transition-colors text-sm">Sign in</NuxtLink>
          <NuxtLink to="/signup" class="px-6 py-2.5 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all">Get started</NuxtLink>
        </div>
      </div>
    </nav>

    <div class="pt-40 pb-32 px-6">
      <div class="max-w-5xl mx-auto">
        <div class="mb-20 text-center animate-fade-in-up">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 rounded-3xl text-indigo-600 mb-8">
            <GraduationCap class="w-10 h-10" />
          </div>
          <h1 class="text-5xl md:text-7xl font-bold text-dark-900 tracking-tight mb-6">Master your market.</h1>
          <p class="text-xl text-dark-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Free educational resources designed specifically for student entrepreneurs. Learn the exact strategies top sellers use to generate millions in sales.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 animate-fade-in">
          <div v-for="course in courses" :key="course.id" class="p-10 border border-dark-100 rounded-[40px] hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-50 transition-all duration-300 group bg-white">
            <div class="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
              <component :is="course.icon" class="w-6 h-6" />
            </div>
            <h3 class="text-2xl font-bold text-dark-900 mb-4">{{ course.title }}</h3>
            <p class="text-dark-500 mb-8 leading-relaxed text-lg font-medium">{{ course.description }}</p>
            <button class="flex items-center gap-3 text-indigo-600 font-bold group-hover:translate-x-2 transition-transform">
              Start Learning <ArrowRight class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Store, ArrowRight, BookOpen, Target, TrendingUp, Users, GraduationCap } from 'lucide-vue-next'

definePageMeta({ layout: false })

const courses = [
  { id: 1, title: 'Store Setup 101', description: 'Learn how to perfectly configure your CampusLink store, optimize product listings, and make an unforgettable first impression.', icon: BookOpen },
  { id: 2, title: 'Zero-Cost Marketing', description: 'Discover proven strategies to attract student buyers and leverage promoters without spending a single kobo on paid ads.', icon: Target },
  { id: 3, title: 'Scaling Operations', description: 'Advanced techniques for managing bulk orders, tracking inventory, and streamlining your cross-campus delivery process.', icon: TrendingUp },
  { id: 4, title: 'Brand Loyalty', description: 'Learn the secrets of building a brand that students love, ensuring repeat customers and massive word-of-mouth growth.', icon: Users },
]
</script>

<style scoped>
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in-up {
  animation: fade-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-fade-in {
  animation: fade-in 1.5s ease-out forwards;
  animation-delay: 0.3s;
  opacity: 0;
}
</style>
