<template>
  <div class="max-w-6xl mx-auto space-y-6 pt-4 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <ShoppingBag class="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 class="text-lg font-black text-gray-900 tracking-tight leading-none">Orders</h1>
          <p class="text-[9px] text-gray-500 mt-1.5 font-bold uppercase tracking-wide opacity-50">Customer Fulfillments</p>
        </div>
      </div>
      
      <div class="flex items-center gap-1.5 bg-white rounded-xl border border-gray-100 p-1 overflow-x-auto no-scrollbar">
        <button 
          v-for="s in statusFilters" 
          :key="s.value" 
          @click="activeStatus = s.value" 
          class="px-4 py-2 rounded-lg text-[10px] font-black transition-all whitespace-nowrap uppercase tracking-tighter" 
          :class="activeStatus === s.value ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'"
        >
          {{ s.label }}
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 group hover:bg-gray-50 transition-all shadow-sm shadow-gray-100/50">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110" :class="stat.bgColor">
          <component :is="stat.icon" class="w-4.5 h-4.5" :class="stat.iconColor" />
        </div>
        <div>
          <p class="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{{ stat.label }}</p>
          <p class="text-lg font-black text-gray-900 mt-0.5 tracking-tight">{{ stat.value }}</p>
        </div>
      </div>
    </div>

    <!-- Table Container -->
    <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm shadow-gray-100/50">
      <DataTable 
        :columns="columns" 
        :data="orders" 
        :loading="loading"
        compact
        empty-title="No matching orders"
        empty-description="We couldn't find any orders matching your current filter. Try selecting a different status."
      >
        <template #_id="{ item }">
          <span class="text-[10px] font-black font-mono text-gray-300">#{{ item._id.slice(-8) }}</span>
        </template>

        <template #product="{ item }">
          <div class="flex items-center gap-3 py-1">
            <div class="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 shrink-0 flex items-center justify-center border border-gray-100">
              <img v-if="item.product?.images?.[0]" :src="item.product.images[0]" class="w-full h-full object-cover" />
              <Package v-else class="w-5 h-5 text-gray-200" />
            </div>
            <div class="min-w-0">
              <span class="text-xs font-black text-gray-900 truncate block max-w-[180px] tracking-tight leading-none">{{ item.product?.name || 'Deleted Product' }}</span>
              <span class="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-tighter">Qty: {{ item.quantity }}</span>
            </div>
          </div>
        </template>

        <template #customer="{ item }">
          <div>
            <span class="text-xs font-black text-gray-900 block tracking-tight leading-none">{{ item.buyerName }}</span>
            <span class="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-tighter">{{ item.buyerPhone }}</span>
          </div>
        </template>

        <template #amount="{ item }">
          <div>
            <span class="text-xs font-black text-gray-900 block">₦{{ (item.totalAmount || 0).toLocaleString() }}</span>
            <span v-if="item.promoter" class="text-[8px] font-bold text-green-600 uppercase tracking-tighter">Promoted</span>
          </div>
        </template>

        <template #status="{ item }">
          <StatusBadge :status="item.status" />
        </template>

        <template #actions="{ item }">
          <div class="flex items-center gap-1.5 justify-end pr-1">
            <template v-if="item.status === 'pending'">
              <button 
                @click="updateStatus(item._id, 'confirmed')" 
                :disabled="updatingOrderId === item._id"
                class="w-8 h-8 rounded-lg border border-green-100 bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition-all disabled:opacity-50"
              >
                <Loader2 v-if="updatingOrderId === item._id" class="w-3 h-3 animate-spin" />
                <Check v-else class="w-4 h-4" />
              </button>
              <button 
                @click="updateStatus(item._id, 'cancelled')" 
                :disabled="updatingOrderId === item._id"
                class="w-8 h-8 rounded-lg border border-red-100 bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50"
              >
                <Loader2 v-if="updatingOrderId === item._id" class="w-3 h-3 animate-spin" />
                <X v-else class="w-4 h-4" />
              </button>
            </template>
            <button 
              @click="viewDetails(item)" 
              class="w-8 h-8 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all"
            >
              <Eye class="w-4 h-4" />
            </button>
          </div>
        </template>
      </DataTable>
    </div>

    <!-- Order Details SideDrawer -->
    <SideDrawer 
      :is-open="showDetailsModal" 
      :title="'Order Detail'"
      :subtitle="'Transaction #' + (selectedOrder?._id.slice(-8) || '')"
      :icon="ClipboardList"
      size="md"
      @close="showDetailsModal = false"
    >
      <div v-if="selectedOrder" class="space-y-6">
        <!-- Summary Card -->
        <div class="p-6 rounded-2xl bg-gray-900 text-white relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
          <div class="flex justify-between items-start relative z-10">
            <div>
              <p class="text-[9px] text-white/40 font-black tracking-widest mb-1 uppercase">Total Value</p>
              <p class="text-2xl font-black">₦{{ (selectedOrder.totalAmount || 0).toLocaleString() }}</p>
            </div>
            <div class="text-right">
              <p class="text-[9px] text-white/40 font-black tracking-widest mb-1 uppercase">Lifecycle</p>
              <StatusBadge :status="selectedOrder.status" />
            </div>
          </div>
        </div>

        <!-- Product Breakdown -->
        <div class="flex gap-4 items-start p-4 rounded-2xl bg-gray-50 border border-gray-100">
          <div class="w-20 h-20 rounded-xl overflow-hidden bg-white border border-gray-100 shrink-0">
            <img v-if="selectedOrder.product?.images?.[0]" :src="selectedOrder.product.images[0]" class="w-full h-full object-cover" />
            <Package v-else class="w-full h-full p-6 text-gray-200" />
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-[9px] text-blue-600 font-black uppercase tracking-wide mb-1">{{ selectedOrder.product?.category?.name || 'Classified' }}</p>
            <h4 class="text-base font-black text-gray-900 tracking-tight leading-tight mb-2">{{ selectedOrder.product?.name || 'Deleted Inventory Item' }}</h4>
            <div class="flex items-center gap-2">
              <span class="text-[9px] font-black text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-100">Qty: {{ selectedOrder.quantity }}</span>
              <span class="text-[9px] font-black text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-100">Price: ₦{{ selectedOrder.product?.price?.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 pt-2">
          <div class="space-y-3">
            <p class="text-[10px] text-gray-400 font-black uppercase tracking-widest">Customer Entity</p>
            <div class="p-4 rounded-xl border border-gray-100">
              <p class="text-sm font-black text-gray-900 leading-none">{{ selectedOrder.buyerName }}</p>
              <div class="flex flex-col gap-2 mt-4">
                <div class="flex items-center gap-2 text-gray-500">
                  <Phone class="w-3.5 h-3.5" />
                  <span class="text-[10px] font-bold">{{ selectedOrder.buyerPhone }}</span>
                </div>
                <div class="flex items-center gap-2 text-gray-500">
                  <Mail class="w-3.5 h-3.5" />
                  <span class="text-[10px] font-bold">{{ selectedOrder.buyerEmail }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <p class="text-[10px] text-gray-400 font-black uppercase tracking-widest">Affiliate Data</p>
            <div v-if="selectedOrder.promoter" class="p-4 rounded-xl bg-green-50/50 border border-green-100">
              <p class="text-[10px] font-black text-green-700 leading-none uppercase tracking-tight">{{ selectedOrder.promoter?.name || 'Campus Promoter' }}</p>
              <p class="text-xs font-bold text-green-600 mt-2">Commission: ₦{{ selectedOrder.commissionAmount.toLocaleString() }}</p>
            </div>
            <div v-else class="p-4 rounded-xl bg-gray-50 border border-gray-100 border-dashed">
              <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Direct Platform Purchase</p>
            </div>
          </div>
        </div>

        <div v-if="selectedOrder.notes" class="p-4 rounded-xl bg-blue-50/30 border border-blue-100 relative overflow-hidden">
          <p class="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-2">Instructions</p>
          <p class="text-[11px] text-blue-900 font-medium leading-relaxed italic">"{{ selectedOrder.notes }}"</p>
        </div>
      </div>

      <template #footer>
        <div class="flex gap-3">
          <template v-if="selectedOrder?.status === 'pending'">
            <button 
              @click="updateStatus(selectedOrder._id, 'confirmed')" 
              :disabled="updatingOrderId === selectedOrder._id"
              class="flex-1 py-3 rounded-xl bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Loader2 v-if="updatingOrderId === selectedOrder._id" class="w-3 h-3 animate-spin" />
              Approve
            </button>
            <button 
              @click="updateStatus(selectedOrder._id, 'cancelled')" 
              :disabled="updatingOrderId === selectedOrder._id"
              class="flex-1 py-3 rounded-xl border border-red-100 bg-white text-red-600 text-[10px] font-black uppercase tracking-widest hover:bg-red-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Loader2 v-if="updatingOrderId === selectedOrder._id" class="w-3 h-3 animate-spin" />
              Decline
            </button>
          </template>
          <button v-else @click="showDetailsModal = false" class="w-full py-3 rounded-xl border border-gray-200 bg-white text-[10px] font-black text-gray-400 uppercase tracking-widest hover:bg-gray-50 transition-all">
            Dismiss Details
          </button>
        </div>
      </template>
    </SideDrawer>
  </div>
</template>

<script setup lang="ts">
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Package, 
  Check, 
  X, 
  Eye, 
  ClipboardList, 
  Phone, 
  Mail, 
  MessageSquare,
  ArrowRight,
  Loader2
} from 'lucide-vue-next'
import DataTable from '@/components/ui/DataTable.vue'
import SideDrawer from '@/components/ui/SideDrawer.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { useFetchOrders } from '@/composables/modules/orders/useFetchOrders'

const { orders: allOrders, loading, fetchOrders, updateOrderStatus } = useFetchOrders()

const activeStatus = ref('all')
const showDetailsModal = ref(false)
const selectedOrder = ref<any>(null)
const updatingOrderId = ref<string | null>(null)

const statusFilters = [
  { label: 'All Orders', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Cancelled', value: 'cancelled' }
]

const stats = computed(() => {
  const pending = allOrders.value.filter(o => o.status === 'pending').length
  const confirmed = allOrders.value.filter(o => o.status === 'confirmed').length
  const total = allOrders.value.length
  const revenue = allOrders.value
    .filter(o => o.status === 'confirmed')
    .reduce((acc, curr) => acc + (curr.totalAmount || 0), 0)

  return [
    { label: 'Active Pipeline', value: pending, icon: Clock, bgColor: 'bg-amber-50', iconColor: 'text-amber-600' },
    { label: 'Success Rate', value: confirmed, icon: CheckCircle, bgColor: 'bg-emerald-50', iconColor: 'text-emerald-600' },
    { label: 'Total Volume', value: total, icon: ShoppingBag, bgColor: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'Gross Revenue', value: `₦${revenue.toLocaleString()}`, icon: CheckCircle, bgColor: 'bg-gray-900', iconColor: 'text-white' }
  ]
})

const columns = [
  { key: '_id', label: 'Reference' },
  { key: 'product', label: 'Item Details' },
  { key: 'customer', label: 'Customer' },
  { key: 'amount', label: 'Value' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: '', class: 'text-right' }
]

const orders = computed(() => {
  if (activeStatus.value === 'all') return allOrders.value
  return allOrders.value.filter(o => o.status === activeStatus.value)
})

const viewDetails = (order: any) => {
  selectedOrder.value = order
  showDetailsModal.value = true
}

const updateStatus = async (orderId: string, status: string) => {
  updatingOrderId.value = orderId
  try {
    await updateOrderStatus(orderId, status)
    if (selectedOrder.value?._id === orderId) {
      selectedOrder.value.status = status
    }
  } catch (error) {
    // Error handled by composable
  } finally {
    updatingOrderId.value = null
  }
}

onMounted(fetchOrders)

definePageMeta({
  layout: 'default'
})
</script>
