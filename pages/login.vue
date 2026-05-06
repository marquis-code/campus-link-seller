<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-white">
    <div class="w-full max-w-md space-y-8">
      <div class="text-center">
        <h1 class="text-4xl font-extrabold text-primary-600 tracking-tight">CampusLink</h1>
        <p class="mt-2 text-dark-500 font-medium">Seller Login — Manage your campus business.</p>
      </div>
      <form @submit.prevent="handleLogin" class="mt-8 space-y-6">
        <div class="space-y-4">
          <AnimatedInput 
            label="Email address"
            v-model="form.email"
            type="email"
            required
            placeholder="Seller Email"
          />
          <AnimatedInput 
            label="Password"
            v-model="form.password"
            type="password"
            required
            placeholder="••••••••"
          />
        </div>
        <button type="submit" :disabled="loading" class="btn-primary w-full py-4 flex justify-center">
          <template v-if="loading"><Icon name="ph:spinner-bold" class="animate-spin text-2xl" /></template>
          <template v-else>Login to Store</template>
        </button>

        <div class="relative py-2">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-dark-100"></div></div>
          <div class="relative flex justify-center text-xs"><span class="bg-white px-2 text-dark-400 font-bold">Or continue with</span></div>
        </div>

        <button @click="handleGoogleLogin" type="button" class="w-full flex items-center justify-center gap-3 py-4 border-2 border-dark-100 rounded-2xl font-bold text-dark-700 hover:bg-dark-50 transition-all">
          <Icon name="logos:google-icon" class="text-xl" />
          Sign in with Google
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import AnimatedInput from '@/components/ui/AnimatedInput.vue'

definePageMeta({ layout: false })
const { login, socialLogin } = useAuth()
const { loginWithGoogle } = useFirebase()
const loading = ref(false)
const form = reactive({ email: '', password: '' })
const handleLogin = async () => {
  loading.value = true
  try {
    const res = await login(form)
    if (res.user.role !== 'seller') {
      alert('Access denied. This is the seller portal.')
      useAuth().logout()
      return
    }
    navigateTo('/')
  } catch (e) { alert('Login failed') } finally { loading.value = false }
}

const handleGoogleLogin = async () => {
  try {
    const idToken = await loginWithGoogle()
    const res = await socialLogin(idToken)
    if (res.user.role !== 'seller') {
      alert('Access denied. This is the seller portal.')
      useAuth().logout()
      return
    }
    navigateTo('/')
  } catch (e) {
    alert('Google login failed')
  }
}
</script>
