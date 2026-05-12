<template>
  <div class="max-w-6xl mx-auto space-y-6 pt-4 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 px-1">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <Package class="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 class="text-lg font-black text-gray-900 tracking-tight leading-none">Inventory</h1>
          <p class="text-[9px] text-gray-500 mt-1.5 font-bold uppercase tracking-wide opacity-50">Catalog Management</p>
        </div>
      </div>
      
      <div class="flex items-center gap-3">
        <div class="flex items-center bg-white rounded-xl border border-gray-100 p-1 shadow-sm">
          <button 
            @click="viewType = 'table'" 
            class="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            :class="viewType === 'table' ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'"
          >
            <List class="w-4 h-4" />
          </button>
          <button 
            @click="viewType = 'grid'" 
            class="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            :class="viewType === 'grid' ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'"
          >
            <LayoutGrid class="w-4 h-4" />
          </button>
        </div>

        <NuxtLink to="/dashboard/products/new" class="px-5 py-2.5 rounded-xl bg-black text-white text-[10px] font-black hover:bg-gray-800 transition-all flex items-center gap-2 uppercase tracking-widest shadow-lg shadow-gray-200">
          <Plus class="w-3.5 h-3.5" />
          Add Listing
        </NuxtLink>
      </div>
    </div>

    <!-- Data Views -->
    <template v-if="!loading">
      <div v-if="products.length === 0" class="py-16 flex flex-col items-center text-center">
        <div class="w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 border border-gray-100">
          <Package class="w-10 h-10 text-gray-200" />
        </div>
        <h3 class="text-xl font-black text-gray-900 tracking-tight mb-2">Inventory Empty</h3>
        <p class="text-xs text-gray-400 max-w-xs mb-8 font-bold uppercase tracking-wide opacity-60">Initialize your catalog today</p>
        <NuxtLink to="/dashboard/products/new" class="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all">
          <Plus class="w-4 h-4" />
          Create Listing
        </NuxtLink>
      </div>

      <template v-else>
        <!-- Table View -->
        <div v-if="viewType === 'table'" class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <DataTable 
            :columns="productColumns" 
            :data="products" 
            compact
          >
            <template #product="{ item }">
              <div class="flex items-center gap-3 py-1">
                <div class="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 shrink-0 flex items-center justify-center border border-gray-100">
                  <img v-if="item.images?.length" :src="item.images[0]" class="w-full h-full object-cover" />
                  <ImageIcon v-else class="w-5 h-5 text-gray-200" />
                </div>
                <div class="min-w-0">
                  <span class="text-xs font-black text-gray-900 block truncate max-w-[200px] tracking-tight leading-none">{{ item.name }}</span>
                  <span class="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-tight">{{ item.category?.name || item.category || 'Classified' }}</span>
                </div>
              </div>
            </template>

            <template #price="{ item }">
              <span class="text-xs font-black text-gray-900">₦{{ (item.price || 0).toLocaleString() }}</span>
            </template>

            <template #earnings="{ item }">
              <span class="text-[10px] font-black text-emerald-600">₦{{ (item.commissionAmount || 0).toLocaleString() }}</span>
            </template>

            <template #totalSales="{ item }">
              <div class="flex flex-col">
                <span class="text-xs font-black text-gray-900">{{ item.totalSales || 0 }}</span>
                <span class="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Units</span>
              </div>
            </template>

            <template #status="{ item }">
              <StatusBadge :status="item.status" />
            </template>

            <template #actions="{ item }">
              <div class="flex items-center gap-1.5 justify-end pr-1">
                <button @click="inspectItem(item)" class="w-8 h-8 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all" title="Inspect Item">
                  <Eye class="w-4 h-4" />
                </button>
                <NuxtLink :to="`/dashboard/products/edit/${item._id}`" class="w-8 h-8 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all" title="Modify Details">
                  <Pencil class="w-3.5 h-3.5" />
                </NuxtLink>
                <button @click="deleteProduct(item._id)" :disabled="deletingId === item._id" class="w-8 h-8 rounded-lg border border-red-50 bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50" title="Purge Item">
                  <Loader2 v-if="deletingId === item._id" class="animate-spin w-3.5 h-3.5" />
                  <Trash2 v-else class="w-4 h-4" />
                </button>
              </div>
            </template>
          </DataTable>
        </div>

        <!-- Grid View -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-1">
          <div v-for="p in products" :key="p._id" class="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:shadow-gray-100 transition-all duration-500 flex flex-col h-full shadow-sm">
            <div class="aspect-[1/1] relative overflow-hidden bg-gray-50">
              <img v-if="p.images?.length" :src="p.images[0]" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div v-else class="w-full h-full flex items-center justify-center bg-gray-50">
                <Package class="w-10 h-10 text-gray-100" />
              </div>
              
              <!-- Floating Actions -->
              <div class="absolute top-3 right-3 flex flex-col gap-1.5 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                <button @click="inspectItem(p)" class="w-9 h-9 bg-white/90 backdrop-blur-md rounded-lg flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition-all shadow-sm">
                  <Eye class="w-4 h-4" />
                </button>
                <NuxtLink :to="`/dashboard/products/edit/${p._id}`" class="w-9 h-9 bg-white/90 backdrop-blur-md rounded-lg flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition-all shadow-sm">
                  <Pencil class="w-3.5 h-3.5" />
                </NuxtLink>
                <button @click="deleteProduct(p._id)" :disabled="deletingId === p._id" class="w-9 h-9 bg-white/90 backdrop-blur-md rounded-lg flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all shadow-sm">
                  <Loader2 v-if="deletingId === p._id" class="animate-spin w-4 h-4" />
                  <Trash2 v-else class="w-4 h-4" />
                </button>
              </div>

              <!-- Floating Price Badge -->
              <div class="absolute bottom-3 left-3">
                <div class="bg-black text-white px-3 py-1.5 rounded-lg text-[10px] font-black border border-white/10 shadow-lg">
                  ₦{{ (p.price || 0).toLocaleString() }}
                </div>
              </div>
            </div>

            <div class="p-4 flex-1 flex flex-col">
              <div class="flex items-center justify-between mb-2">
                <span class="text-[9px] font-black text-blue-600 uppercase tracking-wide">{{ p.category?.name || p.category || 'General' }}</span>
                <StatusBadge :status="p.status" />
              </div>
              <h3 class="text-xs font-black text-gray-900 truncate tracking-tight mb-4">{{ p.name }}</h3>
              
              <div class="mt-auto grid grid-cols-2 gap-3 pt-3 border-t border-gray-50">
                <div>
                  <p class="text-[8px] text-gray-400 font-bold mb-0.5 uppercase tracking-tighter">Incentive</p>
                  <p class="text-[11px] font-black text-gray-900">₦{{ (p.commissionAmount || 0).toLocaleString() }}</p>
                </div>
                <div class="text-right">
                  <p class="text-[8px] text-gray-400 font-bold mb-0.5 uppercase tracking-tighter">Units</p>
                  <p class="text-[11px] font-black text-gray-900">{{ p.totalSales || 0 }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>

    <!-- Product Inspection SideDrawer -->
    <SideDrawer 
      :is-open="showInspectDrawer" 
      title="Product Details"
      subtitle="Inventory Inspection"
      :icon="Package"
      size="md"
      @close="showInspectDrawer = false"
    >
      <div v-if="selectedProduct" class="space-y-6">
        <!-- Main Media -->
        <div class="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
          <img v-if="selectedProduct.images?.length" :src="selectedProduct.images[0]" class="w-full h-full object-cover" />
          <div v-else class="w-full h-full flex items-center justify-center">
            <Package class="w-16 h-16 text-gray-100" />
          </div>
        </div>

        <!-- Meta Grid -->
        <div class="grid grid-cols-2 gap-4">
          <div class="p-4 rounded-xl bg-gray-900 text-white shadow-lg shadow-gray-100/50">
            <p class="text-[9px] text-white/40 font-black uppercase tracking-widest mb-1">Retail Price</p>
            <p class="text-lg font-black tracking-tight">₦{{ (selectedProduct.price || 0).toLocaleString() }}</p>
          </div>
          <div class="p-4 rounded-xl border border-gray-100 shadow-sm">
            <p class="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Status</p>
            <StatusBadge :status="selectedProduct.status" />
          </div>
        </div>

        <!-- Info Breakdown -->
        <div class="space-y-4">
          <div>
            <p class="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2">Identification</p>
            <div class="p-4 rounded-xl bg-gray-50/50 border border-gray-100">
              <p class="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1">{{ selectedProduct.category?.name || 'Classified' }}</p>
              <h4 class="text-base font-black text-gray-900 tracking-tight">{{ selectedProduct.name }}</h4>
            </div>
          </div>

          <div>
            <p class="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2">Performance Data</p>
            <div class="grid grid-cols-2 gap-4">
              <div class="p-4 rounded-xl border border-gray-100">
                <p class="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">Promoter Payout</p>
                <p class="text-sm font-black">₦{{ (selectedProduct.commissionAmount || 0).toLocaleString() }}</p>
              </div>
              <div class="p-4 rounded-xl border border-gray-100">
                <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Units Sold</p>
                <p class="text-sm font-black">{{ selectedProduct.totalSales || 0 }}</p>
              </div>
            </div>
          </div>

          <div>
            <p class="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2">Narrative</p>
            <div class="p-4 rounded-xl bg-blue-50/30 border border-blue-100">
              <p class="text-xs text-blue-900 font-medium leading-relaxed italic">"{{ selectedProduct.description }}"</p>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex gap-3">
          <NuxtLink 
            :to="`/dashboard/products/edit/${selectedProduct?._id}`"
            class="flex-1 py-3 rounded-xl bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
          >
            <Pencil class="w-3.5 h-3.5" />
            Edit
          </NuxtLink>
          <button 
            @click="deleteProduct(selectedProduct?._id)"
            class="flex-1 py-3 rounded-xl border border-red-100 bg-white text-red-600 text-[10px] font-black uppercase tracking-widest hover:bg-red-50 transition-all"
          >
            Delete
          </button>
        </div>
      </template>
    </SideDrawer>
  </div>
</template>

<script setup lang="ts">
import { Plus, Image as ImageIcon, Loader2, Trash2, Eye, Pencil, List, LayoutGrid, Package, Search } from 'lucide-vue-next'
import DataTable from '@/components/ui/DataTable.vue'
import SideDrawer from '@/components/ui/SideDrawer.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { useFetchMyProducts } from '@/composables/modules/products/useFetchMyProducts'
import { useDeleteProduct } from '@/composables/modules/products/useDeleteProduct'

const { products, loading, fetchMyProducts } = useFetchMyProducts()
const { deleteProduct: removeProduct } = useDeleteProduct()

const viewType = ref('table')
const deletingId = ref<string | null>(null)
const showInspectDrawer = ref(false)
const selectedProduct = ref<any>(null)

const productColumns = [
  { key: 'product', label: 'Identity' },
  { key: 'price', label: 'Price (₦)' },
  { key: 'earnings', label: 'Payout' },
  { key: 'totalSales', label: 'Performance' },
  { key: 'status', label: 'Visibility' },
  { key: 'actions', label: '', class: 'text-right' },
]

const { showToast } = useCustomToast()
const { confirm } = useConfirmDialog()

const fetchData = async () => {
  await fetchMyProducts()
}

const inspectItem = (product: any) => {
  selectedProduct.value = product
  showInspectDrawer.value = true
}

const deleteProduct = async (id: string) => {
  const confirmed = await confirm({
    title: 'Purge Inventory Item',
    message: 'Are you certain you wish to permanently decommission this product? This action is irreversible.',
    variant: 'danger',
    confirmText: 'Execute Deletion',
    cancelText: 'Keep Item'
  })

  if (confirmed) {
    deletingId.value = id;
    try { 
      await removeProduct(id)
      showToast({ title: 'System Updated', message: 'Inventory item has been purged successfully.', toastType: 'success' })
      if (showInspectDrawer.value && selectedProduct.value?._id === id) {
        showInspectDrawer.value = false
      }
      fetchData() 
    } catch (e) { 
      showToast({ title: 'Critical Error', message: 'Purge sequence failed.', toastType: 'error' })
    } finally {
      deletingId.value = null;
    }
  }
}

onMounted(fetchData)

definePageMeta({ layout: 'default' })
</script>
