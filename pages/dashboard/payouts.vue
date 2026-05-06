<template>
  <div class="space-y-10">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-black text-dark-900 tracking-tight">Payouts & Wallet</h1>
        <p class="text-dark-400 font-medium">Manage your earnings and bank transfers.</p>
      </div>
      <button class="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">Withdraw Funds</button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Wallet Card -->
      <div class="lg:col-span-1 bg-dark-900 rounded-[40px] p-10 text-white space-y-8 relative overflow-hidden shadow-2xl">
        <div class="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div class="space-y-1">
          <p class="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Available Balance</p>
          <h2 class="text-5xl font-black tracking-tighter">₦142,500.00</h2>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="p-4 bg-white/5 rounded-2xl border border-white/10">
            <p class="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1 text-emerald-400">Total Paid</p>
            <p class="font-bold">₦4.2M</p>
          </div>
          <div class="p-4 bg-white/5 rounded-2xl border border-white/10">
            <p class="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1 text-indigo-400">Pending</p>
            <p class="font-bold">₦12,000</p>
          </div>
        </div>
      </div>

      <!-- Bank Details -->
      <div class="lg:col-span-2 glass-card p-10 bg-white border-dark-100/50 flex flex-col justify-between">
        <div class="flex items-center justify-between">
           <h3 class="text-lg font-black text-dark-900">Settlement Account</h3>
           <button class="text-indigo-600 font-black text-xs uppercase tracking-widest hover:underline">Edit Details</button>
        </div>
        <div class="flex items-center gap-6 mt-8">
          <div class="w-16 h-16 bg-dark-50 rounded-2xl flex items-center justify-center">
            <Icon name="ph:bank-duotone" class="text-3xl text-dark-400" />
          </div>
          <div>
            <p class="text-xl font-black text-dark-900">Access Bank PLC</p>
            <p class="text-dark-400 font-bold uppercase tracking-[0.1em] text-xs">0123456789 • DOBI CAKES & CONFECTIONERY</p>
          </div>
        </div>
        <div class="mt-8 p-4 bg-indigo-50 rounded-2xl flex items-center gap-4 border border-indigo-100/50">
          <Icon name="ph:info-duotone" class="text-2xl text-indigo-600" />
          <p class="text-xs font-bold text-indigo-900">Next automatic settlement scheduled for Friday, 12th May.</p>
        </div>
      </div>
    </div>

    <!-- Transaction History -->
    <div class="glass-card bg-white border-dark-100/50 overflow-hidden">
      <div class="p-8 border-b border-dark-100/50 flex items-center justify-between">
        <h3 class="font-black text-dark-900 uppercase tracking-widest text-sm">Payout History</h3>
        <button class="text-dark-400 hover:text-dark-900 transition-colors"><Icon name="ph:funnel-bold" class="text-xl" /></button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-dark-50/50 text-[10px] font-black text-dark-400 uppercase tracking-[0.2em]">
              <th class="px-8 py-4">Transaction ID</th>
              <th class="px-8 py-4">Date</th>
              <th class="px-8 py-4">Status</th>
              <th class="px-8 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-dark-50">
            <tr v-for="i in 5" :key="i" class="hover:bg-dark-50/30 transition-colors">
              <td class="px-8 py-5 font-bold text-dark-900 text-sm">#PW-{{1000 + i}}</td>
              <td class="px-8 py-5 text-dark-400 font-medium text-sm">May {{10 - i}}, 2023</td>
              <td class="px-8 py-5">
                <span class="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest border border-emerald-100">Success</span>
              </td>
              <td class="px-8 py-5 text-right font-black text-dark-900 text-sm">₦{{(25000 + (i*1000)).toLocaleString()}}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})
</script>
