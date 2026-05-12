<template>
  <div class="space-y-8 max-w-6xl mx-auto pb-20">
    <!-- Header -->
    <div class="flex items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <button @click="$router.back()" class="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-all">
          <ArrowLeft class="w-5 h-5" />
        </button>
        <div>
          <h1 class="text-2xl font-black text-gray-900 tracking-tight">Product Details</h1>
          <p class="text-sm text-gray-500 mt-1 font-medium">Viewing information for {{ product?.name || 'Product' }}</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <NuxtLink :to="`/dashboard/products/edit/${productId}`" class="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all flex items-center gap-2">
          <Pencil class="w-4 h-4" />
          Edit Product
        </NuxtLink>
        <button @click="handleDelete" :disabled="deleting" class="px-5 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-bold hover:bg-red-100 transition-all flex items-center gap-2">
          <Loader2 v-if="deleting" class="animate-spin w-4 h-4" />
          <Trash2 v-else class="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>

    <div v-if="fetching" class="flex flex-col items-center justify-center py-24">
      <Loader2 class="w-12 h-12 animate-spin text-black mb-4" />
      <p class="text-sm font-bold text-gray-400">Loading product details...</p>
    </div>

    <div v-else-if="!product" class="text-center py-24">
      <Package class="w-20 h-20 text-gray-200 mx-auto mb-6 border border-gray-100 rounded-3xl flex items-center justify-center p-5" />
      <h2 class="text-2xl font-black text-gray-900 tracking-tight">Product Not Found</h2>
      <p class="text-gray-500 mt-2 font-medium">The product you are looking for does not exist or has been deleted.</p>
      <NuxtLink to="/dashboard/products" class="mt-8 inline-flex px-8 py-3 bg-black text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all">
        Back to Products
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Left Column: Images -->
      <div class="lg:col-span-5 space-y-6">
        <div class="aspect-square rounded-3xl overflow-hidden bg-white border border-gray-100">
          <img v-if="activeImage" :src="activeImage" class="w-full h-full object-cover" />
          <div v-else class="w-full h-full flex items-center justify-center bg-gray-50">
            <ImageIcon class="w-16 h-16 text-gray-200" />
          </div>
        </div>
        <div v-if="product.images?.length > 1" class="grid grid-cols-4 gap-3">
          <button 
            v-for="(img, idx) in product.images" 
            :key="idx" 
            @click="activeImage = img"
            class="aspect-square rounded-2xl overflow-hidden border-2 transition-all"
            :class="activeImage === img ? 'border-black' : 'border-transparent hover:border-gray-200'"
          >
            <img :src="img" class="w-full h-full object-cover" />
          </button>
        </div>

        <div class="bg-white rounded-3xl border border-gray-200 p-8">
          <h3 class="text-sm font-bold text-gray-900 mb-6 tracking-tight">Quick Statistics</h3>
          <div class="grid grid-cols-2 gap-6">
            <div class="p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
              <p class="text-[10px] tracking-widest text-blue-600 font-black mb-1">Total Sales</p>
              <p class="text-2xl font-black text-blue-900">{{ product.totalSales || 0 }}</p>
            </div>
            <div class="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
              <p class="text-[10px] tracking-widest text-purple-600 font-black mb-1">Status</p>
              <div class="mt-1">
                <StatusBadge :status="product.status" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Details -->
      <div class="lg:col-span-7 space-y-8">
        <div class="bg-white rounded-3xl border border-gray-200 p-10">
          <div class="flex items-center justify-between mb-8">
            <span class="px-4 py-1.5 rounded-full bg-gray-100 text-xs font-bold text-gray-600 tracking-wide">
              {{ product.category?.name || 'Uncategorized' }}
            </span>
            <span class="text-xs font-bold text-gray-400">Listed {{ formatDate(product.createdAt) }}</span>
          </div>

          <h2 class="text-4xl font-black text-gray-900 mb-6 tracking-tight">{{ product.name }}</h2>
          <p class="text-gray-600 leading-relaxed text-lg mb-10 font-medium">{{ product.description }}</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 rounded-3xl bg-gray-50 border border-gray-100">
            <div>
              <p class="text-xs text-gray-400 font-black tracking-widest mb-2">Retail Price</p>
              <p class="text-4xl font-black text-gray-900">₦{{ (product.price || 0).toLocaleString() }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-black tracking-widest mb-2">Promoter Payout</p>
              <p class="text-4xl font-black text-green-600">₦{{ (product.commissionAmount || 0).toLocaleString() }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-gray-200 p-10">
          <h3 class="text-lg font-black text-gray-900 mb-8 flex items-center gap-3 tracking-tight">
            <MapPin class="w-6 h-6 text-gray-400" />
            Inventory Location
          </h3>
          <div class="flex items-center gap-6 p-6 rounded-2xl border border-gray-100 bg-gray-50/50 transition-colors">
            <div class="w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-2xl">
              🏫
            </div>
            <div>
              <p class="text-lg font-black text-gray-900 tracking-tight">{{ product.campus?.name || 'Global' }}</p>
              <p class="text-sm text-gray-500 font-medium">Available to students and promoters at this institution.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, Pencil, Trash2, Loader2, Package, Image as ImageIcon, MapPin } from 'lucide-vue-next'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const route = useRoute()
const router = useRouter()
const productId = route.params.id as string

const { fetchProduct, deleteProduct: removeProduct } = useProducts()
const { confirm } = useConfirmDialog()
const { showToast } = useCustomToast()

const fetching = ref(true)
const deleting = ref(false)
const product = ref<any>(null)
const activeImage = ref('')

onMounted(async () => {
  try {
    const res: any = await fetchProduct(productId)
    if (res) {
      product.value = res
      activeImage.value = res.images?.[0] || ''
    }
  } catch (err) {
    console.error(err)
  } finally {
    fetching.value = false
  }
})

const formatDate = (date: string) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
}

const handleDelete = async () => {
  const confirmed = await confirm({
    title: 'Delete Product?',
    message: 'This will permanently remove the product from your store. This action cannot be undone.',
    variant: 'danger',
    confirmText: 'Yes, Delete'
  })

  if (confirmed) {
    deleting.value = true
    try {
      await removeProduct(productId)
      showToast({ title: 'Deleted', message: 'Product removed successfully', toastType: 'success' })
      router.push('/dashboard/products')
    } catch (err) {
      showToast({ title: 'Error', message: 'Failed to delete product', toastType: 'error' })
    } finally {
      deleting.value = false
    }
  }
}

definePageMeta({ layout: 'default' })
</script>
