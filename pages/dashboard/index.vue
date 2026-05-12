<template>
  <div class="max-w-6xl mx-auto space-y-10 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div>
        <h1 class="text-xl font-black text-gray-900">Overview</h1>
        <p class="text-sm text-gray-500 mt-1 font-medium">Welcome back, {{ user?.name?.split(' ')[0] }}. Here's how your campus store is performing today.</p>
      </div>
      <div class="flex items-center gap-3">
        <NuxtLink to="/dashboard/orders" class="px-5 py-3 rounded-2xl border border-gray-200 bg-white text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all">
          Track Orders
        </NuxtLink>
        <NuxtLink to="/dashboard/products/new" class="px-6 py-3.5 rounded-2xl bg-black text-white text-xs font-black hover:bg-gray-800 transition-all flex items-center gap-2.5">
          <Plus class="w-4 h-4" />
          Add Listing
        </NuxtLink>
      </div>
    </div>

    <!-- Stats Grid -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="i in 4" :key="i" class="h-40 bg-white rounded-3xl border border-gray-100 animate-pulse p-6">
        <div class="w-12 h-12 bg-gray-50 rounded-xl mb-4"></div>
        <div class="h-3 bg-gray-50 rounded w-20 mb-2"></div>
        <div class="h-8 bg-gray-50 rounded w-32"></div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-[2.5rem] border border-gray-100 p-8 hover:bg-gray-50 transition-all group relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-gray-50 rounded-full blur-2xl group-hover:bg-white transition-colors"></div>
        <div class="flex items-center justify-between mb-8 relative z-10">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110" :class="stat.bgColor">
            <component :is="stat.icon" class="w-6 h-6" :class="stat.iconColor" />
          </div>
        </div>
        <p class="text-sm  text-gray-400  mb-1 relative z-10">{{ stat.label }}</p>
        <h3 class="text-3xl font-black text-gray-900 relative z-10">{{ stat.value }}</h3>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Recent Orders Table -->
      <div class="lg:col-span-8">
        <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden flex flex-col h-full">
          <div class="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <ShoppingCart class="w-5 h-5 text-gray-400" />
              </div>
              <h3 class="text-lg font-black text-gray-900 tracking-tight">Recent Activity</h3>
            </div>
            <NuxtLink to="/dashboard/orders" class="text-xs font-bold text-gray-400 hover:text-black transition-colors flex items-center gap-2">
              View All <ArrowRight class="w-3 h-3" />
            </NuxtLink>
          </div>
          <div class="flex-1 min-h-[300px]">
            <DataTable 
              :columns="recentOrderColumns" 
              :data="recentOrders" 
              :loading="loading"
              empty-title="Quiet Day?"
              empty-description="Your recent customer orders will materialize here once sales begin."
            >
              <template #_id="{ item }">
                <span class="text-sm font-black font-mono text-gray-300">#{{ item._id.slice(-6) }}</span>
              </template>

              <template #product="{ item }">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gray-50 overflow-hidden shrink-0 border border-gray-100">
                    <img v-if="item.product?.images?.[0]" :src="item.product.images[0]" class="w-full h-full object-cover" />
                    <Package v-else class="w-full h-full p-2 text-gray-300" />
                  </div>
                  <span class="text-sm font-bold text-gray-900 truncate max-w-[150px] inline-block">{{ item.product?.name || 'Deleted Item' }}</span>
                </div>
              </template>

              <template #amount="{ item }">
                <span class="text-sm font-black text-gray-900">₦{{ (item.totalAmount || 0).toLocaleString() }}</span>
              </template>

              <template #status="{ item }">
                <StatusBadge :status="item.status" />
              </template>
            </DataTable>
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div class="lg:col-span-4 space-y-8">
        <!-- Best Sellers -->
        <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
          <div class="px-8 py-6 border-b border-gray-50">
            <h3 class="text-lg font-black text-gray-900 tracking-tight flex items-center gap-2">
              <Package class="w-5 h-5 text-gray-400" />
              Best Sellers
            </h3>
          </div>

          <div class="p-6">
            <div v-if="loading" class="space-y-6">
              <div v-for="i in 3" :key="i" class="flex items-center gap-4 animate-pulse">
                <div class="w-14 h-14 bg-gray-50 rounded-2xl"></div>
                <div class="flex-1 space-y-2">
                  <div class="h-3 bg-gray-50 rounded w-3/4"></div>
                  <div class="h-3 bg-gray-50 rounded w-1/2"></div>
                </div>
              </div>
            </div>

            <template v-else-if="products.length > 0">
              <div class="space-y-4">
                <div 
                  v-for="p in topProducts" 
                  :key="p._id" 
                  @click="navigateTo(`/dashboard/products/${p._id}`)"
                  class="flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer group"
                >
                  <div class="w-14 h-14 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0 flex items-center justify-center border border-gray-100 group-hover:scale-105 transition-transform">
                    <img v-if="p.images?.length" :src="p.images[0]" class="w-full h-full object-cover" />
                    <ImageIcon v-else class="w-6 h-6 text-gray-300" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-bold text-gray-900 truncate tracking-tight">{{ p.name }}</h4>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-sm font-bold text-gray-400">{{ p.totalSales || 0 }} Sales</span>
                      <div class="w-1 h-1 rounded-full bg-gray-200"></div>
                      <span class="text-sm font-bold text-green-600">In Stock</span>
                    </div>
                  </div>
                  <p class="text-sm font-black text-gray-900">₦{{ (p.price || 0).toLocaleString() }}</p>
                </div>
              </div>
            </template>

            <div v-else class="text-center py-12">
              <div class="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-4 border border-gray-100">
                <Package class="w-8 h-8 text-gray-200" />
              </div>
              <p class="text-xs font-bold text-gray-400">No Inventory Found</p>
            </div>
          </div>

          <div v-if="products.length > 0" class="px-6 pb-6">
            <NuxtLink to="/dashboard/products" class="block w-full py-5 rounded-2xl border border-gray-100 text-sm font-black text-gray-400 hover:bg-black hover:text-white transition-all text-center tracking-[0.2em]">
              Inventory Manager
            </NuxtLink>
          </div>
        </div>

        <!-- Marketing Tip Card -->
        <div class="bg-gray-900 rounded-[2rem] p-8 text-white relative overflow-hidden group">
          <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
          <Zap class="w-10 h-10 mb-6 text-amber-400 animate-pulse" />
          <h4 class="text-xl font-black mb-3 tracking-tight">Boost Reach</h4>
          <p class="text-xs text-white/60 leading-relaxed mb-8 font-medium">
            "High-resolution lifestyle shots increase promoter engagement by up to 40% in our latest campus audits."
          </p>
          <NuxtLink to="/dashboard/products/new" class="inline-flex items-center gap-3 text-sm font-black text-white hover:translate-x-2 transition-transform duration-300">
            Create Listing <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Plus, DollarSign, ShoppingBag, Package, Users, Zap, ArrowRight, Image as ImageIcon, ShoppingCart } from 'lucide-vue-next'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const { user } = useUser()
const { fetchOrders, orders: allOrders } = useFetchOrders()
const { fetchMyProducts, products } = useFetchMyProducts()

const loading = ref(true)

const recentOrderColumns = [
  { key: '_id', label: 'Reference' },
  { key: 'product', label: 'Item Details' },
  { key: 'amount', label: 'Net Amount' },
  { key: 'status', label: 'Status' },
]

const recentOrders = computed(() => allOrders.value.slice(0, 5))
const topProducts = computed(() => [...products.value].sort((a: any, b: any) => (b.totalSales || 0) - (a.totalSales || 0)).slice(0, 3))

const stats = computed(() => {
  const confirmedOrders = allOrders.value.filter((o: any) => o.status === 'confirmed')
  const totalRevenue = confirmedOrders.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0)
  
  const uniquePromoters = new Set(allOrders.value.filter((o: any) => o.promoter).map((o: any) => o.promoter?._id || o.promoter))
  
  return [
    { 
      label: 'Gross Revenue', 
      value: `₦${totalRevenue.toLocaleString()}`, 
      icon: DollarSign,
      bgColor: 'bg-green-50/50',
      iconColor: 'text-green-600'
    },
    { 
      label: 'Volume', 
      value: allOrders.value.length.toString(), 
      icon: ShoppingBag,
      bgColor: 'bg-blue-50/50',
      iconColor: 'text-blue-600'
    },
    { 
      label: 'Inventory', 
      value: products.value.length.toString(), 
      icon: Package,
      bgColor: 'bg-purple-50/50',
      iconColor: 'text-purple-600'
    },
    { 
      label: 'Active Promoters', 
      value: uniquePromoters.size.toString(), 
      icon: Users,
      bgColor: 'bg-amber-50/50',
      iconColor: 'text-amber-600'
    },
  ]
})

const fetchData = async () => {
  loading.value = true
  try {
    await Promise.all([
      fetchOrders(),
      fetchMyProducts()
    ])
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)

definePageMeta({
  layout: 'default',
  auth: { required: true },
})
</script>
