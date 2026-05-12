<template>
  <div class="max-w-6xl mx-auto space-y-10 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-black flex items-center justify-center">
          <TrendingUp class="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 class="text-xl font-black text-gray-900">Business Intelligence</h1>
          <p class="text-sm text-gray-500 mt-1 font-medium">Deep-dive into your store's performance metrics and reach.</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button @click="downloadReport" :disabled="reportLoading" class="px-6 py-3 rounded-2xl border border-gray-200 bg-white text-xs text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2 disabled:opacity-50">
          <Loader2 v-if="reportLoading" class="animate-spin w-4 h-4" />
          <FileDown v-else class="w-4 h-4" />
          Export Report
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div v-if="pageLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="i in 4" :key="i" class="bg-white rounded-3xl border border-gray-100 p-8 animate-pulse">
        <div class="w-12 h-12 bg-gray-50 rounded-2xl mb-4"></div>
        <div class="h-3 bg-gray-50 rounded w-20 mb-2"></div>
        <div class="h-8 bg-gray-50 rounded w-32"></div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in computedStats" :key="stat.label" class="bg-white rounded-[2.5rem] border border-gray-100 p-8 hover:bg-gray-50 transition-all group relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-gray-50 rounded-full blur-2xl group-hover:bg-white transition-colors"></div>
        <div class="flex items-center justify-between mb-8 relative z-10">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110" :class="stat.bgColor">
            <component :is="stat.icon" class="w-6 h-6" :class="stat.iconColor" />
          </div>
        </div>
        <p class="text-[10px] font-black text-gray-400 tracking-widest mb-1 relative z-10">{{ stat.label }}</p>
        <h3 class="text-3xl font-black text-gray-900 relative z-10 tracking-tight">{{ stat.value }}</h3>
      </div>
    </div>

    <!-- Analytics Sections -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Revenue Breakdown -->
      <div class="lg:col-span-7 bg-white rounded-[2.5rem] border border-gray-100 p-10">
        <div class="flex items-center gap-4 mb-10">
          <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
            <PieChart class="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <h3 class="text-lg font-black text-gray-900 tracking-tight">Revenue Streams</h3>
            <p class="text-sm text-gray-400 mt-1">Status Distribution</p>
          </div>
        </div>

        <div v-if="pageLoading" class="space-y-8 animate-pulse">
          <div v-for="i in 4" :key="i" class="space-y-3">
            <div class="flex justify-between"><div class="h-4 bg-gray-50 rounded w-32"></div><div class="h-4 bg-gray-50 rounded w-20"></div></div>
            <div class="h-3 bg-gray-50 rounded-full w-full"></div>
          </div>
        </div>
        <div v-else class="space-y-10">
          <div v-for="item in revenueBreakdown" :key="item.label" class="space-y-4 group">
            <div class="flex justify-between items-end">
              <div>
                <span class="text-xs font-black text-gray-900 block mb-1">{{ item.label }}</span>
                <span class="text-sm text-gray-400">{{ item.percentage }}% of total volume</span>
              </div>
              <span class="text-lg font-black text-gray-900">₦{{ (item.amount || 0).toLocaleString() }}</span>
            </div>
            <div class="w-full h-4 bg-gray-50 rounded-full overflow-hidden p-1 border border-gray-100">
              <div class="h-full rounded-full transition-all duration-1000 ease-out" :class="item.barColor" :style="{ width: item.percentage + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Top Promoters -->
      <div class="lg:col-span-5 bg-white rounded-[2.5rem] border border-gray-100 p-10 flex flex-col h-full">
        <div class="flex items-center gap-4 mb-10">
          <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
            <Users class="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <h3 class="text-lg font-black text-gray-900 tracking-tight">Affiliate Impact</h3>
            <p class="text-sm text-gray-400 mt-1">Leading Promoters</p>
          </div>
        </div>

        <div v-if="pageLoading" class="space-y-8 animate-pulse flex-1">
          <div v-for="i in 5" :key="i" class="space-y-3">
            <div class="flex justify-between"><div class="h-4 bg-gray-50 rounded w-32"></div><div class="h-4 bg-gray-50 rounded w-16"></div></div>
            <div class="h-2 bg-gray-50 rounded-full w-full"></div>
          </div>
        </div>
        <div v-else-if="topPromoters.length === 0" class="flex-1 flex flex-col items-center justify-center py-10 opacity-50">
          <Users class="w-16 h-16 text-gray-200 mb-6" />
          <p class="text-xs font-black text-gray-400 text-center">No affiliate data found.<br>Incentivize promoters to expand reach.</p>
        </div>
        <div v-else class="space-y-8 flex-1">
          <div v-for="promoter in topPromoters" :key="promoter.id" class="space-y-4 group">
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-sm font-black text-white">
                  {{ promoter.name.charAt(0) }}
                </div>
                <span class="text-sm font-black text-gray-900 tracking-tight">{{ promoter.name }}</span>
              </div>
              <span class="text-sm font-black text-gray-900">₦{{ promoter.revenue.toLocaleString() }}</span>
            </div>
            <div class="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
              <div class="h-full bg-black rounded-full transition-all duration-1000 ease-out" :style="{ width: promoter.percentage + '%' }"></div>
            </div>
            <div class="flex justify-between items-center pr-1">
              <span class="text-[9px] text-gray-400">{{ promoter.orders }} Conversions</span>
              <span class="text-[9px] text-green-600">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Product Performance Section -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div class="lg:col-span-12 bg-white rounded-[2.5rem] border border-gray-100 p-10">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
              <Package class="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <h3 class="text-lg font-black text-gray-900 tracking-tight">Catalog Performance</h3>
              <p class="text-sm text-gray-400 mt-1">Best Selling Listings</p>
            </div>
          </div>
          <NuxtLink to="/dashboard/products" class="text-sm font-black text-gray-400 hover:text-black transition-colors flex items-center gap-2 pr-4">
            View Inventory <ArrowRight class="w-3 h-3" />
          </NuxtLink>
        </div>

        <div v-if="pageLoading" class="space-y-6 animate-pulse">
          <div v-for="i in 5" :key="i" class="h-16 bg-gray-50 rounded-2xl w-full"></div>
        </div>
        <div v-else-if="topProducts.length === 0" class="text-center py-20 bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-100">
          <Package class="w-16 h-16 text-gray-200 mx-auto mb-6" />
          <p class="text-xs font-black text-gray-400">Zero product sales logged.</p>
        </div>
        <div v-else class="bg-white rounded-3xl border border-gray-50 overflow-hidden">
          <DataTable 
            :columns="performanceColumns" 
            :data="topProducts"
          >
            <template #product="{ item }">
              <div class="flex items-center gap-4 py-2">
                <div class="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                  <img v-if="item.images?.length" :src="item.images[0]" class="w-full h-full object-cover" />
                  <Package v-else class="w-full h-full p-3 text-gray-200" />
                </div>
                <div class="min-w-0">
                  <span class="text-sm font-black text-gray-900 block truncate tracking-tight">{{ item.name }}</span>
                  <span class="text-[10px] font-bold text-gray-400">{{ item.category?.name || 'General' }}</span>
                </div>
              </div>
            </template>

            <template #revenue="{ item }">
              <span class="text-sm font-black text-gray-900">₦{{ (item.price * (item.totalSales || 0)).toLocaleString() }}</span>
            </template>

            <template #units="{ item }">
              <span class="text-sm font-black text-gray-900">{{ item.totalSales || 0 }} Units</span>
            </template>

            <template #price="{ item }">
              <span class="text-xs text-gray-500 font-medium">₦{{ (item.price || 0).toLocaleString() }}</span>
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
