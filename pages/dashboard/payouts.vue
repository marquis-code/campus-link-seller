<template>
  <div class="max-w-6xl mx-auto space-y-10 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-black flex items-center justify-center">
          <Wallet class="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 class="text-xl font-black text-gray-900">Payouts</h1>
          <p class="text-sm text-gray-500 mt-1 font-medium">Manage your store earnings and withdrawal requests.</p>
        </div>
      </div>
      <button 
        @click="openWithdrawModal" 
        :disabled="!summary.availableEarnings"
        class="px-8 py-4 rounded-2xl bg-black text-white text-xs font-black hover:bg-gray-800 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ArrowUpRight class="w-5 h-5" />
        Withdraw Funds
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Wallet Section -->
      <div class="lg:col-span-5">
        <div class="bg-gray-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group h-full flex flex-col justify-between">
          <div class="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
          
          <div v-if="summaryLoading" class="animate-pulse space-y-6">
            <div class="h-3 bg-white/10 rounded w-24"></div>
            <div class="h-10 bg-white/10 rounded w-48"></div>
            <div class="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div class="space-y-3"><div class="h-3 bg-white/10 rounded w-20"></div><div class="h-6 bg-white/10 rounded w-24"></div></div>
              <div class="space-y-3"><div class="h-3 bg-white/10 rounded w-20"></div><div class="h-6 bg-white/10 rounded w-24"></div></div>
            </div>
          </div>
          
          <template v-else>
            <div>
              <div class="flex items-center gap-3 mb-8">
                <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <DollarSign class="w-5 h-5 text-green-400" />
                </div>
                <p class="text-sm text-white/40 font-black tracking-widest">Available Balance</p>
              </div>
              <h2 class="text-5xl font-black tracking-tight mb-12">₦{{ (summary.availableEarnings || 0).toLocaleString() }}</h2>
            </div>
            
            <div class="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <p class="text-sm text-white/30 font-bold mb-2">Total Earned</p>
                <p class="text-xl font-black">₦{{ (summary.totalEarnings || 0).toLocaleString() }}</p>
              </div>
              <div>
                <p class="text-sm text-white/30 font-bold mb-2">Pending Pipeline</p>
                <p class="text-xl font-black">₦{{ (summary.pendingEarnings || 0).toLocaleString() }}</p>
              </div>
            </div>
          </template>
        </div>
      </div>

      <!-- Settlement Account Section -->
      <div class="lg:col-span-7">
        <div class="bg-white rounded-[2.5rem] border border-gray-100 p-10 flex flex-col justify-between h-full group">
          <div class="flex items-center justify-between mb-8">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <Landmark class="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <h3 class="text-lg font-black text-gray-900 tracking-tight">Settlement</h3>
                <p class="text-sm font-bold text-gray-400 mt-1">Default Payout Method</p>
              </div>
            </div>
            <button @click="openBankModal" class="px-5 py-2.5 rounded-xl border border-gray-100 text-xs font-black text-gray-400 hover:bg-black hover:text-white transition-all flex items-center gap-2.5">
              <Pencil class="w-3.5 h-3.5" />
              Modify
            </button>
          </div>

          <template v-if="user?.bankName">
            <div class="flex items-center gap-6 p-8 rounded-[2rem] bg-gray-50/50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-all">
              <div class="w-16 h-16 rounded-2xl bg-white flex items-center justify-center border border-gray-100">
                <Store class="w-8 h-8 text-black" />
              </div>
              <div>
                <p class="text-xl font-black text-gray-900 tracking-tight">{{ user.bankName }}</p>
                <p class="text-xs font-bold text-gray-400 mt-1">{{ user.bankAccountNumber }} · {{ user.bankAccountName }}</p>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="flex items-center gap-6 p-8 rounded-[2rem] bg-amber-50/50 border border-amber-100">
              <div class="w-16 h-16 rounded-2xl bg-white flex items-center justify-center border border-amber-100">
                <AlertTriangle class="w-8 h-8 text-amber-500" />
              </div>
              <div>
                <p class="text-lg font-black text-amber-900 tracking-tight">No Bank Linked</p>
                <p class="text-xs font-bold text-amber-600/60 mt-1">Add details to enable withdrawals</p>
              </div>
            </div>
          </template>

          <div class="mt-10 p-6 rounded-2xl bg-blue-50/30 border border-blue-100 flex items-start gap-4">
            <Info class="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p class="text-xs text-blue-800 font-medium leading-relaxed">
              "Processing Cycle: Withdrawals are audited and fulfilled within 24-48 business hours following administrative clearance."
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Payout History -->
    <div class="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden">
      <div class="px-10 py-8 border-b border-gray-50 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
            <Receipt class="w-5 h-5 text-gray-400" />
          </div>
          <h3 class="text-lg font-black text-gray-900 tracking-tight">Transaction Log</h3>
        </div>
        <span class="px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-sm font-bold text-gray-400">
          {{ withdrawals.length }} Records Found
        </span>
      </div>

      <!-- Loading State -->
      <div v-if="withdrawalsLoading" class="p-10 space-y-6">
        <div v-for="i in 5" :key="i" class="flex items-center gap-6 animate-pulse">
          <div class="w-12 h-12 bg-gray-50 rounded-xl"></div>
          <div class="flex-1 space-y-2"><div class="h-4 bg-gray-50 rounded w-48"></div><div class="h-3 bg-gray-50 rounded w-32"></div></div>
          <div class="h-5 bg-gray-50 rounded w-24"></div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="withdrawals.length === 0" class="py-24 text-center">
        <div class="w-20 h-20 rounded-[2rem] bg-gray-50 flex items-center justify-center mx-auto mb-6 border border-gray-100">
          <Receipt class="w-10 h-10 text-gray-200" />
        </div>
        <h4 class="text-xl font-black text-gray-900 tracking-tight">No History Logged</h4>
        <p class="text-xs text-gray-500 mt-2 font-medium">Your withdrawal journey begins with your first sale.</p>
      </div>

      <!-- Data Table -->
      <div v-else class="overflow-x-auto no-scrollbar">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-gray-50/50 border-b border-gray-50">
              <th class="px-10 py-5 text-sm font-bold text-gray-400">Reference</th>
              <th class="px-10 py-5 text-sm font-bold text-gray-400">Timestamp</th>
              <th class="px-10 py-5 text-sm font-bold text-gray-400">Institution</th>
              <th class="px-10 py-5 text-sm font-bold text-gray-400">Lifecycle</th>
              <th class="px-10 py-5 text-sm font-bold text-gray-400 text-right">Value (₦)</th>
              <th class="px-10 py-5 text-sm font-bold text-gray-400 text-right pr-12">Action Hub</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="w in withdrawals" :key="w._id" class="hover:bg-gray-50/50 transition-all group">
              <td class="px-10 py-6 text-xs font-black font-mono text-gray-300 group-hover:text-black transition-colors">#{{ w._id.slice(-8) }}</td>
              <td class="px-10 py-6 text-sm font-bold text-gray-900">{{ formatDate(w.createdAt) }}</td>
              <td class="px-10 py-6 text-sm font-bold text-gray-500 tracking-tight">{{ w.bankName || '—' }}</td>
              <td class="px-10 py-6">
                <StatusBadge :status="w.status" />
              </td>
              <td class="px-10 py-6 text-base font-black text-gray-900 text-right">₦{{ (w.amount || 0).toLocaleString() }}</td>
              <td class="px-10 py-6 text-right pr-12">
                <div class="flex items-center gap-3 justify-end">
                  <button @click="viewDetails(w)" class="w-10 h-10 rounded-xl border border-gray-100 bg-white flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all" title="Inspect Payout">
                    <Eye class="w-5 h-5" />
                  </button>
                  <button @click="downloadReceipt(w)" class="w-10 h-10 rounded-xl border border-gray-100 bg-white flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all" title="Export Receipt">
                    <Download class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Withdraw Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showWithdrawModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" @click.self="showWithdrawModal = false">
          <div class="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200">
            <div class="bg-gray-900 p-10 text-white relative overflow-hidden">
              <div class="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
              <div class="flex items-center justify-between mb-2">
                <h3 class="text-2xl font-black tracking-tight">Initiate Payout</h3>
                <button @click="showWithdrawModal = false" class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
                  <X class="w-5 h-5" />
                </button>
              </div>
              <p class="text-xs font-bold text-white/40">Available Reserve: ₦{{ (summary.availableEarnings || 0).toLocaleString() }}</p>
            </div>
            <form @submit.prevent="handleWithdraw" class="p-10 space-y-8">
              <AnimatedInput 
                label="Withdrawal Amount (₦)" 
                v-model="withdrawAmount" 
                type="number" 
                placeholder="0.00"
                required 
              />
              <div class="space-y-6">
                <p class="text-sm font-black text-gray-300 tracking-widest border-b border-gray-50 pb-2">Verified Destination</p>
                <AnimatedInput 
                  label="Banking Institution" 
                  v-model="withdrawBank.bankName" 
                  :placeholder="user?.bankName || 'Enter bank name'"
                />
                <AnimatedInput 
                  label="Account Reference" 
                  v-model="withdrawBank.bankAccountNumber" 
                  :placeholder="user?.bankAccountNumber || 'Enter account number'"
                />
                <AnimatedInput 
                  label="Account Holder Identity" 
                  v-model="withdrawBank.bankAccountName" 
                  :placeholder="user?.bankAccountName || 'Enter account name'"
                />
              </div>
              <div class="flex items-center gap-4 pt-4">
                <button type="button" @click="showWithdrawModal = false" class="flex-1 py-4 rounded-2xl border border-gray-100 text-xs font-bold text-gray-400 hover:bg-gray-50 transition-all">Abort</button>
                <button type="submit" :disabled="withdrawLoading || !withdrawAmount" class="flex-[2] py-4 rounded-2xl bg-black text-white text-xs font-bold hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-3">
                  <Loader2 v-if="withdrawLoading" class="animate-spin w-5 h-5" />
                  <template v-else>Confirm Withdrawal</template>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Edit Bank Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showBankModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" @click.self="showBankModal = false">
          <div class="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200">
            <div class="p-10 border-b border-gray-50">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
                    <Landmark class="w-6 h-6 text-gray-400" />
                  </div>
                  <h3 class="text-xl font-black text-gray-900 tracking-tight">Settlement Node</h3>
                </div>
                <button @click="showBankModal = false" class="w-10 h-10 rounded-xl bg-gray-50 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-all text-gray-400">
                  <X class="w-5 h-5" />
                </button>
              </div>
            </div>
            <form @submit.prevent="handleBankUpdate" class="p-10 space-y-8">
              <AnimatedInput label="Banking Institution" v-model="bankForm.bankName" placeholder="e.g. Access Bank PLC" required />
              <AnimatedInput label="Account Reference" v-model="bankForm.bankAccountNumber" placeholder="0123456789" required />
              <AnimatedInput label="Account Holder Identity" v-model="bankForm.bankAccountName" placeholder="Full name on account" required />
              <div class="flex items-center gap-4 pt-4">
                <button type="button" @click="showBankModal = false" class="flex-1 py-4 rounded-2xl border border-gray-100 text-xs font-bold text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
                <button type="submit" :disabled="bankLoading" class="flex-[2] py-4 rounded-2xl bg-black text-white text-xs font-bold hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-3">
                  <Loader2 v-if="bankLoading" class="animate-spin w-5 h-5" />
                  <template v-else>Update Account</template>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Payout Details Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showDetailsModal && selectedWithdrawal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" @click.self="showDetailsModal = false">
          <div class="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200">
            <div class="p-10 border-b border-gray-50 bg-gray-50/50">
              <div class="flex items-center justify-between">
                <h3 class="text-xl font-black text-gray-900 tracking-tight">Audit Logs</h3>
                <button @click="showDetailsModal = false" class="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all">
                  <X class="w-5 h-5" />
                </button>
              </div>
            </div>
            <div class="p-10 space-y-8">
              <div class="text-center py-6 bg-black rounded-[2rem] text-white relative overflow-hidden">
                <div class="absolute inset-0 opacity-10 bg-white/5"></div>
                <p class="text-sm text-white/40 font-black tracking-widest mb-3">Disbursement Value</p>
                <h2 class="text-4xl font-black">₦{{ (selectedWithdrawal.amount || 0).toLocaleString() }}</h2>
                <div class="mt-6">
                  <StatusBadge :status="selectedWithdrawal.status" />
                </div>
              </div>

              <div class="space-y-5 bg-gray-50 rounded-[1.5rem] p-8 border border-gray-100">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-black text-gray-400">Transaction Ref</span>
                  <span class="text-xs font-black font-mono text-gray-900">#{{ selectedWithdrawal._id.slice(-8) }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-black text-gray-400">Initiated</span>
                  <span class="text-xs font-black text-gray-900">{{ formatDate(selectedWithdrawal.createdAt) }}</span>
                </div>
                <div v-if="selectedWithdrawal.processedAt" class="flex items-center justify-between">
                  <span class="text-sm font-black text-gray-400">Settled</span>
                  <span class="text-xs font-black text-gray-900">{{ formatDate(selectedWithdrawal.processedAt) }}</span>
                </div>
                <div class="w-full h-px bg-gray-200"></div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-black text-gray-400">Destination</span>
                  <span class="text-xs font-black text-gray-900">{{ selectedWithdrawal.bankName || 'Unknown Bank' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-black text-gray-400">Account</span>
                  <span class="text-xs font-black text-gray-900">{{ selectedWithdrawal.bankAccountNumber || '—' }}</span>
                </div>
                <div v-if="selectedWithdrawal.adminNote" class="pt-4 border-t border-gray-200">
                  <span class="text-sm font-black text-gray-400 block mb-2">Audit Memo</span>
                  <span class="text-xs font-medium text-gray-600">"{{ selectedWithdrawal.adminNote }}"</span>
                </div>
              </div>

              <button @click="downloadReceipt(selectedWithdrawal)" class="w-full py-4 rounded-2xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-black hover:text-white transition-all flex items-center justify-center gap-3">
                <Download class="w-4 h-4" />
                Export Ledger Proof
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ArrowUpRight, Pencil, Landmark, AlertTriangle, Info, Eye, Download, X, Loader2, Receipt, Wallet, DollarSign, Store } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { useFetchWithdrawals } from '@/composables/modules/withdrawals/useFetchWithdrawals'
import { useFetchEarningsSummary } from '@/composables/modules/withdrawals/useFetchEarningsSummary'
import { useCreateWithdrawal } from '@/composables/modules/withdrawals/useCreateWithdrawal'
import { useUpdateBankDetails } from '@/composables/modules/withdrawals/useUpdateBankDetails'
import { useFetchUser } from '@/composables/modules/auth/useFetchUser'
import { useUser } from '@/composables/modules/auth/user'
import { useConfirmDialog } from '@/composables/core/useConfirmDialog'
import { useCustomToast } from '@/composables/core/useCustomToast'

const { user } = useUser()
const { fetchUser } = useFetchUser()
const { withdrawals, loading: withdrawalsLoading, fetchWithdrawals } = useFetchWithdrawals()
const { summary, loading: summaryLoading, fetchSummary } = useFetchEarningsSummary()
const { createWithdrawal, loading: withdrawLoading } = useCreateWithdrawal()
const { updateBankDetails, loading: bankLoading } = useUpdateBankDetails()
const { showToast } = useCustomToast()
const { confirm } = useConfirmDialog()

const showWithdrawModal = ref(false)
const showBankModal = ref(false)
const showDetailsModal = ref(false)
const selectedWithdrawal = ref<any>(null)
const withdrawAmount = ref('')

const withdrawBank = reactive({
  bankName: '',
  bankAccountNumber: '',
  bankAccountName: '',
})

const bankForm = reactive({
  bankName: '',
  bankAccountNumber: '',
  bankAccountName: '',
})

const openWithdrawModal = () => {
  withdrawAmount.value = ''
  withdrawBank.bankName = user.value?.bankName || ''
  withdrawBank.bankAccountNumber = user.value?.bankAccountNumber || ''
  withdrawBank.bankAccountName = user.value?.bankAccountName || ''
  showWithdrawModal.value = true
}

const openBankModal = () => {
  bankForm.bankName = user.value?.bankName || ''
  bankForm.bankAccountNumber = user.value?.bankAccountNumber || ''
  bankForm.bankAccountName = user.value?.bankAccountName || ''
  showBankModal.value = true
}

const handleWithdraw = async () => {
  const amount = Number(withdrawAmount.value)
  if (!amount || amount < 100) {
    showToast({ title: 'System Constraint', message: 'Minimum disbursement threshold is ₦100.', toastType: 'warning' })
    return
  }
  if (amount > summary.value.availableEarnings) {
    showToast({ title: 'Insufficient Reserve', message: 'Requested value exceeds liquid assets.', toastType: 'error' })
    return
  }

  const result = await createWithdrawal({
    amount,
    bankName: withdrawBank.bankName || undefined,
    bankAccountNumber: withdrawBank.bankAccountNumber || undefined,
    bankAccountName: withdrawBank.bankAccountName || undefined,
  })

  if (result) {
    showWithdrawModal.value = false
    fetchWithdrawals()
    fetchSummary()
    showToast({ title: 'Request Logged', message: 'Withdrawal sequence initialized. Audit pending.', toastType: 'success' })
  }
}

const handleBankUpdate = async () => {
  if (!bankForm.bankName || !bankForm.bankAccountNumber || !bankForm.bankAccountName) {
    showToast({ title: 'Missing Data', message: 'All settlement parameters are mandatory.', toastType: 'warning' })
    return
  }

  const result = await updateBankDetails({
    bankName: bankForm.bankName,
    bankAccountNumber: bankForm.bankAccountNumber,
    bankAccountName: bankForm.bankAccountName,
  })

  if (result) {
    showBankModal.value = false
    fetchUser(true)
    showToast({ title: 'Node Synchronized', message: 'Settlement account details updated in global registry.', toastType: 'success' })
  }
}

const viewDetails = (w: any) => {
  selectedWithdrawal.value = w
  showDetailsModal.value = true
}

const downloadReceipt = (w: any) => {
  const lines = [
    '═══════════════════════════════════════════════════',
    '              CAMPUSLINK LEDGER PROOF              ',
    '═══════════════════════════════════════════════════',
    '',
    `REFERENCE ID:    #${w._id.slice(-8)}`,
    `TIMESTAMP:       ${formatDate(w.createdAt)}`,
    `VALUE:           ₦${(w.amount || 0).toLocaleString()}`,
    `LIFECYCLE:       ${w.status}`,
    '',
    '── SETTLEMENT NODE ────────────────────────────────',
    `INSTITUTION:     ${w.bankName || 'N/A'}`,
    `ACC NUMBER:      ${w.bankAccountNumber || 'N/A'}`,
    `IDENTIFIER:      ${w.bankAccountName || 'N/A'}`,
    '',
  ]
  
  if (w.processedAt) {
    lines.push(`SETTLED AT:      ${formatDate(w.processedAt)}`)
  }
  if (w.adminNote) {
    lines.push(`AUDIT MEMO:      ${w.adminNote}`)
  }
  
  lines.push('')
  lines.push('═══════════════════════════════════════════════════',
    '            OFFICIAL CAMPUSLINK DOCUMENT           ',
    '═══════════════════════════════════════════════════')

  const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `payout_proof_${w._id.slice(-8)}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

const formatDate = (date: string) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(async () => {
  await Promise.all([
    fetchWithdrawals(),
    fetchSummary(),
  ])
})

definePageMeta({ layout: 'default' })
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
