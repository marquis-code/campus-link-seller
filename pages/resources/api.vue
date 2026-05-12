<template>
  <div class="min-h-screen bg-dark-900 text-white">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full z-50 bg-dark-900/70 backdrop-blur-xl border-b border-white/10">
      <div class="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6">
            <Store class="text-white w-6 h-6" />
          </div>
          <div class="flex flex-col">
            <span class="text-xl font-bold tracking-tight leading-none text-white">CampusLink</span>
            <span class="text-[10px] font-bold text-indigo-400 tracking-[0.2em] mt-1 uppercase">Developers</span>
          </div>
        </NuxtLink>
        <div class="flex items-center gap-4">
          <NuxtLink to="/login" class="font-bold text-dark-300 hover:text-white transition-colors text-sm">Dashboard</NuxtLink>
          <button class="px-6 py-2.5 bg-white text-dark-900 rounded-2xl font-bold text-sm hover:bg-indigo-50 transition-all">Generate Keys</button>
        </div>
      </div>
    </nav>

    <div class="pt-40 pb-32 px-6">
      <div class="max-w-5xl mx-auto">
        <div class="mb-20 animate-fade-in-up">
          <div class="inline-flex items-center gap-3 px-4 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20 mb-8">
            <span class="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
            <span class="text-indigo-400 font-bold text-[10px] tracking-[0.2em] uppercase">v2.0 Beta Available</span>
          </div>
          <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-6">Build the future of <br /><span class="text-indigo-400">campus commerce.</span></h1>
          <p class="text-xl text-dark-400 font-medium max-w-2xl leading-relaxed mb-10">
            Integrate CampusLink's powerful backend infrastructure into your custom apps. Manage products, process orders, and handle payouts programmatically.
          </p>
          <div class="flex items-center gap-4">
            <button class="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 transition-colors flex items-center gap-3">
              Read Documentation <Terminal class="w-5 h-5" />
            </button>
          </div>
        </div>

        <div class="bg-[#0D1117] rounded-[32px] border border-white/10 overflow-hidden shadow-2xl animate-fade-in">
          <div class="flex items-center px-6 py-4 border-b border-white/10 bg-[#161B22]">
            <div class="flex gap-2 mr-6">
              <div class="w-3 h-3 rounded-full bg-red-500"></div>
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div class="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span class="text-xs font-mono text-dark-400">fetch-products.js</span>
          </div>
          <div class="p-8 overflow-x-auto text-sm font-mono leading-relaxed text-emerald-400">
<pre><code>import { CampusLink } from '@campuslink/node';

const client = new CampusLink('sk_live_...');

async function getProducts() {
  try {
    const products = await client.products.list({
      campus: 'UNILAG',
      limit: 10,
      active: true
    });
    
    console.log(`Found ${products.total} active products.`);
    return products.data;
  } catch (error) {
    console.error('API Error:', error.message);
  }
}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Store, Terminal } from 'lucide-vue-next'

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
