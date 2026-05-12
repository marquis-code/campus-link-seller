<template>
  <div class="max-w-6xl mx-auto pt-4 pb-20">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8 px-1">
      <div class="flex items-center gap-4">
        <button @click="$router.back()" class="w-10 h-10 rounded-xl border border-gray-100 bg-white flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all shadow-sm">
          <ArrowLeft class="w-4 h-4" />
        </button>
        <div>
          <h1 class="text-lg font-black text-gray-900 tracking-tight leading-none">Create Listing</h1>
          <p class="text-[9px] text-gray-500 mt-1.5 font-bold uppercase tracking-wide opacity-50">New Catalog Entry</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button 
          type="button" 
          @click="$router.back()"
          class="px-4 py-2 rounded-xl border border-gray-100 text-[10px] font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-tighter"
        >
          Cancel
        </button>
        <button 
          @click="handleSubmit"
          :disabled="submitting || uploading" 
          class="px-6 py-2 rounded-xl bg-black text-white text-[10px] font-black hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center gap-2 uppercase tracking-tighter shadow-lg shadow-gray-200"
        >
          <Loader2 v-if="submitting" class="animate-spin w-3.5 h-3.5" />
          <CheckCircle2 v-else class="w-3.5 h-3.5" />
          Publish Listing
        </button>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Media Section (Left/Top) -->
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm shadow-gray-100/50">
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
                <Image class="w-4 h-4 text-gray-400" />
              </div>
              <div>
                <h3 class="text-sm font-black text-gray-900 tracking-tight leading-none">Product Media</h3>
                <p class="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wide opacity-60">{{ previewImages.length }} / 5 Assets</p>
              </div>
            </div>
          </div>
          
          <div 
            class="relative rounded-xl border-2 border-dashed border-gray-100 bg-gray-50/30 p-6 text-center hover:border-black hover:bg-white transition-all cursor-pointer group min-h-[280px] flex flex-col items-center justify-center"
            @click="previewImages.length === 0 ? $refs.fileInput.click() : null"
          >
            <div v-if="previewImages.length > 0" class="w-full">
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div v-for="(img, idx) in previewImages" :key="idx" class="relative aspect-square rounded-xl overflow-hidden group/img border border-gray-100">
                  <img :src="img" class="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700" />
                  <div class="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button type="button" @click.stop="removeImage(idx)" class="bg-white rounded-lg p-2 text-red-500 hover:bg-red-50 transition-all active:scale-95">
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button 
                  v-if="previewImages.length < 5"
                  type="button" 
                  @click.stop="$refs.fileInput.click()" 
                  class="aspect-square rounded-xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-black hover:text-black transition-all bg-white hover:bg-gray-50"
                >
                  <Plus class="w-6 h-6" />
                  <span class="text-[9px] font-black uppercase">Add</span>
                </button>
              </div>
            </div>
            
            <div v-else class="space-y-4 py-6">
              <div class="w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500 shadow-sm">
                <ImageIcon class="w-7 h-7 text-gray-100" />
              </div>
              <div>
                <p class="text-xs font-black text-gray-900 tracking-tight uppercase">Upload Assets</p>
                <p class="text-[9px] text-gray-400 mt-1 font-bold uppercase tracking-tighter">Drag and drop images</p>
              </div>
            </div>
            
            <input type="file" ref="fileInput" class="hidden" accept="image/*" multiple @change="handleImageUpload" />
            
            <div v-if="uploading" class="absolute inset-0 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center gap-3 rounded-xl z-10">
              <Loader2 class="w-8 h-8 animate-spin text-black" />
              <p class="text-[10px] font-black text-black uppercase tracking-widest">Syncing...</p>
            </div>
          </div>
        </div>

        <div class="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 flex gap-3 items-start">
          <Info class="text-amber-500 shrink-0 mt-0.5" :size="14" />
          <p class="text-[10px] text-amber-900 font-bold leading-relaxed uppercase tracking-tight opacity-70">
            Recommended: Square aspect ratio (1:1). High-quality assets improve conversion.
          </p>
        </div>
      </div>

      <!-- Information Section (Right/Bottom) -->
      <div class="lg:col-span-7 space-y-6">
        <div class="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm shadow-gray-100/50 space-y-8">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
              <FileText class="w-4 h-4 text-gray-400" />
            </div>
            <div>
              <h3 class="text-sm font-black text-gray-900 tracking-tight leading-none">Specifications</h3>
              <p class="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wide opacity-60">Listing attributes</p>
            </div>
          </div>

          <div class="space-y-6">
            <AnimatedInput 
              label="Listing Title"
              v-model="form.name"
              placeholder="e.g. Premium Cotton Hoodie"
              required
              class="!text-sm"
            />

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatedInput 
                label="Retail Price (₦)"
                v-model="form.price"
                type="number"
                placeholder="0.00"
                required
              />
              <AnimatedInput 
                label="Incentive (₦)"
                v-model="form.commissionAmount"
                type="number"
                placeholder="0.00"
                required
              />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectInput 
                label="Classification"
                v-model="form.category"
                :options="categories.map(c => ({ label: c.name, value: c._id }))"
                placeholder="Select category"
                required
              />
              <SelectInput 
                label="Campus"
                v-model="form.campus"
                :options="campuses.map(c => ({ label: c.name, value: c._id }))"
                placeholder="Select campus"
                required
              />
            </div>

            <AnimatedInput 
              label="Narrative"
              v-model="form.description"
              type="textarea"
              placeholder="Describe your product for students and promoters..."
              required
              class="min-h-[140px]"
            />
          </div>
        </div>
      </div>
    </form>
  </div>
</template>


<script setup lang="ts">
import { ArrowLeft, Plus, Trash2, Image as ImageIcon, Loader2, CheckCircle2, FileText, Image, Info } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import SelectInput from '@/components/ui/SelectInput.vue'

const { categories, campuses, fetchCategories, fetchCampuses, addProduct, uploadMultipleImages } = useProducts()
const { showToast } = useCustomToast()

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
  await Promise.all([fetchCategories(), fetchCampuses()])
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
    showToast({ title: 'Upload Failed', message: 'Failed to upload images.', toastType: 'error' })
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
  if (Number(form.commissionAmount) >= Number(form.price)) {
    showToast({ title: 'Invalid Commission', message: 'Commission must be less than the price.', toastType: 'warning' })
    return
  }

  submitting.value = true
  const payload: any = { ...form }
  if (!payload.category) delete payload.category
  
  try {
    await addProduct(payload)
    showToast({ title: 'Success', message: 'Your product is now live on campus!', toastType: 'success' })
    navigateTo('/dashboard/products')
  } catch (err: any) {
    showToast({ title: 'Error', message: err.data?.message || 'Failed to add product', toastType: 'error' })
  } finally {
    submitting.value = false
  }
}

definePageMeta({ layout: 'default' })
</script>
