<template>
  <div class="max-w-4xl mx-auto pb-20">
    <!-- Header -->
    <div class="flex items-center justify-between mb-12">
      <div class="flex items-center gap-5">
        <button @click="$router.back()" class="w-12 h-12 rounded-2xl border border-gray-100 bg-white flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all">
          <ArrowLeft class="w-5 h-5" />
        </button>
        <div>
          <h1 class="text-xl font-black text-gray-900">Modify Listing</h1>
          <p class="text-sm text-gray-500 mt-1 font-medium">Update your product listing details for promoters and customers.</p>
        </div>
      </div>
      <button 
        @click="handleDelete"
        class="w-12 h-12 rounded-2xl border border-red-50 bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-600 hover:text-white transition-all"
        title="Purge Listing"
      >
        <Trash2 class="w-5 h-5" />
      </button>
    </div>

    <div v-if="fetching" class="flex flex-col items-center justify-center py-32">
      <Loader2 class="w-16 h-16 animate-spin text-black mb-6" />
      <p class="text-sm font-black text-gray-400 tracking-tight">Retrieving Listing Data...</p>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="space-y-10">
      <!-- Media Section -->
      <div class="bg-white rounded-[2.5rem] border border-gray-100 p-10">
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
              <Image class="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <h3 class="text-lg font-black text-gray-900 tracking-tight">Product Media</h3>
              <p class="text-xs font-bold text-gray-400 mt-0.5">High-quality assets improve conversion</p>
            </div>
          </div>
          <span class="px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-black text-gray-400">
            {{ previewImages.length }} / 5 Assets
          </span>
        </div>
        
        <div 
          class="relative rounded-[2rem] border-2 border-dashed border-gray-100 bg-gray-50/30 p-10 text-center hover:border-black hover:bg-white transition-all cursor-pointer group"
          :class="previewImages.length > 0 ? '' : 'aspect-square flex flex-col items-center justify-center'"
          @click="previewImages.length === 0 ? $refs.fileInput.click() : null"
        >
          <div v-if="previewImages.length > 0" class="w-full">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-4">
              <div v-for="(img, idx) in previewImages" :key="idx" class="relative aspect-square rounded-2xl overflow-hidden group/img border border-gray-100">
                <img :src="img" class="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700" />
                <div class="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <button type="button" @click.stop="removeImage(idx)" class="bg-white rounded-xl p-3 text-red-500 hover:bg-red-50 transition-all active:scale-95">
                    <Trash2 class="w-5 h-5" />
                  </button>
                </div>
              </div>
              <button 
                v-if="previewImages.length < 5"
                type="button" 
                @click.stop="$refs.fileInput.click()" 
                class="aspect-square rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center gap-3 text-gray-400 hover:border-black hover:text-black transition-all bg-white hover:bg-gray-50"
              >
                <Plus class="w-8 h-8" />
                <span class="text-[10px] font-black">Add Asset</span>
              </button>
            </div>
          </div>
          
          <div v-else class="space-y-6 py-10">
            <div class="w-24 h-24 rounded-[2rem] bg-white border border-gray-100 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500 shadow-sm">
              <ImageIcon class="w-10 h-10 text-gray-200" />
            </div>
            <div>
              <p class="text-base font-black text-gray-900 tracking-tight">Upload Media Assets</p>
              <p class="text-xs text-gray-400 mt-2 font-medium">Drag and drop or select files to begin</p>
            </div>
            <p class="text-[10px] text-gray-300 font-bold">Recommended: 1080x1080px (Max 5MB)</p>
          </div>
          
          <input type="file" ref="fileInput" class="hidden" accept="image/*" multiple @change="handleImageUpload" />
          
          <div v-if="uploading" class="absolute inset-0 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center gap-4 rounded-[2rem] z-10">
            <Loader2 class="w-12 h-12 animate-spin text-black" />
            <p class="text-sm font-black text-black tracking-tight">Synchronizing Assets...</p>
          </div>
        </div>
      </div>

      <!-- Information Section -->
      <div class="bg-white rounded-[2.5rem] border border-gray-100 p-10 space-y-10">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
            <FileText class="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <h3 class="text-lg font-black text-gray-900 tracking-tight">Listing Specification</h3>
            <p class="text-xs font-bold text-gray-400 mt-0.5">Core product details and attributes</p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-10">
          <AnimatedInput 
            label="Product Title"
            v-model="form.name"
            placeholder="e.g. Premium Cotton Hoodie"
            required
          />

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedInput 
              label="Retail Price (₦)"
              v-model="form.price"
              type="number"
              placeholder="0.00"
              required
            />
            <AnimatedInput 
              label="Promoter Incentive (₦)"
              v-model="form.commissionAmount"
              type="number"
              placeholder="0.00"
              required
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SelectInput 
              label="Classification"
              v-model="form.category"
              :options="categories.map(c => ({ label: c.name, value: c._id }))"
              placeholder="Select category"
              required
            />
            <SelectInput 
              label="Target Institution"
              v-model="form.campus"
              :options="campuses.map(c => ({ label: c.name, value: c._id }))"
              placeholder="Select campus"
              required
            />
          </div>

          <AnimatedInput 
            label="Product Narrative"
            v-model="form.description"
            type="textarea"
            placeholder="Provide a compelling description for students and promoters..."
            required
            class="min-h-[180px]"
          />
        </div>
      </div>

      <!-- Submission Hub -->
      <div class="flex flex-col sm:flex-row items-center gap-5 pt-4">
        <button 
          type="button" 
          @click="$router.back()"
          class="w-full sm:flex-1 py-5 rounded-3xl border border-gray-100 text-sm font-black text-gray-400 hover:bg-gray-50 transition-all"
        >
          Abort Changes
        </button>
        <button 
          type="submit" 
          :disabled="submitting || uploading" 
          class="w-full sm:flex-[2] py-5 rounded-3xl bg-black text-white text-sm font-black hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
        >
          <Loader2 v-if="submitting" class="animate-spin w-6 h-6" />
          <template v-else>
            <Save class="w-6 h-6" />
            Commit Changes
          </template>
        </button>
      </div>
    </form>
  </div>
</template>


<script setup lang="ts">
import { ArrowLeft, Plus, Trash2, Image as ImageIcon, Loader2, Save, FileText, Image } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import SelectInput from '@/components/ui/SelectInput.vue'

const route = useRoute()
const router = useRouter()
const productId = route.params.id as string

const { categories, campuses, fetchCategories, fetchCampuses, updateProduct, uploadMultipleImages, fetchProduct, deleteProduct } = useProducts()
const { showToast } = useCustomToast()
const { confirm } = useConfirmDialog()

const fetching = ref(true)
const uploading = ref(false)
const submitting = ref(false)
const previewImages = ref<string[]>([])
const fileInput = ref(null)

const form = reactive({
  name: '',
  price: 0,
  commissionAmount: 0,
  description: '',
  category: '',
  campus: '',
  images: [] as string[]
})

onMounted(async () => {
  fetching.value = true
  try {
    await Promise.all([fetchCategories(), fetchCampuses()])
    const product: any = await fetchProduct(productId)
    if (product) {
      form.name = product.name
      form.price = product.price
      form.commissionAmount = product.commissionAmount
      form.description = product.description
      form.category = product.category?._id || product.category
      form.campus = product.campus?._id || product.campus
      form.images = product.images || []
      previewImages.value = [...form.images]
    }
  } catch (err) {
    showToast({ title: 'Error', message: 'Failed to load product details', toastType: 'error' })
    router.push('/dashboard/products')
  } finally {
    fetching.value = false
  }
})

const handleImageUpload = async (event: any) => {
  const files = Array.from(event.target.files) as File[]
  if (!files.length) return
  if (previewImages.value.length + files.length > 5) {
    showToast({ title: 'Limit Exceeded', message: 'You can only upload up to 5 images.', toastType: 'warning' })
    return
  }

  uploading.value = true
  try {
    const data: any = await uploadMultipleImages(files)
    if (Array.isArray(data)) {
      const urls = data.map((d: any) => d.url)
      form.images = [...form.images, ...urls]
      previewImages.value = [...previewImages.value, ...urls]
      showToast({ title: 'Success', message: 'Images uploaded successfully', toastType: 'success' })
    }
  } catch (err) {
    showToast({ title: 'Upload Failed', message: 'Failed to upload images', toastType: 'error' })
  } finally {
    uploading.value = false
    if (event.target) event.target.value = ''
  }
}

const removeImage = (index: number) => {
  previewImages.value.splice(index, 1)
  form.images.splice(index, 1)
}

const handleSubmit = async () => {
  if (!form.name || !form.price || !form.description || !form.campus) {
    showToast({ title: 'Missing Fields', message: 'Please fill in all required fields.', toastType: 'warning' })
    return
  }
  if (form.images.length === 0) {
    showToast({ title: 'Missing Image', message: 'Please upload at least one product image.', toastType: 'warning' })
    return
  }
  
  submitting.value = true
  try {
    await updateProduct(productId, form)
    showToast({ title: 'Updated', message: 'Product changes saved successfully!', toastType: 'success' })
    router.push('/dashboard/products')
  } catch (err: any) {
    showToast({ title: 'Save Failed', message: err.data?.message || 'Failed to update product', toastType: 'error' })
  } finally {
    submitting.value = false
  }
}

const handleDelete = async () => {
  const confirmed = await confirm({
    title: 'Delete Product?',
    message: 'This will permanently remove the product from your store. This cannot be undone.',
    variant: 'danger',
    confirmText: 'Yes, Delete'
  })

  if (confirmed) {
    try {
      await deleteProduct(productId)
      showToast({ title: 'Deleted', message: 'Product removed successfully', toastType: 'success' })
      router.push('/dashboard/products')
    } catch (err) {
      showToast({ title: 'Error', message: 'Failed to delete product', toastType: 'error' })
    }
  }
}

definePageMeta({ layout: 'default' })
</script>
