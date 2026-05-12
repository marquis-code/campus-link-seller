<template>
  <div class="max-w-6xl mx-auto space-y-6 pt-4 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <TrendingUp class="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 class="text-lg font-black text-gray-900 tracking-tight leading-none">Business Intelligence</h1>
          <p class="text-[9px] text-gray-500 mt-1.5 font-bold uppercase tracking-wide opacity-50">Store Performance Metrics</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button @click="downloadReport" :disabled="reportLoading" class="px-4 py-2 rounded-xl border border-gray-100 bg-white text-[9px] font-black text-gray-400 hover:text-black transition-all flex items-center gap-2 disabled:opacity-50 uppercase tracking-tighter">
          <Loader2 v-if="reportLoading" class="animate-spin w-3.5 h-3.5" />
          <FileDown v-else class="w-3.5 h-3.5" />
          Export Report
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div v-if="pageLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="i in 4" :key="i" class="bg-white rounded-[1.2rem] border border-gray-100 p-5 animate-pulse">
        <div class="w-10 h-10 bg-gray-50 rounded-xl mb-3"></div>
        <div class="h-2.5 bg-gray-50 rounded w-16 mb-2"></div>
        <div class="h-6 bg-gray-50 rounded w-24"></div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="stat in computedStats" :key="stat.label" class="bg-white rounded-[1rem] border border-gray-100 p-5 hover:bg-gray-50 transition-all group relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-20 h-20 bg-gray-50 rounded-full blur-2xl group-hover:bg-white transition-colors"></div>
        <div class="flex items-center justify-between mb-6 relative z-10">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm" :class="stat.bgColor">
            <component :is="stat.icon" class="w-4.5 h-4.5" :class="stat.iconColor" />
          </div>
        </div>
        <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1 relative z-10">{{ stat.label }}</p>
        <h3 class="text-xl font-black text-gray-900 relative z-10 tracking-tight">{{ stat.value }}</h3>
      </div>
    </div>

    <!-- Analytics Sections -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Revenue Breakdown -->
      <div class="lg:col-span-7 bg-white rounded-[1.2rem] border border-gray-100 p-6 shadow-sm shadow-gray-100/50">
        <div class="flex items-center gap-3 mb-8">
          <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
            <PieChart class="w-4 h-4 text-gray-400" />
          </div>
          <div>
            <h3 class="text-sm font-black text-gray-900 tracking-tight leading-none">Revenue Streams</h3>
            <p class="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider opacity-60">Status Distribution</p>
          </div>
        </div>

        <div v-if="pageLoading" class="space-y-6 animate-pulse">
          <div v-for="i in 4" :key="i" class="space-y-2">
            <div class="flex justify-between"><div class="h-3 bg-gray-50 rounded w-24"></div><div class="h-3 bg-gray-50 rounded w-16"></div></div>
            <div class="h-2 bg-gray-50 rounded-full w-full"></div>
          </div>
        </div>
        <div v-else class="space-y-6">
          <div v-for="item in revenueBreakdown" :key="item.label" class="space-y-3 group">
            <div class="flex justify-between items-end">
              <div>
                <span class="text-[9px] font-black text-gray-900 block mb-0.5 uppercase tracking-wide">{{ item.label }}</span>
                <span class="text-[10px] text-gray-400 font-medium">{{ item.percentage }}% of total</span>
              </div>
              <span class="text-base font-black text-gray-900 tracking-tight">₦{{ (item.amount || 0).toLocaleString() }}</span>
            </div>
            <div class="w-full h-3 bg-gray-50/50 rounded-full overflow-hidden p-0.5 border border-gray-100">
              <div class="h-full rounded-full transition-all duration-1000 ease-out" :class="item.barColor" :style="{ width: item.percentage + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Top Promoters -->
      <div class="lg:col-span-5 bg-white rounded-[1.2rem] border border-gray-100 p-6 shadow-sm shadow-gray-100/50 flex flex-col h-full">
        <div class="flex items-center gap-3 mb-8">
          <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
            <Users class="w-4 h-4 text-gray-400" />
          </div>
          <div>
            <h3 class="text-sm font-black text-gray-900 tracking-tight leading-none">Affiliate Impact</h3>
            <p class="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider opacity-60">Leading Promoters</p>
          </div>
        </div>

        <div v-if="pageLoading" class="space-y-6 animate-pulse flex-1">
          <div v-for="i in 5" :key="i" class="space-y-2">
            <div class="flex justify-between"><div class="h-3 bg-gray-50 rounded w-24"></div><div class="h-3 bg-gray-50 rounded w-12"></div></div>
            <div class="h-1.5 bg-gray-50 rounded-full w-full"></div>
          </div>
        </div>
        <div v-else-if="topPromoters.length === 0" class="flex-1 flex flex-col items-center justify-center py-6 opacity-50">
          <Users class="w-10 h-10 text-gray-200 mb-4" />
          <p class="text-[9px] font-bold text-gray-400 text-center uppercase tracking-widest leading-relaxed">No affiliate data found.<br>Incentivize promoters.</p>
        </div>
        <div v-else class="space-y-5 flex-1">
          <div v-for="promoter in topPromoters" :key="promoter.id" class="space-y-3 group">
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-lg bg-black flex items-center justify-center text-[10px] font-black text-white">
                  {{ promoter.name.charAt(0) }}
                </div>
                <span class="text-xs font-black text-gray-900 tracking-tight leading-none">{{ promoter.name }}</span>
              </div>
              <span class="text-xs font-black text-gray-900">₦{{ promoter.revenue.toLocaleString() }}</span>
            </div>
            <div class="w-full h-1 bg-gray-50 rounded-full overflow-hidden">
              <div class="h-full bg-black rounded-full transition-all duration-1000 ease-out" :style="{ width: promoter.percentage + '%' }"></div>
            </div>
            <div class="flex justify-between items-center pr-1">
              <span class="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">{{ promoter.orders }} Conversions</span>
              <span class="text-[8px] font-bold text-emerald-500 uppercase tracking-tighter">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Product Performance Section -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-12 bg-white rounded-[1.2rem] border border-gray-100 p-6 shadow-sm shadow-gray-100/50">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
              <Package class="w-4 h-4 text-gray-400" />
            </div>
            <div>
              <h3 class="text-sm font-black text-gray-900 tracking-tight leading-none">Catalog Performance</h3>
              <p class="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider opacity-60">Best Selling Listings</p>
            </div>
          </div>
          <NuxtLink to="/dashboard/products" class="text-[9px] font-black text-gray-400 hover:text-black transition-colors flex items-center gap-1.5 pr-2 uppercase tracking-tighter">
            View Inventory <ArrowRight class="w-3 h-3" />
          </NuxtLink>
        </div>

        <div v-if="pageLoading" class="space-y-4 animate-pulse">
          <div v-for="i in 5" :key="i" class="h-12 bg-gray-50 rounded-xl w-full"></div>
        </div>
        <div v-else-if="topProducts.length === 0" class="text-center py-12 bg-gray-50/50 rounded-[1.5rem] border-2 border-dashed border-gray-100">
          <Package class="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Zero sales logged</p>
        </div>
        <div v-else class="bg-white rounded-2xl border border-gray-50 overflow-hidden">
          <DataTable 
            :columns="performanceColumns" 
            :data="topProducts"
            compact
          >
            <template #product="{ item }">
              <div class="flex items-center gap-3 py-1">
                <div class="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                  <img v-if="item.images?.length" :src="item.images[0]" class="w-full h-full object-cover" />
                  <Package v-else class="w-full h-full p-2 text-gray-200" />
                </div>
                <div class="min-w-0">
                  <span class="text-xs font-black text-gray-900 block truncate tracking-tight">{{ item.name }}</span>
                  <span class="text-[9px] font-bold text-gray-400 uppercase tracking-tight">{{ item.category?.name || 'General' }}</span>
                </div>
              </div>
            </template>

            <template #revenue="{ item }">
              <span class="text-xs font-black text-gray-900 tracking-tight">₦{{ (item.price * (item.totalSales || 0)).toLocaleString() }}</span>
            </template>

            <template #units="{ item }">
              <span class="text-xs font-bold text-gray-400 tracking-tight">{{ item.totalSales || 0 }} Units</span>
            </template>

            <template #price="{ item }">
              <span class="text-[10px] text-gray-500 font-bold">₦{{ (item.price || 0).toLocaleString() }}</span>
            </template>
          </DataTable>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { DollarSign, Package, Users, FileDown, Loader2, Wallet, PieChart, TrendingUp, ArrowRight } from 'lucide-vue-next'
import DataTable from '@/components/ui/DataTable.vue'
import { useFetchEarningsSummary } from '@/composables/modules/withdrawals/useFetchEarningsSummary'
import { useFetchMyProducts } from '@/composables/modules/products/useFetchMyProducts'
import { useFetchOrders } from '@/composables/modules/orders/useFetchOrders'

const { products, loading: productsLoading, fetchMyProducts } = useFetchMyProducts()
const { orders: allOrders, loading: ordersLoading, fetchOrders } = useFetchOrders()
const { summary, loading: summaryLoading, fetchSummary } = useFetchEarningsSummary()

const pageLoading = computed(() => productsLoading.value || ordersLoading.value || summaryLoading.value)
const reportLoading = ref(false)

const performanceColumns = [
  { key: 'product', label: 'Listing' },
  { key: 'price', label: 'Unit Price' },
  { key: 'units', label: 'Volume Sold' },
  { key: 'revenue', label: 'Gross Revenue' },
]

const topProducts = computed(() =>
  [...products.value]
    .sort((a: any, b: any) => (b.totalSales || 0) - (a.totalSales || 0))
    .slice(0, 10)
)

const topPromoters = computed(() => {
  const promoterMap = new Map()
  
  allOrders.value.forEach((o: any) => {
    if (o.promoter && o.status === 'confirmed') {
      const pId = o.promoter._id || o.promoter
      const pName = o.promoter.name || 'Anonymous Affiliate'
      const current = promoterMap.get(pId) || { id: pId, name: pName, revenue: 0, orders: 0 }
      current.revenue += o.totalAmount || 0
      current.orders += 1
      promoterMap.set(pId, current)
    }
  })

  const sorted = Array.from(promoterMap.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  const maxRevenue = sorted[0]?.revenue || 1
  return sorted.map(p => ({
    ...p,
    percentage: Math.round((p.revenue / maxRevenue) * 100)
  }))
})

const computedStats = computed(() => {
  const confirmedOrders = allOrders.value.filter((o: any) => o.status === 'confirmed')
  const totalRevenue = confirmedOrders.reduce((acc: number, o: any) => acc + (o.totalAmount || 0), 0)
  
  return [
    {
      label: 'Gross Settlement',
      value: `₦${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      bgColor: 'bg-green-50/50',
      iconColor: 'text-green-600',
    },
    {
      label: 'Conversion Success',
      value: allOrders.value.length > 0 
        ? `${Math.round((confirmedOrders.length / allOrders.value.length) * 100)}%`
        : '0%',
      icon: TrendingUp,
      bgColor: 'bg-blue-50/50',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Inventory Count',
      value: products.value.length.toString(),
      icon: Package,
      bgColor: 'bg-purple-50/50',
      iconColor: 'text-purple-600',
    },
    {
      label: 'Liquid Balance',
      value: `₦${(summary.value.availableEarnings || 0).toLocaleString()}`,
      icon: Wallet,
      bgColor: 'bg-amber-50/50',
      iconColor: 'text-amber-600',
    },
  ]
})

const revenueBreakdown = computed(() => {
  const confirmedOrders = allOrders.value.filter((o: any) => o.status === 'confirmed')
  const pendingOrders = allOrders.value.filter((o: any) => o.status === 'pending')
  const processingOrders = allOrders.value.filter((o: any) => o.status === 'processing')
  const cancelledOrders = allOrders.value.filter((o: any) => o.status === 'cancelled')

  const confirmed = confirmedOrders.reduce((a: number, o: any) => a + (o.totalAmount || 0), 0)
  const pending = pendingOrders.reduce((a: number, o: any) => a + (o.totalAmount || 0), 0)
  const processing = processingOrders.reduce((a: number, o: any) => a + (o.totalAmount || 0), 0)
  const cancelled = cancelledOrders.reduce((a: number, o: any) => a + (o.totalAmount || 0), 0)
  const total = confirmed + pending + processing + cancelled || 1

  return [
    { label: 'Settled Revenue', amount: confirmed, percentage: Math.round((confirmed / total) * 100), barColor: 'bg-green-500' },
    { label: 'Pending Pipelines', amount: pending, percentage: Math.round((pending / total) * 100), barColor: 'bg-amber-500' },
    { label: 'Awaiting Fulfillment', amount: processing, percentage: Math.round((processing / total) * 100), barColor: 'bg-blue-500' },
    { label: 'Total Bounced', amount: cancelled, percentage: Math.round((cancelled / total) * 100), barColor: 'bg-red-400' },
  ]
})

const downloadReport = async () => {
  reportLoading.value = true
  await new Promise(r => setTimeout(r, 800))

  try {
    const confirmedOrders = allOrders.value.filter((o: any) => o.status === 'confirmed')
    const totalRevenue = confirmedOrders.reduce((acc: number, o: any) => acc + (o.totalAmount || 0), 0)
    const now = new Date()

    const lines = [
      '═══════════════════════════════════════════════════',
      '              CampusLink BI System Report          ',
      '═══════════════════════════════════════════════════',
      `Timestamp: ${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`,
      '',
      '── PRIMARY METRICS ────────────────────────────────',
      `GROSS REVENUE:       ₦${totalRevenue.toLocaleString()}`,
      `VOLUME (UNITS):      ${allOrders.value.length}`,
      `FULFILLED:           ${confirmedOrders.length}`,
      `INVENTORY DEPTH:     ${products.value.length}`,
      `LIQUID BALANCE:      ₦${(summary.value.availableEarnings || 0).toLocaleString()}`,
      '',
      '── STATUS SEGMENTATION ────────────────────────────',
    ]

    revenueBreakdown.value.forEach(item => {
      lines.push(`${item.label.padEnd(25)} ₦${item.amount.toLocaleString().padStart(12)} (${item.percentage}%)`)
    })

    lines.push('')
    lines.push('── AFFILIATE PERFORMANCE ─────────────────────────')
    topPromoters.value.forEach((p, i) => {
      lines.push(`${(i+1)}. ${p.name.padEnd(25)} ₦${p.revenue.toLocaleString().padStart(10)} (${p.orders} ORDERS)`)
    })

    lines.push('')
    lines.push('── TOP CONVERTING SKUS ────────────────────────────')
    topProducts.value.forEach((p: any, idx: number) => {
      lines.push(`${(idx + 1)}. ${(p.name || 'UNKNOWN SKU').padEnd(25)} ₦${(p.price || 0).toLocaleString().padStart(10)}  (${p.totalSales || 0} SOLD)`)
    })

    lines.push('')
    lines.push('═══════════════════════════════════════════════════',
      '              CampusLink Analytics Hub             ',
      '═══════════════════════════════════════════════════'
    )

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `campuslink_bi_report_${now.toISOString().split('T')[0]}.txt`
    a.click()
    URL.revokeObjectURL(url)
  } finally {
    reportLoading.value = false
  }
}

onMounted(async () => {
  await Promise.all([
    fetchMyProducts(),
    fetchOrders(),
    fetchSummary(),
  ])
})

definePageMeta({ layout: 'default' })
</script>
