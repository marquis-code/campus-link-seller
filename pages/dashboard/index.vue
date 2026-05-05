<template>
  <div class="space-y-10">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-black text-dark-900 tracking-tight">Business Overview</h1>
        <p class="text-dark-500 font-medium">Hello, {{ user?.name }}! Here's what's happening with your store.</p>
      </div>
      <NuxtLink to="/dashboard/products/new" class="btn-primary flex items-center justify-center gap-2 py-4">
        <Icon name="ph:plus-bold" />
        Add New Product
      </NuxtLink>
    </div>

    <!-- Quick Stats -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="i in 4" :key="i" class="h-32 bg-white rounded-3xl animate-pulse"></div>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="bg-white p-6 border-2 border-dark-100 rounded-3xl flex flex-col justify-between hover:border-indigo-600 transition-colors">
        <div class="flex items-center justify-between">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center border border-dark-50" :class="stat.bg">
            <Icon :name="stat.icon" class="text-xl" :class="stat.color" />
          </div>
          <span v-if="stat.trend" class="text-[10px] font-black px-2 py-0.5 rounded-full border" :class="stat.trend > 0 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'">
            {{ stat.trend > 0 ? '+' : '' }}{{ stat.trend }}%
          </span>
        </div>
        <div class="mt-4">
          <p class="text-xs font-bold text-dark-400 uppercase tracking-widest">{{ stat.label }}</p>
          <h3 class="text-2xl font-black text-dark-900 mt-1">{{ stat.value }}</h3>
        </div>
      </div>
    </div>

    <!-- Recent Orders & Products -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Recent Orders Table -->
      <div class="lg:col-span-2 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-bold text-dark-900 tracking-tight">Recent Orders</h3>
          <NuxtLink to="/dashboard/orders" class="text-indigo-600 font-bold text-sm hover:underline">View all orders</NuxtLink>
        </div>
        
        <div class="bg-white border-2 border-dark-100 rounded-[32px] overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead>
                <tr class="bg-dark-50/50 border-b-2 border-dark-100">
                  <th class="px-6 py-4 text-xs font-black text-dark-400 uppercase tracking-widest">Order ID</th>
                  <th class="px-6 py-4 text-xs font-black text-dark-400 uppercase tracking-widest">Product</th>
                  <th class="px-6 py-4 text-xs font-black text-dark-400 uppercase tracking-widest">Buyer</th>
                  <th class="px-6 py-4 text-xs font-black text-dark-400 uppercase tracking-widest">Amount</th>
                  <th class="px-6 py-4 text-xs font-black text-dark-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y-2 divide-dark-50">
                <tr v-for="order in recentOrders" :key="order._id" class="hover:bg-dark-50/30 transition-colors">
                  <td class="px-6 py-4 font-mono text-xs font-bold text-dark-500">#{{ order._id.slice(-6).toUpperCase() }}</td>
                  <td class="px-6 py-4 font-bold text-dark-800">{{ order.product?.name }}</td>
                  <td class="px-6 py-4 text-sm text-dark-600 font-medium">{{ order.buyerName }}</td>
                  <td class="px-6 py-4 font-black text-dark-900">₦{{ order.totalAmount?.toLocaleString() }}</td>
                  <td class="px-6 py-4">
                    <span class="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter border" :class="statusClass(order.status)">
                      {{ order.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Top Products -->
      <div class="space-y-4">
        <h3 class="text-xl font-bold text-dark-900 tracking-tight">Your Products</h3>
        <div class="space-y-4">
          <div v-for="product in products" :key="product._id" class="bg-white p-4 border-2 border-dark-100 rounded-3xl flex gap-4 items-center group cursor-pointer hover:border-indigo-600 transition-all">
            <div class="w-16 h-16 rounded-2xl overflow-hidden bg-dark-50 border border-dark-100">
              <img :src="product.images?.[0] || 'https://via.placeholder.com/200'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-bold text-dark-900 truncate">{{ product.name }}</h4>
              <p class="text-xs text-dark-400 font-bold uppercase tracking-widest">{{ product.totalSales }} Sales</p>
            </div>
            <div class="text-right">
              <p class="font-black text-dark-900">₦{{ product.price?.toLocaleString() }}</p>
              <span class="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active</span>
            </div>
          </div>
          <NuxtLink to="/dashboard/products" class="block w-full py-4 bg-transparent border-2 border-dashed border-dark-200 rounded-3xl text-center font-bold text-dark-500 hover:text-indigo-600 hover:border-indigo-600 transition-colors">
            Manage all products
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { user } = useUser()
const { fetchOrders, orders: recentOrdersData } = useFetchOrders()
const { fetchMyProducts, products, loading } = useFetchMyProducts()

const recentOrders = computed(() => recentOrdersData.value.slice(0, 5))
const dashboardStats = ref(null)

const stats = computed(() => [
  { label: 'Total Sales', value: `₦${dashboardStats.value?.totalRevenue?.toLocaleString() || 0}`, icon: 'ph:currency-circle-dollar-duotone', bg: 'bg-emerald-100', color: 'text-emerald-600', trend: 12 },
  { label: 'Orders', value: dashboardStats.value?.totalOrders || 0, icon: 'ph:shopping-bag-duotone', bg: 'bg-primary-100', color: 'text-primary-600', trend: 8 },
  { label: 'Active Products', value: dashboardStats.value?.activeProducts || 0, icon: 'ph:package-duotone', bg: 'bg-indigo-100', color: 'text-indigo-600' },
  { label: 'Promoters', value: dashboardStats.value?.totalPromoters || 0, icon: 'ph:users-four-duotone', bg: 'bg-amber-100', color: 'text-amber-600' },
])

const fetchData = async () => {
  try {
    const [ordersRes] = await Promise.all([
      fetchOrders(),
      fetchMyProducts()
    ])
    
    // Aggregate simple stats from data
    dashboardStats.value = {
      totalRevenue: ordersRes.orders.reduce((acc, curr) => acc + (curr.status === 'confirmed' ? curr.totalAmount : 0), 0),
      totalOrders: ordersRes.total,
      activeProducts: products.value.length,
      totalPromoters: 0 // Placeholder
    }
  } catch (err) {
    console.error('Failed to fetch dashboard data')
  }
}

const statusClass = (status) => {
  const classes = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-red-100 text-red-700',
    processing: 'bg-blue-100 text-blue-700'
  }
  return classes[status] || 'bg-dark-100 text-dark-700'
}

onMounted(fetchData)
</script>
