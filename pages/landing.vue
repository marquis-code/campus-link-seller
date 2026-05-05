<template>
  <div class="min-h-screen bg-white font-['Inter'] selection:bg-indigo-100">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-dark-100">
      <div class="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Icon name="ph:storefront-fill" class="text-white text-2xl" />
          </div>
          <span class="text-2xl font-black tracking-tighter text-dark-900">CAMPUSLINK <span class="text-indigo-600">SELLER</span></span>
        </div>
        
        <div class="hidden md:flex items-center gap-8 font-bold text-dark-600">
          <a href="#features" class="hover:text-indigo-600 transition-colors">Features</a>
          <a href="#pricing" class="hover:text-indigo-600 transition-colors">Pricing</a>
          <a href="#testimony" class="hover:text-indigo-600 transition-colors">Sellers</a>
        </div>

        <div class="flex items-center gap-4">
          <NuxtLink to="/login" class="px-6 py-2.5 font-bold text-dark-700 hover:text-indigo-600 transition-colors">Login</NuxtLink>
          <NuxtLink to="/signup" class="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all active:scale-95 border-b-4 border-indigo-900">Start Selling</NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="pt-40 pb-24 px-6 relative overflow-hidden">
      <!-- Background elements -->
      <div class="absolute top-20 right-0 w-96 h-96 bg-indigo-50 rounded-full -z-10 translate-x-1/2 blur-3xl"></div>
      
      <div class="max-w-screen-xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div class="space-y-8 text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100">
            <Icon name="ph:crown-duotone" class="text-indigo-600" />
            <span class="text-indigo-700 font-bold text-sm uppercase tracking-widest">Growth Engine for Campus Brands</span>
          </div>
          
          <h1 class="text-5xl md:text-7xl font-black text-dark-900 leading-[1.1] tracking-tight">
            Scale your <br /><span class="text-indigo-600 italic">Campus Business</span> <br />with 1000+ Promoters.
          </h1>
          
          <p class="max-w-xl mx-auto lg:mx-0 text-xl text-dark-500 font-medium leading-relaxed">
            Stop struggling with sales. List your products and let an army of student promoters handle the marketing for you.
          </p>

          <div class="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <NuxtLink to="/signup" class="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2 border-b-4 border-indigo-900">
              Create Seller Account
              <Icon name="ph:arrow-right-bold" />
            </NuxtLink>
            <a href="#features" class="w-full sm:w-auto px-10 py-5 border-2 border-dark-100 rounded-2xl font-black text-lg text-dark-700 hover:bg-dark-50 transition-all flex items-center justify-center gap-2">
              Learn More
            </a>
          </div>

          <div class="flex items-center justify-center lg:justify-start gap-4 pt-8">
            <div class="flex -space-x-3">
              <div v-for="i in 4" :key="i" class="w-10 h-10 rounded-full border-4 border-white bg-dark-100"></div>
            </div>
            <p class="text-dark-500 font-bold text-sm">Join 200+ Campus Business Owners</p>
          </div>
        </div>

        <div class="relative">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-4">
              <div class="h-64 bg-indigo-600 rounded-[40px] p-8 text-white space-y-4 relative overflow-hidden group">
                <Icon name="ph:chart-pie-slice-duotone" class="text-6xl opacity-20 absolute -right-4 -bottom-4 rotate-12 group-hover:scale-125 transition-transform" />
                <h4 class="text-xl font-black">Track Sales</h4>
                <p class="text-sm font-medium opacity-80">Real-time analytics for all your products across multiple campuses.</p>
              </div>
              <div class="h-80 bg-emerald-500 rounded-[40px] p-8 text-white space-y-4 relative overflow-hidden group">
                <Icon name="ph:users-four-duotone" class="text-6xl opacity-20 absolute -right-4 -bottom-4 rotate-12 group-hover:scale-125 transition-transform" />
                <h4 class="text-xl font-black">Promoter Network</h4>
                <p class="text-sm font-medium opacity-80">Students share your products on their statuses. You only pay when you sell.</p>
              </div>
            </div>
            <div class="space-y-4 pt-12">
              <div class="h-80 bg-dark-900 rounded-[40px] p-8 text-white space-y-4 relative overflow-hidden group">
                <Icon name="ph:lightning-duotone" class="text-6xl opacity-20 absolute -right-4 -bottom-4 rotate-12 group-hover:scale-125 transition-transform" />
                <h4 class="text-xl font-black">Instant Listing</h4>
                <p class="text-sm font-medium opacity-80">Upload once, sell everywhere. No technical skills required.</p>
              </div>
              <div class="h-64 bg-indigo-100 rounded-[40px] p-8 text-indigo-900 space-y-4 relative overflow-hidden group border border-indigo-200">
                <Icon name="ph:shield-star-duotone" class="text-6xl opacity-20 absolute -right-4 -bottom-4 rotate-12 group-hover:scale-125 transition-transform" />
                <h4 class="text-xl font-black">Secure Escrow</h4>
                <p class="text-sm font-medium opacity-80">Payments are secured until delivery is confirmed. Trust built-in.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Value Prop -->
    <section id="features" class="py-24 bg-dark-50">
      <div class="max-w-screen-xl mx-auto px-6">
        <div class="grid md:grid-cols-3 gap-12 text-center">
          <div v-for="prop in props" :key="prop.title" class="space-y-6">
            <div class="w-20 h-20 bg-white border border-dark-100 rounded-3xl flex items-center justify-center mx-auto text-4xl text-indigo-600">
              <Icon :name="prop.icon" />
            </div>
            <h3 class="text-2xl font-black text-dark-900">{{ prop.title }}</h3>
            <p class="text-dark-500 font-medium leading-relaxed">{{ prop.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-white border-t border-dark-100 pt-24 pb-12 font-['Inter']">
      <div class="max-w-screen-xl mx-auto px-6">
        <div class="grid md:grid-cols-4 gap-12 pb-20">
          <div class="space-y-6">
            <div class="flex items-center gap-2">
              <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Icon name="ph:storefront-fill" class="text-white text-2xl" />
              </div>
              <span class="text-2xl font-black tracking-tighter text-dark-900">CAMPUSLINK</span>
            </div>
            <p class="text-dark-500 font-medium leading-relaxed">
              The premier marketplace for student-led businesses and campus commerce.
            </p>
            <div class="flex gap-4">
              <a href="#" class="text-dark-400 hover:text-indigo-600 transition-colors text-2xl"><Icon name="ph:instagram-logo-duotone" /></a>
              <a href="#" class="text-dark-400 hover:text-indigo-600 transition-colors text-2xl"><Icon name="ph:twitter-logo-duotone" /></a>
              <a href="#" class="text-dark-400 hover:text-indigo-600 transition-colors text-2xl"><Icon name="ph:linkedin-logo-duotone" /></a>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-black text-dark-900 uppercase tracking-widest mb-6">Business</h4>
            <ul class="space-y-4 text-dark-500 font-medium">
              <li><NuxtLink to="/products" class="hover:text-indigo-600 transition-colors">Listings</NuxtLink></li>
              <li><NuxtLink to="/orders" class="hover:text-indigo-600 transition-colors">Orders</NuxtLink></li>
              <li><NuxtLink to="/analytics" class="hover:text-indigo-600 transition-colors">Analytics</NuxtLink></li>
              <li><NuxtLink to="/payouts" class="hover:text-indigo-600 transition-colors">Payouts</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h4 class="text-sm font-black text-dark-900 uppercase tracking-widest mb-6">Legal</h4>
            <ul class="space-y-4 text-dark-500 font-medium">
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Seller Policy</a></li>
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Privacy</a></li>
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Refunds</a></li>
              <li><a href="#" class="hover:text-indigo-600 transition-colors">Terms</a></li>
            </ul>
          </div>

          <div class="p-8 bg-indigo-50 rounded-3xl border border-indigo-100 space-y-6">
            <h4 class="text-xl font-black text-indigo-900">Scale faster today.</h4>
            <NuxtLink to="/signup" class="block w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-center hover:bg-indigo-700 transition-all border-b-4 border-indigo-900">
              Start Selling
            </NuxtLink>
            <p class="text-xs text-center text-indigo-600 font-bold uppercase tracking-widest">Join verified campus sellers</p>
          </div>
        </div>
        
        <div class="pt-12 text-center text-dark-400 font-bold text-sm">
          <p>© {{ new Date().getFullYear() }} CampusLink Business. Empowering Local Commerce.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
const props = [
  { icon: 'ph:users-three-duotone', title: 'Zero Marketing Effort', desc: 'Our promoters handle the ads, the shares, and the noise. You just fulfill the orders.' },
  { icon: 'ph:coins-duotone', title: 'Pay for Performance', desc: "No listing fees. You only pay a small commission to the promoter when a sale is completed." },
  { icon: 'ph:globe-stand-duotone', title: 'Campus Expansion', desc: "Easily test your products on new campuses without physical presence. Expand digitally." },
]
</script>
