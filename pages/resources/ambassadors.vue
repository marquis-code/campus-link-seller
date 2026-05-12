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
            <span class="text-[10px] font-bold text-indigo-600 tracking-[0.2em] mt-1 uppercase">Ambassadors</span>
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
            <Megaphone class="w-10 h-10" />
          </div>
          <h1 class="text-5xl md:text-7xl font-bold text-dark-900 tracking-tight mb-6">Become a Campus Voice.</h1>
          <p class="text-xl text-dark-500 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            Join the CampusLink Ambassador Program. Represent the fastest-growing student commerce platform on your campus, earn exclusive perks, and build your resume.
          </p>
          <button class="px-10 py-4 bg-dark-900 text-white rounded-full font-bold text-lg hover:bg-indigo-600 transition-colors shadow-xl">
            Apply Now
          </button>
        </div>

        <div class="grid md:grid-cols-3 gap-8 animate-fade-in">
          <div class="p-10 border border-dark-100 rounded-[40px] text-center hover:border-indigo-200 transition-colors bg-white">
            <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-6">
              <Banknote class="w-8 h-8" />
            </div>
            <h3 class="text-xl font-bold text-dark-900 mb-3">Earn Money</h3>
            <p class="text-dark-500 font-medium leading-relaxed">Get paid for every verified seller you onboard and earn a percentage of their first month's sales.</p>
          </div>
          <div class="p-10 border border-dark-100 rounded-[40px] text-center hover:border-indigo-200 transition-colors bg-white">
            <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-6">
              <Gift class="w-8 h-8" />
            </div>
            <h3 class="text-xl font-bold text-dark-900 mb-3">Exclusive Perks</h3>
            <p class="text-dark-500 font-medium leading-relaxed">Receive free CampusLink merch, priority support, and early access to new platform features.</p>
          </div>
          <div class="p-10 border border-dark-100 rounded-[40px] text-center hover:border-indigo-200 transition-colors bg-white">
            <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-6">
              <Briefcase class="w-8 h-8" />
            </div>
            <h3 class="text-xl font-bold text-dark-900 mb-3">Career Growth</h3>
            <p class="text-dark-500 font-medium leading-relaxed">Build your professional network and get an official recommendation letter from our executive team.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Store, Megaphone, Banknote, Gift, Briefcase } from 'lucide-vue-next'

definePageMeta({ layout: false })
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
