<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-black text-dark-900 tracking-tight">Order Management</h1>
        <p class="text-dark-500 font-medium">Track and process your customer orders.</p>
      </div>
      
      <div class="flex gap-2 bg-white p-1.5 rounded-2xl border border-dark-100 shadow-sm">
        <button v-for="s in statusFilters" :key="s.value" @click="activeStatus = s.value" class="px-5 py-2 rounded-xl text-sm font-bold transition-all" :class="activeStatus === s.value ? 'bg-primary-600 text-white' : 'text-dark-500 hover:bg-dark-50'">
          {{ s.label }}
        </button>
      </div>
    </div>

    <!-- Orders List -->
    <div v-if="loading" class="space-y-4">
      <Skeleton v-for="i in 5" :key="i" height="120px" rounded="3xl" />
    </div>

    <div v-else-if="orders.length > 0" class="space-y-4">
      <div v-for="order in orders" :key="order._id" class="glass-card bg-white p-6 border-dark-100 flex flex-col md:flex-row md:items-center gap-6 group hover:border-primary-200 transition-all">
        <!-- Product Thumbnail -->
        <div class="w-16 h-16 rounded-2xl overflow-hidden bg-dark-50 flex-shrink-0">
          <img :src="order.product?.images?.[0] || 'https://via.placeholder.com/200'" class="w-full h-full object-cover" />
        </div>

        <!-- Order Info -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <span class="font-mono text-[10px] font-black text-dark-400">#{{ order._id.slice(-8).toUpperCase() }}</span>
            <span class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md" :class="statusClass(order.status)">
              {{ order.status }}
            </span>
          </div>
          <h3 class="text-lg font-bold text-dark-900 truncate">{{ order.product?.name }} x {{ order.quantity }}</h3>
          <div class="flex items-center gap-3 mt-1 text-sm text-dark-500">
            <span class="font-bold text-dark-700">{{ order.buyerName }}</span>
            <span>•</span>
            <span>{{ order.buyerPhone }}</span>
          </div>
        </div>

        <!-- Pricing -->
        <div class="md:text-right">
          <p class="text-xl font-black text-dark-900">₦{{ order.totalAmount?.toLocaleString() }}</p>
          <p v-if="order.promoter" class="text-emerald-600 text-xs font-bold mt-1">Commission: ₦{{ order.commissionAmount?.toLocaleString() }}</p>
        </div>

        <!-- Actions -->
        <div class="flex gap-2 pt-4 md:pt-0 border-t md:border-t-0 border-dark-50">
          <template v-if="order.status === 'pending'">
            <button @click="updateStatus(order._id, 'confirmed')" class="btn-primary bg-emerald-600 shadow-emerald-500/10 py-2.5 px-6 text-sm">
              Confirm
            </button>
            <button @click="updateStatus(order._id, 'cancelled')" class="btn-secondary py-2.5 px-6 text-sm text-red-500 hover:bg-red-50 border-red-100">
              Cancel
            </button>
          </template>
          <template v-else>
            <button @click="viewDetails(order)" class="btn-secondary py-2.5 px-6 text-sm">
              View Details
            </button>
          </template>
        </div>
      </div>
    </div>

    <div v-else class="py-10">
      <EmptyState 
        icon="ph:shopping-cart-duotone" 
        title="No orders found" 
        description="Orders matching your filters will appear here once customers start purchasing." 
      />
    </div>
  </div>
</template>

<script setup>
const { orders, loading, fetchOrders } = useFetchOrders()
const { updateStatus: patchStatus } = useUpdateOrderStatus()
const activeStatus = ref('')

const statusFilters = [
  { label: 'All', value: '' },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Cancelled', value: 'cancelled' },
]

const fetchData = async () => {
  await fetchOrders({ status: activeStatus.value })
}

const updateStatus = async (orderId, status) => {
  if (!confirm(`Are you sure you want to mark this order as ${status}?`)) return
  
  try {
    await patchStatus(orderId, status)
    fetchData()
    alert(`Order ${status} successfully!`)
  } catch (err) {
    alert('Failed to update order status')
  }
}

const statusClass = (status) => {
  const classes = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-red-100 text-red-700',
  }
  return classes[status] || 'bg-dark-100 text-dark-700'
}

watch(activeStatus, fetchData)
onMounted(fetchData)
</script>
