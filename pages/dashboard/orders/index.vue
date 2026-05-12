<template>
  <div class="max-w-6xl mx-auto space-y-10 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
      <div>
        <h1 class="text-xl font-black text-gray-900">Orders</h1>
        <p class="text-sm text-gray-500 mt-1 font-medium">Track and manage your customer fulfillments in real-time.</p>
      </div>
      
      <div class="flex items-center gap-3 bg-white rounded-2xl border border-gray-100 p-1.5 overflow-x-auto no-scrollbar">
        <button 
          v-for="s in statusFilters" 
          :key="s.value" 
          @click="activeStatus = s.value" 
          class="px-5 py-2.5 rounded-xl text-[10px] font-bold transition-all whitespace-nowrap" 
          :class="activeStatus === s.value ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'"
        >
          {{ s.label }}
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-[2rem] border border-gray-100 p-6 flex items-center gap-4 group hover:bg-gray-50 transition-all">
        <div class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110" :class="stat.bgColor">
          <component :is="stat.icon" class="w-5 h-5" :class="stat.iconColor" />
        </div>
        <div>
          <p class="text-[10px] text-gray-400 font-bold">{{ stat.label }}</p>
          <p class="text-xl font-black text-gray-900 mt-0.5 tracking-tight">{{ stat.value }}</p>
        </div>
      </div>
    </div>

    <!-- Table Container -->
    <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
      <DataTable 
        :columns="columns" 
        :data="orders" 
        :loading="loading"
        empty-title="No matching orders"
        empty-description="We couldn't find any orders matching your current filter. Try selecting a different status."
      >
        <template #_id="{ item }">
          <span class="text-[10px] font-black font-mono text-gray-300">#{{ item._id.slice(-8) }}</span>
        </template>

        <template #product="{ item }">
          <div class="flex items-center gap-4 py-1">
            <div class="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 shrink-0 flex items-center justify-center border border-gray-100">
              <img v-if="item.product?.images?.[0]" :src="item.product.images[0]" class="w-full h-full object-cover" />
              <Package v-else class="w-6 h-6 text-gray-200" />
            </div>
            <div class="min-w-0">
              <span class="text-sm font-bold text-gray-900 truncate block max-w-[220px] tracking-tight">{{ item.product?.name || 'Deleted Product' }}</span>
              <span class="text-[10px] font-bold text-gray-400">Qty: {{ item.quantity }}</span>
            </div>
          </div>
        </template>

        <template #customer="{ item }">
          <div>
            <span class="text-sm font-bold text-gray-900 block tracking-tight">{{ item.buyerName }}</span>
            <span class="text-[10px] font-bold text-gray-400">{{ item.buyerPhone }}</span>
          </div>
        </template>

        <template #amount="{ item }">
          <div>
            <span class="text-sm font-black text-gray-900 block">₦{{ (item.totalAmount || 0).toLocaleString() }}</span>
            <span v-if="item.promoter" class="text-[10px] font-bold text-green-600">Promoted Sale</span>
          </div>
        </template>

        <template #status="{ item }">
          <StatusBadge :status="item.status" />
        </template>

        <template #actions="{ item }">
          <div class="flex items-center gap-2 justify-end pr-2">
            <template v-if="item.status === 'pending'">
              <button 
                @click="updateStatus(item._id, 'confirmed')" 
                class="w-10 h-10 rounded-xl border border-green-100 bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition-all"
                title="Approve Order"
              >
                <Check class="w-5 h-5" />
              </button>
              <button 
                @click="updateStatus(item._id, 'cancelled')" 
                class="w-10 h-10 rounded-xl border border-red-100 bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all"
                title="Cancel Order"
              >
                <X class="w-5 h-5" />
              </button>
            </template>
            <button 
              @click="viewDetails(item)" 
              class="w-10 h-10 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all"
              title="Inspect Details"
            >
              <Eye class="w-5 h-5" />
            </button>
          </div>
        </template>
      </DataTable>
    </div>

    <!-- Order Details Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showDetailsModal && selectedOrder" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" @click.self="showDetailsModal = false">
          <div class="bg-white rounded-[2.5rem] w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200">
            <div class="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center">
                  <ClipboardList class="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <h3 class="text-xl font-black text-gray-900 tracking-tight">Order Details</h3>
                  <p class="text-[10px] font-bold text-gray-400">Transaction #{{ selectedOrder._id.slice(-8) }}</p>
                </div>
              </div>
              <button @click="showDetailsModal = false" class="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all">
                <XIcon class="w-5 h-5" />
              </button>
            </div>
            
            <div class="p-8 space-y-8 max-h-[70vh] overflow-y-auto no-scrollbar">
              <!-- Summary Card -->
              <div class="grid grid-cols-2 gap-4 p-8 rounded-[2rem] bg-gray-900 text-white relative overflow-hidden">
                <div class="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                <div>
                  <p class="text-[10px] text-white/40 font-black tracking-widest mb-2">Total Value</p>
                  <p class="text-3xl font-black">₦{{ (selectedOrder.totalAmount || 0).toLocaleString() }}</p>
                </div>
                <div class="text-right">
                  <p class="text-[10px] text-white/40 font-black tracking-widest mb-2">Order Lifecycle</p>
                  <StatusBadge :status="selectedOrder.status" />
                </div>
              </div>

              <!-- Product Breakdown -->
              <div class="flex gap-6 items-start">
                <div class="w-24 h-24 rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                  <img v-if="selectedOrder.product?.images?.[0]" :src="selectedOrder.product.images[0]" class="w-full h-full object-cover" />
                  <Package v-else class="w-full h-full p-6 text-gray-200" />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-[10px] text-blue-600 font-black tracking-[0.2em] mb-2">{{ selectedOrder.product?.category?.name || 'Classified' }}</p>
                  <h4 class="text-xl font-black text-gray-900 tracking-tight mb-2">{{ selectedOrder.product?.name || 'Deleted Inventory Item' }}</h4>
                  <div class="flex items-center gap-3">
                    <span class="text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">Quantity: {{ selectedOrder.quantity }}</span>
                    <span class="text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">Price: ₦{{ selectedOrder.product?.price?.toLocaleString() }}</span>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-50">
                <div class="space-y-4">
                  <p class="text-[10px] text-gray-400 font-black tracking-[0.2em]">Customer Entity</p>
                  <div>
                    <p class="text-sm font-black text-gray-900 leading-none">{{ selectedOrder.buyerName }}</p>
                    <div class="flex flex-col gap-1.5 mt-3">
                      <div class="flex items-center gap-2 text-gray-500">
                        <Phone class="w-3.5 h-3.5" />
                        <span class="text-xs font-bold">{{ selectedOrder.buyerPhone }}</span>
                      </div>
                      <div class="flex items-center gap-2 text-gray-500">
                        <Mail class="w-3.5 h-3.5" />
                        <span class="text-xs font-bold">{{ selectedOrder.buyerEmail }}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="space-y-4">
                  <p class="text-[10px] text-gray-400 font-black tracking-[0.2em]">Affiliate Data</p>
                  <div v-if="selectedOrder.promoter" class="p-4 rounded-2xl bg-green-50/50 border border-green-100">
                    <p class="text-xs font-black text-green-700 leading-none">{{ selectedOrder.promoter?.name || 'Campus Promoter' }}</p>
                    <p class="text-[10px] font-bold text-green-600 mt-2">Earned Commission: ₦{{ selectedOrder.commissionAmount.toLocaleString() }}</p>
                  </div>
                  <div v-else class="p-4 rounded-2xl bg-gray-50 border border-gray-100 border-dashed">
                    <p class="text-[10px] font-bold text-gray-400">Direct Platform Purchase</p>
                  </div>
                </div>
              </div>

              <div v-if="selectedOrder.notes" class="p-6 rounded-[1.5rem] bg-blue-50/30 border border-blue-100 relative overflow-hidden">
                <div class="absolute right-0 top-0 opacity-10">
                  <MessageSquare class="w-20 h-20 -rotate-12 translate-x-4 -translate-y-4" />
                </div>
                <p class="text-[10px] text-blue-600 font-black tracking-[0.2em] mb-2">Customer Instructions</p>
                <p class="text-sm text-blue-900 font-medium">"{{ selectedOrder.notes }}"</p>
              </div>
            </div>

            <div class="p-8 bg-gray-50/80 border-t border-gray-100 flex gap-4">
              <template v-if="selectedOrder.status === 'pending'">
                <button @click="updateStatus(selectedOrder._id, 'confirmed')" class="flex-1 py-4 rounded-2xl bg-black text-white text-xs font-bold hover:bg-gray-800 transition-all">
                  Approve Order
                </button>
                <button @click="updateStatus(selectedOrder._id, 'cancelled')" class="flex-1 py-4 rounded-2xl border border-red-100 bg-white text-red-600 text-xs font-bold hover:bg-red-50 transition-all">
                  Decline Order
                </button>
              </template>
              <button v-else @click="showDetailsModal = false" class="w-full py-4 rounded-2xl border border-gray-200 bg-white text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all">
                Dismiss Details
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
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
  X as XIcon, 
  ClipboardList, 
  Phone, 
  Mail, 
  MessageSquare,
  ArrowRight
} from 'lucide-vue-next'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const { orders, loading, fetchOrders } = useFetchOrders()
const { updateStatus: patchStatus } = useUpdateOrderStatus()
const activeStatus = ref('')
const showDetailsModal = ref(false)
const selectedOrder = ref<any>(null)

const columns = [
  { key: '_id', label: 'Reference' },
  { key: 'product', label: 'Item Details' },
  { key: 'customer', label: 'Buyer' },
  { key: 'amount', label: 'Net Value' },
  { key: 'status', label: 'Lifecycle' },
  { key: 'actions', label: 'Action Hub', class: 'text-right' },
]

const statusFilters = [
  { label: 'All Activity', value: '' },
  { label: 'Pending Approval', value: 'pending' },
  { label: 'Fulfilled', value: 'confirmed' },
  { label: 'Terminated', value: 'cancelled' },
]

const stats = computed(() => [
  { 
    label: 'Cumulative Orders', 
    value: orders.value.length.toString(), 
    icon: ShoppingBag,
    bgColor: 'bg-gray-50/50',
    iconColor: 'text-gray-600'
  },
  { 
    label: 'Awaiting Action', 
    value: orders.value.filter((o: any) => o.status === 'pending').length.toString(), 
    icon: Clock,
    bgColor: 'bg-amber-50/50',
    iconColor: 'text-amber-600'
  },
  { 
    label: 'Success Rate', 
    value: orders.value.length > 0 ? `${Math.round((orders.value.filter((o: any) => o.status === 'confirmed').length / orders.value.length) * 100)}%` : '0%', 
    icon: CheckCircle,
    bgColor: 'bg-green-50/50',
    iconColor: 'text-green-600'
  },
  { 
    label: 'Bounce Rate', 
    value: orders.value.length > 0 ? `${Math.round((orders.value.filter((o: any) => o.status === 'cancelled').length / orders.value.length) * 100)}%` : '0%', 
    icon: XCircle,
    bgColor: 'bg-red-50/50',
    iconColor: 'text-red-600'
  },
])

const { showToast } = useCustomToast()
const { confirm } = useConfirmDialog()

const fetchData = async () => {
  await fetchOrders({ status: activeStatus.value })
}

const updateStatus = async (orderId: string, status: string) => {
  const confirmed = await confirm({
    title: 'Order Intervention',
    message: `Executing status transition to "${status}". This action will trigger automated customer notification.`,
    variant: status === 'cancelled' ? 'danger' : 'info',
    confirmText: `Confirm ${status}`,
    cancelText: 'Abort'
  })

  if (!confirmed) return
  
  try {
    await patchStatus(orderId, status)
    showToast({
      title: 'Lifecycle Updated',
      message: `Order status successfully transitioned to ${status}.`,
      toastType: 'success'
    })
    showDetailsModal.value = false
    fetchData()
  } catch (err) {
    showToast({
      title: 'Transition Failed',
      message: 'Critical error during status update. System remains in current state.',
      toastType: 'error'
    })
  }
}

const viewDetails = (order: any) => {
  selectedOrder.value = order
  showDetailsModal.value = true
}

watch(activeStatus, fetchData)
onMounted(fetchData)

definePageMeta({ layout: 'default' })
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
