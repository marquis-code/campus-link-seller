<template>
  <div class="max-w-6xl mx-auto space-y-10 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-black flex items-center justify-center">
          <Package class="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 class="text-xl font-black text-gray-900">Inventory</h1>
          <p class="text-sm text-gray-500 mt-1 font-medium">Manage your product offerings and stock availability.</p>
        </div>
      </div>
      
      <div class="flex items-center gap-4">
        <div class="flex items-center bg-white rounded-2xl border border-gray-100 p-1.5">
          <button 
            @click="viewType = 'table'" 
            class="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
            :class="viewType === 'table' ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'"
            title="List View"
          >
            <List class="w-5 h-5" />
          </button>
          <button 
            @click="viewType = 'grid'" 
            class="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
            :class="viewType === 'grid' ? 'bg-black text-white' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'"
            title="Grid View"
          >
            <LayoutGrid class="w-5 h-5" />
          </button>
        </div>

        <NuxtLink to="/dashboard/products/new" class="px-7 py-3.5 rounded-2xl bg-black text-white text-xs font-black hover:bg-gray-800 transition-all flex items-center gap-3">
          <Plus class="w-4 h-4" />
          Add Listing
        </NuxtLink>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div v-for="i in 8" :key="i" class="bg-white rounded-[2rem] border border-gray-100 p-6 space-y-6 animate-pulse">
        <div class="aspect-square bg-gray-50 rounded-2xl"></div>
        <div class="space-y-3">
          <div class="h-4 bg-gray-50 rounded w-3/4"></div>
          <div class="h-3 bg-gray-50 rounded w-1/2"></div>
        </div>
      </div>
    </div>

    <!-- Empty -->
    <div v-else-if="products.length === 0" class="py-20 flex flex-col items-center text-center">
      <div class="w-24 h-24 rounded-[2rem] bg-gray-50 flex items-center justify-center mb-8 border border-gray-100 relative">
        <Package class="w-10 h-10 text-gray-200" />
        <div class="absolute -right-2 -bottom-2 w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-300">
          <Search class="w-4 h-4" />
        </div>
      </div>
      <h3 class="text-2xl font-black text-gray-900 tracking-tight mb-3">Inventory Empty</h3>
      <p class="text-sm text-gray-500 max-w-sm mb-10 font-medium leading-relaxed">"A store with no stock is like a campus without students. Initialize your catalog today."</p>
      <NuxtLink to="/dashboard/products/new" class="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-black text-white text-xs font-black hover:bg-gray-800 transition-all shadow-xl shadow-black/5">
        <Plus class="w-5 h-5" />
        Create Listing
      </NuxtLink>
    </div>

    <!-- Data Views -->
    <template v-else>
      <!-- Table View -->
      <div v-if="viewType === 'table'" class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
        <DataTable 
          :columns="productColumns" 
          :data="products" 
          :loading="loading"
        >
          <template #product="{ item }">
            <div class="flex items-center gap-4 py-2">
              <div class="w-14 h-14 rounded-2xl overflow-hidden bg-gray-50 shrink-0 flex items-center justify-center border border-gray-100">
                <img v-if="item.images?.length" :src="item.images[0]" class="w-full h-full object-cover" />
                <ImageIcon v-else class="w-6 h-6 text-gray-200" />
              </div>
              <div class="min-w-0">
                <span class="text-sm font-black text-gray-900 block truncate max-w-[250px] tracking-tight">{{ item.name }}</span>
                <span class="text-[10px] font-bold text-gray-400">{{ item.category?.name || item.category || 'Classified' }}</span>
              </div>
            </div>
          </template>

          <template #price="{ item }">
            <span class="text-sm font-black text-gray-900">₦{{ (item.price || 0).toLocaleString() }}</span>
          </template>

          <template #earnings="{ item }">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-green-500"></div>
              <span class="text-sm font-bold text-gray-700">₦{{ (item.commissionAmount || 0).toLocaleString() }}</span>
            </div>
          </template>

          <template #totalSales="{ item }">
            <div class="flex flex-col">
              <span class="text-sm font-black text-gray-900">{{ item.totalSales || 0 }}</span>
              <span class="text-[9px] font-bold text-gray-400">Conversions</span>
            </div>
          </template>

          <template #status="{ item }">
            <StatusBadge :status="item.status" />
          </template>

          <template #actions="{ item }">
            <div class="flex items-center gap-2 justify-end pr-2">
              <NuxtLink :to="`/dashboard/products/${item._id}`" class="w-10 h-10 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all" title="Inspect Item">
                <Eye class="w-5 h-5" />
              </NuxtLink>
              <NuxtLink :to="`/dashboard/products/edit/${item._id}`" class="w-10 h-10 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all" title="Modify Details">
                <Pencil class="w-4 h-4" />
              </NuxtLink>
              <button @click="deleteProduct(item._id)" :disabled="deletingId === item._id" class="w-10 h-10 rounded-xl border border-red-50 bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50" title="Purge Item">
                <Loader2 v-if="deletingId === item._id" class="animate-spin w-5 h-5" />
                <Trash2 v-else class="w-5 h-5" />
              </button>
            </div>
          </template>
        </DataTable>
      </div>

      <!-- Grid View -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div v-for="p in products" :key="p._id" class="group bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden hover:bg-gray-50 transition-all duration-500 flex flex-col h-full">
          <div class="aspect-[1/1] relative overflow-hidden bg-gray-50">
            <img v-if="p.images?.length" :src="p.images[0]" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div v-else class="w-full h-full flex items-center justify-center bg-gray-50">
              <Package class="w-12 h-12 text-gray-100" />
            </div>
            
            <!-- Floating Actions -->
            <div class="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
              <NuxtLink :to="`/dashboard/products/${p._id}`" class="w-11 h-11 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition-all" title="Quick Inspect">
                <Eye class="w-5 h-5" />
              </NuxtLink>
              <NuxtLink :to="`/dashboard/products/edit/${p._id}`" class="w-11 h-11 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition-all" title="Edit Listing">
                <Pencil class="w-4 h-4" />
              </NuxtLink>
              <button @click="deleteProduct(p._id)" :disabled="deletingId === p._id" class="w-11 h-11 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50" title="Delete Permanent">
                <Loader2 v-if="deletingId === p._id" class="animate-spin w-5 h-5" />
                <Trash2 v-else class="w-5 h-5" />
              </button>
            </div>

            <!-- Floating Price Badge -->
            <div class="absolute bottom-4 left-4">
              <div class="bg-black text-white px-4 py-2 rounded-xl text-sm font-black border border-white/10">
                ₦{{ (p.price || 0).toLocaleString() }}
              </div>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[10px] font-black text-blue-600">{{ p.category?.name || p.category || 'General' }}</span>
              <StatusBadge :status="p.status" />
            </div>
            <h3 class="text-base font-black text-gray-900 truncate tracking-tight mb-6">{{ p.name }}</h3>
            
            <div class="mt-auto grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
              <div>
                <p class="text-[9px] text-gray-400 font-bold mb-1">Commission</p>
                <p class="text-sm font-black text-gray-900 leading-none">₦{{ (p.commissionAmount || 0).toLocaleString() }}</p>
              </div>
              <div class="text-right">
                <p class="text-[9px] text-gray-400 font-bold mb-1">Conversions</p>
                <p class="text-sm font-black text-gray-900 leading-none">{{ p.totalSales || 0 }} Units</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { Plus, Image as ImageIcon, Loader2, Trash2, Eye, Pencil, List, LayoutGrid, Package, Search } from 'lucide-vue-next'
import DataTable from '@/components/ui/DataTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const { products, loading, fetchMyProducts } = useFetchMyProducts()
const { deleteProduct: removeProduct } = useDeleteProduct()

const viewType = ref('table')
const deletingId = ref<string | null>(null)

const productColumns = [
  { key: 'product', label: 'Identity' },
  { key: 'price', label: 'Price (₦)' },
  { key: 'earnings', label: 'Payout' },
  { key: 'totalSales', label: 'Performance' },
  { key: 'status', label: 'Visibility' },
  { key: 'actions', label: 'Management Hub', class: 'text-right' },
]

const { showToast } = useCustomToast()
const { confirm } = useConfirmDialog()

const fetchData = async () => {
  await fetchMyProducts()
}

const deleteProduct = async (id: string) => {
  const confirmed = await confirm({
    title: 'Purge Inventory Item',
    message: 'Are you certain you wish to permanently decommission this product? This action is irreversible and will remove it from all promoter feeds.',
    variant: 'danger',
    confirmText: 'Execute Deletion',
    cancelText: 'Keep Item'
  })

  if (confirmed) {
    deletingId.value = id;
    try { 
      await removeProduct(id)
      showToast({ title: 'System Updated', message: 'Inventory item has been purged successfully.', toastType: 'success' })
      fetchData() 
    } catch (e) { 
      showToast({ title: 'Critical Error', message: 'Purge sequence failed. Product remains active.', toastType: 'error' })
    } finally {
      deletingId.value = null;
    }
  }
}

onMounted(fetchData)

definePageMeta({ layout: 'default' })
</script>
