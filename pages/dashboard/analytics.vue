<template>
  <div class="space-y-10">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 class="text-3xl font-bold text-dark-900 tracking-tight">Sales analytics</h1>
        <p class="text-dark-400 font-medium">Deep dive into your campus business performance.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="px-6 py-3 bg-white border border-dark-100 rounded-2xl font-bold text-sm hover:bg-dark-50 transition-all">Download report</button>
        <div class="w-48">
          <SelectInput 
            v-model="timeRange"
            :options="[
              { label: 'Last 30 days', value: '30' },
              { label: 'Last 90 days', value: '90' },
              { label: 'Year to date', value: 'ytd' }
            ]"
            placeholder="Time range"
          />
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="glass-card p-8 space-y-2 border-dark-100/50 bg-white">
        <div class="flex items-center justify-between">
          <Icon :name="stat.icon" class="text-3xl text-indigo-600" />
          <span :class="['text-[10px] font-bold px-2 py-0.5 rounded-full', stat.trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600']">
            {{ stat.trend }}
          </span>
        </div>
        <h3 class="text-3xl font-bold text-dark-900">{{ stat.value }}</h3>
        <p class="text-[10px] font-bold text-dark-400 tracking-widest">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Charts Placeholder -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="glass-card p-8 bg-white border-dark-100/50 min-h-[400px] flex flex-col">
        <h3 class="text-lg font-bold text-dark-900 mb-8">Revenue growth</h3>
        <div class="flex-1 flex items-center justify-center border-2 border-dashed border-dark-100 rounded-3xl">
           <div class="text-center space-y-2">
             <Icon name="ph:chart-line-up-duotone" class="text-5xl text-dark-200" />
             <p class="text-xs font-bold text-dark-300">Live chart rendering...</p>
           </div>
        </div>
      </div>
      <div class="glass-card p-8 bg-white border-dark-100/50 min-h-[400px] flex flex-col">
        <h3 class="text-lg font-bold text-dark-900 mb-8">Top promoters</h3>
        <div class="space-y-6">
          <div v-for="i in 5" :key="i" class="flex items-center gap-4">
            <div class="w-12 h-12 bg-dark-50 rounded-2xl flex-shrink-0"></div>
            <div class="flex-1">
              <div class="flex justify-between items-center">
                <span class="font-bold text-dark-900 text-sm">Student promoter #{{i}}</span>
                <span class="font-bold text-indigo-600 text-sm">₦{{(12000 - (i*1000)).toLocaleString()}}</span>
              </div>
              <div class="w-full h-1.5 bg-dark-50 rounded-full mt-2">
                <div class="h-full bg-indigo-500 rounded-full" :style="{ width: (90 - (i*15)) + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SelectInput from '@/components/ui/SelectInput.vue'

definePageMeta({
  layout: 'default'
})

const timeRange = ref('30')

const stats = [
  { label: 'TOTAL REVENUE', value: '₦1.2M', icon: 'ph:money-duotone', trend: '+12.5%', trendUp: true },
  { label: 'ORDERS FULFILLED', value: '156', icon: 'ph:shopping-bag-duotone', trend: '+8.2%', trendUp: true },
  { label: 'STORE VISITS', value: '4.2k', icon: 'ph:eye-duotone', trend: '-2.1%', trendUp: false },
  { label: 'ACTIVE PROMOTERS', value: '24', icon: 'ph:users-duotone', trend: '+4 new', trendUp: true },
]
</script>
