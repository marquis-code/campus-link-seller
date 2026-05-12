<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-white font-sans">
    <div class="w-full max-w-md space-y-10">
      <div class="text-center">
        <div class="inline-flex w-16 h-16 bg-black rounded-2xl items-center justify-center mb-6">
          <Store class="text-white text-3xl" />
        </div>
        <h1 class="text-4xl font-black text-gray-900 tracking-tight">Seller Registration</h1>
        <p class="mt-2 text-gray-500 font-medium">Join our verified campus seller network.</p>
      </div>

      <form @submit.prevent="handleSignup" class="space-y-5">
        <div class="space-y-4">
          <AnimatedInput 
            label="Business / Full Name"
            v-model="form.name"
            type="text"
            required
            placeholder="e.g. Dobi Cakes"
          />
          <AnimatedInput 
            label="Email address"
            v-model="form.email"
            type="email"
            required
            placeholder="business@email.com"
          />
          <AnimatedInput 
            label="Phone Number"
            v-model="form.phone"
            type="tel"
            required
            placeholder="080 1234 5678"
          />
          <SelectInput 
            label="Primary Campus"
            v-model="form.campus"
            :options="campuses"
            required
            placeholder="Select your base campus"
          />
          <AnimatedInput 
            label="Password"
            v-model="form.password"
            type="password"
            required
            placeholder="••••••••"
          />
        </div>

        <button 
          type="submit" 
          :disabled="loading" 
          class="w-full py-4 rounded-2xl bg-black text-white text-base font-bold active:scale-95 transition-all flex justify-center items-center gap-2"
        >
          <Loader2 v-if="loading" class="animate-spin w-5 h-5" />
          <template v-else>Register Business</template>
        </button>
      </form>

      <p class="text-center text-sm font-bold text-gray-500">
        Already selling?
        <NuxtLink to="/login" class="text-black hover:underline">Login to Store</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Store, Loader2 } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import SelectInput from '@/components/ui/SelectInput.vue'

definePageMeta({ layout: false })
const { signup } = useAuth()
const { campuses, fetchCampuses } = useProducts()
const loading = ref(false)
const form = reactive({
  name: '',
  email: '',
  phone: '',
  campus: '',
  role: 'seller',
  password: ''
})

onMounted(async () => {
  await fetchCampuses()
})

const { showToast } = useCustomToast()

const handleSignup = async () => {
  loading.value = true
  try {
    await signup(form)
    showToast({
      title: 'Success',
      message: 'Account created successfully!',
      toastType: 'success'
    })
    navigateTo('/dashboard')
  } catch (e: any) {
    showToast({
      title: 'Signup Failed',
      message: e.data?.message || 'Failed to create account. Please check your details.',
      toastType: 'error'
    })
  } finally {
    loading.value = false
  }
}
</script>
