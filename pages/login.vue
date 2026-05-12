<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 md:px-6 py-10 md:py-12 bg-white">
    <div class="w-full max-w-md space-y-8">
      <div class="text-center">
        <h1 class="text-4xl font-black text-black tracking-tight">CampusLink</h1>
        <p class="mt-2 text-gray-500 font-medium">Seller Login — Manage your campus business.</p>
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
        <button type="submit" :disabled="loading" class="w-full py-4 bg-black text-white rounded-2xl flex justify-center items-center gap-2 font-bold transition-all hover:bg-gray-800">
          <Loader2 v-if="loading" class="animate-spin w-5 h-5" />
          <template v-else>Login to Store</template>
        </button>

        <div class="relative py-2">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-100"></div></div>
          <div class="relative flex justify-center text-xs tracking-widest font-black"><span class="bg-white px-3 text-gray-400">Or Secure Login</span></div>
        </div>

        <button @click="handleGoogleLogin" type="button" class="w-full flex items-center justify-center gap-3 py-4 border border-gray-100 rounded-2xl font-bold text-gray-700 hover:bg-gray-50 transition-all text-sm">
          <img src="@/assets/img/google-icon.svg" class="w-5 h-5" />
          Continue with Google
        </button>

        <div class="flex justify-center text-sm text-gray-500">
          Don't have an account? <NuxtLink to="/signup" class="ml-1 font-bold text-black hover:underline">Sign Up</NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import { useAuth } from '@/composables/useAuth'

definePageMeta({ layout: false })
const loading = ref(false)
const form = reactive({ email: '', password: '' })

const { login, socialLogin } = useAuth()
const { loginWithGoogle } = useFirebase()

const { showToast } = useCustomToast()

const handleLogin = async () => {
  loading.value = true
  try {
    const res = await login(form)
    if (res.user.role !== 'seller') {
      showToast({
        title: 'Access Denied',
        message: 'This account is not registered as a seller.',
        toastType: 'error'
      })
      useAuth().logout()
      return
    }
    showToast({
      title: 'Welcome back!',
      message: `Signed in as ${res.user.name}`,
      toastType: 'success'
    })
    navigateTo('/dashboard')
  } catch (e) { 
    showToast({
      title: 'Login Failed',
      message: 'Invalid email or password. Please try again.',
      toastType: 'error'
    })
  } finally { loading.value = false }
}

const handleGoogleLogin = async () => {
  try {
    const idToken = await loginWithGoogle()
    const res = await socialLogin(idToken, 'seller')
    if (res.user.role !== 'seller') {
      showToast({
        title: 'Access Denied',
        message: 'This Google account is not registered as a seller.',
        toastType: 'error'
      })
      useAuth().logout()
      return
    }
    showToast({
      title: 'Welcome back!',
      message: `Signed in as ${res.user.name}`,
      toastType: 'success'
    })
    navigateTo('/dashboard')
  } catch (e) {
    showToast({
      title: 'Google Login Failed',
      message: 'Failed to authenticate with Google. Please try again.',
      toastType: 'error'
    })
  }
}
</script>
