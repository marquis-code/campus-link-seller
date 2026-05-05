<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-white font-['Inter']">
    <div class="w-full max-w-md space-y-10">
      <div class="text-center">
        <div class="inline-flex w-16 h-16 bg-indigo-600 rounded-2xl items-center justify-center mb-6">
          <Icon name="ph:storefront-fill" class="text-white text-3xl" />
        </div>
        <h1 class="text-4xl font-black text-dark-900 tracking-tight">Seller Registration</h1>
        <p class="mt-2 text-dark-500 font-medium">Join our verified campus seller network.</p>
      </div>

      <form @submit.prevent="handleSignup" class="space-y-5">
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-bold text-dark-700 ml-1 mb-1 uppercase tracking-wider text-[10px]">Business / Full Name</label>
            <input v-model="form.name" type="text" required class="input-field py-4 border-2 focus:border-indigo-600 transition-colors" placeholder="e.g. Dobi Cakes" />
          </div>
          <div>
            <label class="block text-sm font-bold text-dark-700 ml-1 mb-1 uppercase tracking-wider text-[10px]">Email address</label>
            <input v-model="form.email" type="email" required class="input-field py-4 border-2 focus:border-indigo-600 transition-colors" placeholder="business@email.com" />
          </div>
          <div>
            <label class="block text-sm font-bold text-dark-700 ml-1 mb-1 uppercase tracking-wider text-[10px]">Phone Number</label>
            <input v-model="form.phone" type="tel" required class="input-field py-4 border-2 focus:border-indigo-600 transition-colors" placeholder="080 1234 5678" />
          </div>
          <div>
            <label class="block text-sm font-bold text-dark-700 ml-1 mb-1 uppercase tracking-wider text-[10px]">Primary Campus</label>
            <select v-model="form.campus" required class="input-field py-4 border-2 focus:border-indigo-600 transition-colors">
              <option value="" disabled>Select your base campus</option>
              <option v-for="c in campuses" :key="c._id" :value="c._id">{{ c.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-bold text-dark-700 ml-1 mb-1 uppercase tracking-wider text-[10px]">Password</label>
            <input v-model="form.password" type="password" required class="input-field py-4 border-2 focus:border-indigo-600 transition-colors" placeholder="••••••••" />
          </div>
        </div>

        <button type="submit" :disabled="loading" class="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all border-b-4 border-indigo-900 active:border-b-0 active:translate-y-1 flex justify-center">
          <template v-if="loading">
            <Icon name="ph:spinner-bold" class="animate-spin text-2xl" />
          </template>
          <template v-else>Register Business</template>
        </button>
      </form>

      <p class="text-center text-sm font-bold text-dark-500">
        Already selling?
        <NuxtLink to="/login" class="text-indigo-600 hover:underline">Login to Store</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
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

const handleSignup = async () => {
  loading.value = true
  try {
    await signup(form)
    navigateTo('/')
  } catch (e) {
    alert(e.data?.message || 'Signup failed')
  } finally {
    loading.value = false
  }
}
</script>
