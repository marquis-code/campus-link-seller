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
            <span class="text-[10px] font-bold text-indigo-600 tracking-[0.2em] mt-1 uppercase">Help Center</span>
          </div>
        </NuxtLink>
        <div class="flex items-center gap-4">
          <NuxtLink to="/login" class="font-bold text-dark-900 hover:text-indigo-600 transition-colors text-sm">Sign in</NuxtLink>
          <NuxtLink to="/signup" class="px-6 py-2.5 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all">Get started</NuxtLink>
        </div>
      </div>
    </nav>

    <div class="pt-40 pb-32 px-6">
      <div class="max-w-4xl mx-auto">
        <div class="mb-20 text-center animate-fade-in-up">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 rounded-3xl text-indigo-600 mb-8">
            <LifeBuoy class="w-10 h-10" />
          </div>
          <h1 class="text-5xl md:text-7xl font-bold text-dark-900 tracking-tight mb-6">How can we help?</h1>
          <p class="text-xl text-dark-500 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            Search our knowledge base or browse categories below to find answers to your questions.
          </p>
          
          <div class="relative max-w-2xl mx-auto">
            <div class="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search class="w-6 h-6 text-dark-300" />
            </div>
            <input 
              type="text" 
              placeholder="Search for articles, guides, or FAQs..." 
              class="w-full pl-16 pr-6 py-5 bg-dark-50 border-transparent rounded-[24px] text-lg font-medium text-dark-900 placeholder-dark-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
            />
          </div>
        </div>

        <div class="space-y-16 animate-fade-in">
          <section>
            <h2 class="text-2xl font-bold text-dark-900 mb-8 flex items-center gap-3">
              <MessageCircleQuestion class="w-6 h-6 text-indigo-600" /> Frequently Asked Questions
            </h2>
            <div class="space-y-4">
              <div v-for="(faq, i) in faqs" :key="i" class="p-6 border border-dark-100 rounded-[24px] bg-white hover:border-indigo-200 transition-colors cursor-pointer group">
                <h3 class="text-lg font-bold text-dark-900 group-hover:text-indigo-600 transition-colors">{{ faq.q }}</h3>
                <p class="mt-2 text-dark-500 font-medium leading-relaxed">{{ faq.a }}</p>
              </div>
            </div>
          </section>

          <section class="bg-indigo-600 rounded-[40px] p-12 text-center text-white">
            <h2 class="text-3xl font-bold mb-4">Still need help?</h2>
            <p class="text-indigo-100 text-lg mb-8 max-w-lg mx-auto">Our support team is available 24/7 to help you resolve any issues with your store or orders.</p>
            <button class="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl">
              Contact Support
            </button>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Store, Search, LifeBuoy, MessageCircleQuestion } from 'lucide-vue-next'

definePageMeta({ layout: false })

const faqs = [
  { q: "How long does payout take?", a: "Payouts are processed automatically every Friday. Funds will reflect in your registered bank account within 24 hours of processing." },
  { q: "What is the platform fee?", a: "CampusLink charges a flat 5% fee on all successful sales. There are no monthly subscription or hidden charges." },
  { q: "How do I verify a student promoter?", a: "Promoters are automatically verified through our platform using their student ID and school email address. You can view their trust score before accepting them." },
  { q: "Can I sell on multiple campuses?", a: "Yes! By default, your products are visible on your primary campus. You can expand your reach to other campuses by enabling the 'Cross-Campus' shipping option in your product settings." }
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
