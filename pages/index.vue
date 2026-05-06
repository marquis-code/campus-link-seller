<template>
  <div class="min-h-screen bg-white font-['Onest',sans-serif] selection:bg-indigo-100 overflow-x-hidden">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-dark-100/50">
      <div class="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6">
            <Icon name="ph:storefront-fill" class="text-white text-2xl" />
          </div>
          <div class="flex flex-col">
            <span class="text-xl font-bold tracking-tight text-dark-900 leading-none">CampusLink</span>
            <span class="text-[10px] font-bold text-indigo-600 tracking-[0.2em] mt-1">Seller Hub</span>
          </div>
        </NuxtLink>
        
        <div class="hidden lg:flex items-center gap-10 font-bold text-dark-500 text-sm tracking-wide">
          <a href="#solutions" class="hover:text-indigo-600 transition-all hover:-translate-y-0.5">Solutions</a>
          <a href="#how-it-works" class="hover:text-indigo-600 transition-all hover:-translate-y-0.5">Workflow</a>
          <a href="#pricing" class="hover:text-indigo-600 transition-all hover:-translate-y-0.5">Pricing</a>
        </div>

        <div class="flex items-center gap-6">
          <NuxtLink to="/login" class="hidden sm:block font-bold text-dark-900 hover:text-indigo-600 transition-colors text-sm">Sign in</NuxtLink>
          <NuxtLink to="/signup" class="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-2">
            Get started
            <Icon name="ph:caret-right-bold" />
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-48 pb-32 px-6">
      <div class="max-w-screen-xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div class="space-y-10 animate-fade-in-up">
          <div class="inline-flex items-center gap-3 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100/50">
            <span class="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span class="text-indigo-700 font-bold text-[10px] tracking-[0.2em]">Verified seller network</span>
          </div>
          
          <h1 class="text-6xl md:text-8xl font-bold text-dark-900 leading-[0.95] tracking-tight">
            Scale your <br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">campus brand.</span>
          </h1>
          
          <p class="max-w-xl text-xl text-dark-400 font-medium leading-relaxed">
            Connect with thousands of student promoters. Sell products effortlessly across campuses without spending a kobo on ads.
          </p>

          <div class="flex flex-col sm:flex-row items-center gap-5">
            <NuxtLink to="/signup" class="w-full sm:w-auto px-12 py-5 bg-indigo-600 text-white rounded-[24px] font-bold text-lg hover:bg-indigo-700 transition-all hover:scale-105 flex items-center justify-center gap-3 group">
              Start free today
              <Icon name="ph:arrow-right-bold" class="transition-transform group-hover:translate-x-1" />
            </NuxtLink>
            <div class="flex items-center gap-3 text-dark-400 font-bold">
              <div class="flex -space-x-3">
                <img v-for="i in 3" :key="i" src="https://api.dicebear.com/7.x/avataaars/svg?seed=seller" class="w-9 h-9 rounded-full border-2 border-white bg-dark-50" />
              </div>
              <span class="text-sm tracking-tight">+500 verified sellers</span>
            </div>
          </div>
        </div>

        <div class="relative animate-fade-in">
          <div class="absolute -inset-10 bg-indigo-600/5 blur-3xl rounded-full"></div>
          <img 
            src="/Users/mac/.gemini/antigravity/brain/de342158-c60a-41fb-83a9-7c5ba47b3334/seller_hero_african_entrepreneur_1778002932973.png" 
            class="relative w-full rounded-[48px] border-2 border-indigo-50/50 hover:scale-[1.02] transition-transform duration-700" 
            alt="Seller Hero"
          />
        </div>
      </div>
    </section>

    <!-- Partners / Logos -->
    <section class="py-20 border-y border-dark-50">
      <div class="max-w-screen-xl mx-auto px-6">
        <p class="text-center text-[10px] font-bold text-dark-300 tracking-[0.4em] mb-12">Trusted on top Nigerian campuses</p>
        <div class="flex flex-wrap justify-center items-center gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
           <span class="text-2xl font-bold tracking-tighter">Unilag</span>
           <span class="text-2xl font-bold tracking-tighter">Ui</span>
           <span class="text-2xl font-bold tracking-tighter">Oau</span>
           <span class="text-2xl font-bold tracking-tighter">Uniben</span>
           <span class="text-2xl font-bold tracking-tighter">Futa</span>
        </div>
      </div>
    </section>

    <!-- Features Grid -->
    <section id="solutions" class="py-32 px-6 bg-dark-50/30">
      <div class="max-w-screen-xl mx-auto">
        <div class="max-w-2xl mb-20 space-y-4">
          <h2 class="text-4xl md:text-5xl font-bold text-dark-900 tracking-tight">Your entire campus operation, <span class="text-indigo-600">automated.</span></h2>
          <p class="text-dark-500 text-lg font-medium">Everything you need to run a professional business within the campus ecosystem.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-10">
          <div v-for="feat in features" :key="feat.title" class="p-10 bg-white border border-dark-100 rounded-[40px] transition-all group">
            <div class="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-3xl mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Icon :name="feat.icon" />
            </div>
            <h3 class="text-2xl font-bold text-dark-900 mb-4">{{ feat.title }}</h3>
            <p class="text-dark-400 font-medium leading-relaxed">{{ feat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-32 px-6">
      <div class="max-w-screen-xl mx-auto">
        <div class="bg-dark-900 rounded-[60px] p-16 md:p-24 text-center space-y-10 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h2 class="text-5xl md:text-7xl font-bold text-white tracking-tighter">Ready to own <br />your campus market?</h2>
          <p class="text-dark-400 text-xl font-medium max-w-xl mx-auto leading-relaxed">
            Join the fastest growing network of student-led businesses in Nigeria. Setup in 2 minutes.
          </p>
          <div class="pt-6">
            <NuxtLink to="/signup" class="inline-flex px-12 py-5 bg-white text-dark-900 rounded-3xl font-bold text-xl hover:bg-indigo-50 transition-all hover:scale-105">
              Open my store
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-white pt-32 pb-12 border-t border-dark-50">
      <div class="max-w-screen-xl mx-auto px-6">
        <div class="grid lg:grid-cols-5 gap-16 pb-24">
          <div class="lg:col-span-2 space-y-8">
             <NuxtLink to="/" class="flex items-center gap-3">
              <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Icon name="ph:storefront-fill" class="text-white text-xl" />
              </div>
              <span class="text-xl font-bold tracking-tight text-dark-900">CampusLink</span>
            </NuxtLink>
            <p class="max-w-xs text-dark-500 font-medium leading-relaxed">
              Empowering student entrepreneurs across Nigeria with tools to scale and manage campus commerce efficiently.
            </p>
            <div class="flex gap-6">
              <a href="#" class="text-dark-300 hover:text-indigo-600 transition-colors text-2xl"><Icon name="ph:instagram-logo-fill" /></a>
              <a href="#" class="text-dark-300 hover:text-indigo-600 transition-colors text-2xl"><Icon name="ph:twitter-logo-fill" /></a>
              <a href="#" class="text-dark-300 hover:text-indigo-600 transition-colors text-2xl"><Icon name="ph:linkedin-logo-fill" /></a>
            </div>
          </div>

          <div>
            <h4 class="text-[10px] font-bold text-dark-300 tracking-[0.4em] mb-8">Business</h4>
            <ul class="space-y-4 text-dark-600 font-bold text-sm">
              <li><NuxtLink to="/dashboard/products" class="hover:text-indigo-600 transition-colors">Manage products</NuxtLink></li>
              <li><NuxtLink to="/dashboard/orders" class="hover:text-indigo-600 transition-colors">Order tracking</NuxtLink></li>
              <li><NuxtLink to="/dashboard/analytics" class="hover:text-indigo-600 transition-colors">Sales analytics</NuxtLink></li>
              <li><NuxtLink to="/dashboard/payouts" class="hover:text-indigo-600 transition-colors">Bank payouts</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h4 class="text-[10px] font-bold text-dark-300 tracking-[0.4em] mb-8">Resources</h4>
            <ul class="space-y-4 text-dark-600 font-bold text-sm">
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Seller academy</a></li>
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Help center</a></li>
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Campus ambassadors</a></li>
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Api docs</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-[10px] font-bold text-dark-300 tracking-[0.4em] mb-8">Company</h4>
            <ul class="space-y-4 text-dark-600 font-bold text-sm">
              <li><NuxtLink to="/legal/seller-policy" class="hover:text-indigo-600 transition-colors">Seller policy</NuxtLink></li>
              <li><NuxtLink to="/legal/privacy" class="hover:text-indigo-600 transition-colors">Privacy shield</NuxtLink></li>
              <li><NuxtLink to="/legal/terms" class="hover:text-indigo-600 transition-colors">Terms of use</NuxtLink></li>
            </ul>
          </div>
        </div>
        
        <div class="pt-12 border-t border-dark-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p class="text-dark-300 font-bold text-xs tracking-widest">© {{ new Date().getFullYear() }} CampusLink Business. All rights reserved.</p>
          <div class="flex items-center gap-2">
             <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
             <span class="text-[10px] font-bold text-dark-400 tracking-widest">System Status: Optimal</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
definePageMeta({
  layout: false
})

const features = [
  { 
    icon: 'ph:users-three-duotone', 
    title: 'Instant promotion', 
    desc: 'List your product and it instantly appears in the feeds of thousands of student promoters on your campus.' 
  },
  { 
    icon: 'ph:wallet-duotone', 
    title: 'Secure payments', 
    desc: 'Industry-standard escrow system. Your money is secured and released immediately after delivery confirmation.' 
  },
  { 
    icon: 'ph:chart-bar-duotone', 
    title: 'Rich insights', 
    desc: 'Deep analytics into your best-selling items, most effective promoters, and campus-wide trends.' 
  },
]
</script>

<style>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
}

html {
  scroll-behavior: smooth;
}
</style>
