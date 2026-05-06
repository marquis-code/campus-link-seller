<template>
  <div class="space-y-10 max-w-4xl mx-auto">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <button @click="$router.back()" class="w-12 h-12 glass-card flex items-center justify-center hover:bg-dark-100 transition-colors">
        <Icon name="ph:arrow-left-bold" />
      </button>
      <h1 class="text-3xl font-bold text-dark-900 tracking-tight">Add new product</h1>
    </div>

    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Image Upload Section -->
      <div class="md:col-span-1 space-y-4">
        <h3 class="text-sm font-bold text-dark-50 tracking-widest ml-1">Product image</h3>
        <div class="relative group aspect-square rounded-[32px] border-2 border-dashed border-dark-200 bg-white flex flex-col items-center justify-center p-4 text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-all overflow-hidden" @click="$refs.fileInput.click()">
          <img v-if="previewImage" :src="previewImage" class="absolute inset-0 w-full h-full object-cover" />
          <div v-else class="space-y-2">
            <Icon name="ph:image-duotone" class="text-5xl text-dark-300" />
            <p class="text-xs font-bold text-dark-400">Click to upload image</p>
          </div>
          
          <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleImageUpload" />
          
          <div v-if="uploading" class="absolute inset-0 bg-white/80 backdrop-blur flex items-center justify-center">
            <Icon name="ph:spinner-bold" class="animate-spin text-3xl text-primary-600" />
          </div>
        </div>
        <p class="text-[10px] text-dark-400 font-medium text-center">Recommended size: 800x800px. Max: 5MB.</p>
      </div>

      <!-- Form Details -->
      <div class="md:col-span-2 space-y-6">
        <div class="glass-card p-8 space-y-6 bg-white border-dark-100">
          <div class="space-y-4">
            <AnimatedInput 
              label="Product name"
              v-model="form.name"
              placeholder="e.g. Designer Sneakers"
              required
            />

            <div class="grid grid-cols-2 gap-4">
              <AnimatedInput 
                label="Selling price"
                v-model="form.price"
                type="number"
                placeholder="0.00"
                required
              >
                <template #left>
                  <span class="font-bold text-dark-400 mr-1">₦</span>
                </template>
              </AnimatedInput>
              <AnimatedInput 
                label="Commission per sale"
                v-model="form.commissionAmount"
                type="number"
                placeholder="0.00"
                required
              >
                <template #left>
                  <span class="font-bold text-emerald-500 mr-1">₦</span>
                </template>
              </AnimatedInput>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <SelectInput 
                label="Category"
                v-model="form.category"
                :options="categories.map(c => ({ label: `${c.icon} ${c.name}`, value: c._id }))"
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
              label="Description"
              v-model="form.description"
              type="textarea"
              placeholder="Describe your product in detail..."
              required
            />
          </div>

          <div class="pt-4 flex flex-col gap-3">
            <button type="submit" :disabled="submitting || uploading" class="btn-primary py-5 text-lg font-bold">
              <template v-if="submitting">
                <Icon name="ph:spinner-bold" class="animate-spin text-2xl" />
              </template>
              <template v-else>Publish product</template>
            </button>
            <p class="text-center text-[10px] text-dark-400 font-bold tracking-widest">
              By publishing, you agree to our terms of service.
            </p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import SelectInput from '@/components/ui/SelectInput.vue'

const { categories, campuses, fetchCategories, fetchCampuses, addProduct, uploadImage } = useProducts()
const uploading = ref(false)
const submitting = ref(false)
const previewImage = ref('')

const form = reactive({
  name: '',
  price: 0,
  commissionAmount: 0,
  description: '',
  category: '',
  campus: '',
  images: []
})

onMounted(async () => {
  await Promise.all([fetchCategories(), fetchCampuses()])
})

const handleImageUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  uploading.value = true
  const formData = new FormData()
  formData.append('file', file)

  try {
    const data: any = await uploadImage(formData)
    form.images = [data.url]
    previewImage.value = data.url
  } catch (err) {
    alert('Image upload failed')
  } finally {
    uploading.value = false
  }
}

const handleSubmit = async () => {
  if (form.images.length === 0) {
    alert('Please upload a product image')
    return
  }
  if (form.commissionAmount >= form.price) {
    alert('Commission cannot be higher than or equal to the price')
    return
  }

  submitting.value = true
  try {
    await addProduct(form)
    alert('Product added successfully!')
    navigateTo('/dashboard/products')
  } catch (err) {
    alert(err.data?.message || 'Failed to add product')
  } finally {
    submitting.value = false
  }
}
</script>
