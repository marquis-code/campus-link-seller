<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
    <div class="bg-white rounded-[2.5rem] p-12 w-full max-w-md shadow-xl border border-gray-100 text-center space-y-8">
      <div v-if="verifying" class="space-y-6">
        <div class="w-20 h-20 bg-gray-900 rounded-3xl flex items-center justify-center mx-auto">
          <Loader2 class="w-10 h-10 text-white animate-spin" />
        </div>
        <div>
          <h2 class="text-2xl font-black text-gray-900">Verifying Payment</h2>
          <p class="text-sm text-gray-500 mt-2 font-medium">Please wait while we audit your transaction...</p>
        </div>
      </div>

      <div v-else-if="success" class="space-y-6 animate-in zoom-in-95 duration-500">
        <div class="w-24 h-24 bg-green-500 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-lg shadow-green-200">
          <Check class="w-12 h-12 text-white" />
        </div>
        <div>
          <h2 class="text-3xl font-black text-gray-900">Top-up Successful!</h2>
          <p class="text-sm text-gray-500 mt-2 font-medium">Your wallet has been credited. Redirecting you home...</p>
        </div>
      </div>

      <div v-else class="space-y-6">
        <div class="w-20 h-20 bg-red-100 rounded-3xl flex items-center justify-center mx-auto">
          <AlertTriangle class="w-10 h-10 text-red-600" />
        </div>
        <div>
          <h2 class="text-2xl font-black text-gray-900">Verification Failed</h2>
          <p class="text-sm text-gray-500 mt-2 font-medium">We couldn't confirm your transaction. If you were debited, please contact support.</p>
        </div>
        <button @click="navigateTo('/dashboard/payouts')" class="w-full py-4 rounded-2xl bg-black text-white text-xs font-bold hover:bg-gray-800 transition-all">
          Back to Wallet
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Loader2, Check, AlertTriangle } from 'lucide-vue-next'
import { useWallet } from '@/composables/modules/wallets/useWallet'

const route = useRoute()
const { verifyTransaction } = useWallet()
const verifying = ref(true)
const success = ref(false)

onMounted(async () => {
  const reference = route.query.reference as string || route.query.trxref as string
  if (!reference) {
    verifying.value = false
    return
  }

  try {
    // Wait a bit for the webhook to potentially fire first
    await new Promise(resolve => setTimeout(resolve, 3000))
    await verifyTransaction(reference)
    success.value = true
    setTimeout(() => {
      navigateTo('/dashboard/payouts')
    }, 2000)
  } catch (error) {
    console.error('Verification failed', error)
  } finally {
    verifying.value = false
  }
})
</script>
