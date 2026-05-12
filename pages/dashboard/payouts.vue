<template>
  <div class="max-w-6xl mx-auto space-y-4 pt-4 pb-20">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
          <Wallet class="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 class="text-base font-black text-gray-900 tracking-tight leading-none">Payouts</h1>
          <p class="text-[9px] text-gray-500 font-medium tracking-tight uppercase opacity-50 mt-1">Earnings & Withdrawals</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button 
          @click="showFundModal = true" 
          class="px-4 py-2.5 rounded-xl border border-gray-100 text-black text-[10px] font-black hover:bg-gray-50 transition-all flex items-center gap-2"
        >
          <Plus class="w-4 h-4" />
          Fund Wallet
        </button>
        <button 
          @click="openWithdrawModal" 
          :disabled="!wallet?.balance"
          class="px-5 py-2.5 rounded-xl bg-black text-white text-[10px] font-black hover:bg-gray-800 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <ArrowUpRight class="w-4 h-4" />
          Withdraw
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Wallet Section -->
      <div class="lg:col-span-4">
        <div class="bg-gray-900 rounded-[1rem] p-4 text-white relative overflow-hidden group border border-white/5">
          <div class="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
          
          <div v-if="walletLoading" class="animate-pulse space-y-2">
            <div class="h-2.5 bg-white/10 rounded w-20"></div>
            <div class="h-6 bg-white/10 rounded w-32"></div>
            <div class="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
              <div class="space-y-1.5"><div class="h-2 bg-white/10 rounded w-16"></div><div class="h-3 bg-white/10 rounded w-20"></div></div>
              <div class="space-y-1.5"><div class="h-2 bg-white/10 rounded w-16"></div><div class="h-3 bg-white/10 rounded w-20"></div></div>
            </div>
          </div>
          
          <template v-else>
            <div>
              <div class="flex items-center gap-2 mb-3 opacity-50 uppercase tracking-widest">
                <DollarSign class="w-2.5 h-2.5 text-green-400" />
                <p class="text-[8px] text-white font-black">Balance</p>
              </div>
              <h2 class="text-2xl font-black tracking-tighter mb-4">₦{{ (wallet?.balance || 0).toLocaleString() }}</h2>
            </div>
            
            <div class="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
              <div>
                <p class="text-[8px] text-white/30 font-bold mb-0.5 uppercase tracking-widest">Total</p>
                <p class="text-xs font-black">₦{{ (summary.totalEarnings || 0).toLocaleString() }}</p>
              </div>
              <div>
                <p class="text-[8px] text-white/30 font-bold mb-0.5 uppercase tracking-widest">Pending</p>
                <p class="text-xs font-black">₦{{ (summary.pendingEarnings || 0).toLocaleString() }}</p>
              </div>
            </div>
          </template>
        </div>
      </div>

      <!-- Settlement Account Section -->
      <div class="lg:col-span-8">
        <div class="bg-white rounded-[1rem] border border-gray-100 p-4 group shadow-sm shadow-gray-100/50">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
                <Landmark class="w-3.5 h-3.5 text-gray-400" />
              </div>
              <div>
                <h3 class="text-xs font-black text-gray-900 tracking-tight leading-none">Settlement</h3>
                <p class="text-[8px] font-bold text-gray-400 mt-1 uppercase tracking-wider opacity-50">Method</p>
              </div>
            </div>
            <button @click="openBankModal" class="px-2.5 py-1 rounded-md border border-gray-100 text-[8px] font-black text-gray-400 hover:bg-black hover:text-white transition-all flex items-center gap-1.5 uppercase tracking-tighter">
              <Pencil class="w-2.5 h-2.5" />
              Modify
            </button>
          </div>

          <template v-if="user?.bankName">
            <div class="flex items-center gap-3 p-3 rounded-xl bg-gray-50/30 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-all">
              <div class="w-9 h-9 rounded-lg bg-white flex items-center justify-center border border-gray-100 shadow-sm">
                <Store class="w-4 h-4 text-black" />
              </div>
              <div>
                <p class="text-sm font-black text-gray-900 tracking-tight leading-none">{{ user.bankName }}</p>
                <p class="text-[9px] font-bold text-gray-400 mt-1.5 uppercase tracking-wide opacity-70">{{ user.bankAccountNumber }} · {{ user.bankAccountName }}</p>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="flex items-center gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-100">
              <div class="w-9 h-9 rounded-lg bg-white flex items-center justify-center border border-amber-100 shadow-sm">
                <AlertTriangle class="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <p class="text-sm font-black text-amber-900 tracking-tight leading-none">No Bank Linked</p>
                <p class="text-[8px] font-bold text-amber-600/60 mt-1.5 uppercase tracking-wide">Action required</p>
              </div>
            </div>
          </template>

          <div class="mt-3 p-2.5 rounded-lg bg-blue-50/30 border border-blue-100 flex items-start gap-2.5">
            <Info class="w-3 h-3 text-blue-600 shrink-0 mt-0.5 opacity-50" />
            <p class="text-[8px] text-blue-800 font-medium leading-relaxed opacity-70">
              Audited within 24-48 business hours following administrative clearance.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Transaction History -->
    <div class="bg-white rounded-[1.5rem] border border-gray-100 overflow-hidden shadow-sm shadow-gray-100/50">
      <div class="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
            <Receipt class="w-4 h-4 text-gray-400" />
          </div>
          <h3 class="text-base font-black text-gray-900 tracking-tight">Transaction Ledger</h3>
        </div>
        <span class="px-3 py-1 rounded-lg bg-gray-50 border border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          {{ transactions.length }} Logs
        </span>
      </div>

      <!-- Loading State -->
      <div v-if="transactionLoading" class="p-6 space-y-4">
        <div v-for="i in 5" :key="i" class="flex items-center gap-4 animate-pulse">
          <div class="w-10 h-10 bg-gray-50 rounded-xl"></div>
          <div class="flex-1 space-y-2"><div class="h-3 bg-gray-50 rounded w-48"></div><div class="h-2 bg-gray-50 rounded w-32"></div></div>
          <div class="h-4 bg-gray-50 rounded w-20"></div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="transactions.length === 0" class="py-16 text-center">
        <div class="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-4 border border-gray-100">
          <Receipt class="w-8 h-8 text-gray-200" />
        </div>
        <h4 class="text-lg font-black text-gray-900 tracking-tight">No History Logged</h4>
        <p class="text-[10px] text-gray-500 mt-1 font-medium uppercase tracking-wide opacity-60">Every transaction will be listed here.</p>
      </div>

      <!-- Data Table -->
      <div v-else class="overflow-x-auto no-scrollbar">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-gray-50/50 border-b border-gray-50">
              <th class="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Type</th>
              <th class="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Purpose</th>
              <th class="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Timestamp</th>
              <th class="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Description</th>
              <th class="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th class="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right pr-10">Value (₦)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="t in transactions" :key="t._id" class="hover:bg-gray-50/50 transition-all group">
              <td class="px-6 py-3.5">
                <div :class="[
                  'w-7 h-7 rounded-lg flex items-center justify-center',
                  t.type === 'credit' ? 'bg-green-100/50 text-green-600' : 'bg-red-100/50 text-red-600'
                ]">
                  <ArrowUpRight v-if="t.type === 'debit'" class="w-3.5 h-3.5" />
                  <ArrowDownLeft v-else class="w-3.5 h-3.5" />
                </div>
              </td>
              <td class="px-6 py-3.5">
                <span class="text-[9px] font-black uppercase tracking-widest text-gray-400 opacity-60">{{ t.purpose }}</span>
              </td>
              <td class="px-6 py-3.5 text-[11px] font-bold text-gray-900 uppercase tracking-tight">{{ formatDate(t.createdAt) }}</td>
              <td class="px-6 py-3.5 text-[11px] font-medium text-gray-500 max-w-xs truncate">{{ t.description }}</td>
              <td class="px-6 py-3.5">
                <div class="flex items-center gap-2">
                  <StatusBadge :status="t.status" class="scale-90 origin-left" />
                  <button 
                    v-if="t.status === 'pending' && t.type === 'credit'"
                    @click="handleVerifyPayment(t.reference)"
                    :disabled="verifyingRef === t.reference"
                    class="text-[8px] font-black text-primary-600 hover:text-primary-700 disabled:opacity-50 flex items-center gap-1 uppercase tracking-tighter"
                  >
                    <Loader2 v-if="verifyingRef === t.reference" class="w-2.5 h-2.5 animate-spin" />
                    <span>Verify</span>
                  </button>
                </div>
              </td>
              <td :class="[
                'px-6 py-3.5 text-[13px] font-black text-right pr-10',
                t.type === 'credit' ? 'text-green-600' : 'text-gray-900'
              ]">
                {{ t.type === 'credit' ? '+' : '-' }}₦{{ (t.amount || 0).toLocaleString() }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Fund Wallet Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showFundModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div class="bg-white rounded-3xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200 shadow-2xl">
            <div class="bg-gray-900 p-6 text-white relative overflow-hidden">
              <div class="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
              <div class="flex items-center justify-between mb-1">
                <h3 class="text-xl font-black tracking-tight">Fund Wallet</h3>
                <button @click="showFundModal = false" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
                  <X class="w-4 h-4" />
                </button>
              </div>
              <p class="text-[9px] font-bold text-white/40 uppercase tracking-widest">Instant Paystack Top-up</p>
            </div>
            <form @submit.prevent="handleFundWallet" class="p-6 space-y-6">
              <div class="space-y-4">
                <AnimatedInput 
                  label="Funding Amount (₦)" 
                  v-model="fundAmount" 
                  type="number" 
                  placeholder="Enter amount"
                  required 
                  class="scale-95 origin-left"
                />
                <div class="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex gap-3 items-start">
                  <Info class="w-4 h-4 text-blue-600 shrink-0 mt-0.5 opacity-60" />
                  <p class="text-[10px] text-blue-800 font-medium leading-relaxed opacity-80">
                    Processed securely via Paystack. Your balance will reflect immediately upon success.
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-3 pt-2">
                <button type="button" @click="showFundModal = false" class="flex-1 py-3 rounded-xl border border-gray-100 text-[10px] font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">Cancel</button>
                <button type="submit" :disabled="fundLoading || !fundAmount" class="flex-[2] py-3 rounded-xl bg-black text-white text-[10px] font-black hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-widest">
                  <Loader2 v-if="fundLoading" class="animate-spin w-4 h-4" />
                  <template v-else>Pay Now</template>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Withdraw Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showWithdrawModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div class="bg-white rounded-3xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200 shadow-2xl">
            <div class="bg-gray-900 p-6 text-white relative overflow-hidden">
              <div class="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
              <div class="flex items-center justify-between mb-1">
                <h3 class="text-xl font-black tracking-tight">Initiate Payout</h3>
                <button @click="showWithdrawModal = false" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
                  <X class="w-4 h-4" />
                </button>
              </div>
              <p class="text-[9px] font-bold text-white/40 uppercase tracking-widest">Reserve: ₦{{ (summary.availableEarnings || 0).toLocaleString() }}</p>
            </div>
            <form @submit.prevent="handleWithdraw" class="p-6 space-y-6">
              <AnimatedInput 
                label="Withdrawal Amount (₦)" 
                v-model="withdrawAmount" 
                type="number" 
                placeholder="0.00"
                required 
                class="scale-95 origin-left"
              />
              <div class="space-y-4 border-t border-gray-50 pt-4">
                <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest opacity-60">Verified Destination</p>
                <div class="grid grid-cols-1 gap-3">
                  <div class="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p class="text-[8px] font-black text-gray-400 uppercase mb-1">Target Bank</p>
                    <p class="text-[11px] font-bold text-gray-900">{{ user?.bankName || 'Not Set' }}</p>
                  </div>
                  <div class="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p class="text-[8px] font-black text-gray-400 uppercase mb-1">Account Info</p>
                    <p class="text-[11px] font-bold text-gray-900">{{ user?.bankAccountNumber || 'Not Set' }}</p>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-3 pt-2">
                <button type="button" @click="showWithdrawModal = false" class="flex-1 py-3 rounded-xl border border-gray-100 text-[10px] font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">Abort</button>
                <button type="submit" :disabled="withdrawLoading || !withdrawAmount" class="flex-[2] py-3 rounded-xl bg-black text-white text-[10px] font-black hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-widest">
                  <Loader2 v-if="withdrawLoading" class="animate-spin w-4 h-4" />
                  <template v-else>Confirm Payout</template>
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
        <div v-if="showBankModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div class="bg-white rounded-3xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200 shadow-2xl">
            <div class="p-6 border-b border-gray-50 bg-gray-50/30">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-gray-100 shadow-sm">
                    <Landmark class="w-4 h-4 text-gray-400" />
                  </div>
                  <h3 class="text-base font-black text-gray-900 tracking-tight leading-none">Settlement Method</h3>
                </div>
                <button @click="showBankModal = false" class="w-8 h-8 rounded-lg bg-white border border-gray-100 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-all text-gray-400">
                  <X class="w-4 h-4" />
                </button>
              </div>
            </div>
            <form @submit.prevent="handleBankUpdate" class="p-6 space-y-5">
              <div class="space-y-1.5">
                <label class="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Bank Institution</label>
                <select 
                  v-model="bankForm.bankCode" 
                  @change="onBankChange"
                  class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-black focus:bg-white transition-all outline-none text-[11px] font-bold appearance-none shadow-sm"
                  required
                >
                  <option value="" disabled>Select institution</option>
                  <option v-for="bank in banks" :key="bank.code" :value="bank.code">
                    {{ bank.name }}
                  </option>
                </select>
              </div>
              <div class="relative">
                <AnimatedInput 
                  label="Account Number" 
                  v-model="bankForm.bankAccountNumber" 
                  placeholder="0000000000" 
                  required 
                  maxlength="10"
                  class="scale-95 origin-left"
                />
                <div v-if="resolvingAccount" class="absolute right-4 top-1/2 -translate-y-1/2 mt-1">
                  <Loader2 class="w-3.5 h-3.5 animate-spin text-gray-400" />
                </div>
              </div>

              <div class="space-y-1.5">
                <label class="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Account Name</label>
                <div class="relative">
                  <input 
                    v-model="bankForm.bankAccountName" 
                    placeholder="Auto-resolved" 
                    class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-black focus:bg-white transition-all outline-none text-[11px] font-bold disabled:opacity-50 shadow-sm"
                    :disabled="resolvingAccount"
                    readonly
                  />
                  <div v-if="bankForm.bankAccountName && !resolvingAccount" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-green-500">
                    <CheckCircle class="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-3 pt-2">
                <button type="button" @click="showBankModal = false" class="flex-1 py-3 rounded-xl border border-gray-100 text-[10px] font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">Cancel</button>
                <button type="submit" :disabled="bankLoading" class="flex-[2] py-3 rounded-xl bg-black text-white text-[10px] font-black hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-widest">
                  <Loader2 v-if="bankLoading" class="animate-spin w-4 h-4" />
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
        <div v-if="showDetailsModal && selectedWithdrawal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div class="bg-white rounded-3xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-200 shadow-2xl">
            <div class="p-6 border-b border-gray-50 bg-gray-50/50">
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-black text-gray-900 tracking-tight leading-none">Transaction Log</h3>
                <button @click="showDetailsModal = false" class="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all">
                  <X class="w-4 h-4" />
                </button>
              </div>
            </div>
            <div class="p-6 space-y-6">
              <div class="text-center py-5 bg-black rounded-2xl text-white relative overflow-hidden">
                <div class="absolute inset-0 opacity-10 bg-white/5"></div>
                <p class="text-[10px] text-white/40 font-black mb-1 uppercase tracking-widest">Disbursement Value</p>
                <h2 class="text-3xl font-black">₦{{ (selectedWithdrawal.amount || 0).toLocaleString() }}</h2>
                <div class="mt-3 flex justify-center">
                  <StatusBadge :status="selectedWithdrawal.status" class="scale-90" />
                </div>
              </div>

              <div class="space-y-3.5 bg-gray-50/50 rounded-2xl p-5 border border-gray-100">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-wide">Ref</span>
                  <span class="text-[11px] font-black font-mono text-gray-900">#{{ selectedWithdrawal._id.slice(-8) }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-wide">Initiated</span>
                  <span class="text-[11px] font-black text-gray-900 tracking-tight uppercase">{{ formatDate(selectedWithdrawal.createdAt) }}</span>
                </div>
                <div v-if="selectedWithdrawal.processedAt" class="flex items-center justify-between">
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-wide">Settled</span>
                  <span class="text-[11px] font-black text-gray-900 tracking-tight uppercase">{{ formatDate(selectedWithdrawal.processedAt) }}</span>
                </div>
                <div class="w-full h-px bg-gray-100 my-1"></div>
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-wide">Bank</span>
                  <span class="text-[11px] font-black text-gray-900 leading-none truncate max-w-[120px]">{{ selectedWithdrawal.bankName || '—' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-wide">Account</span>
                  <span class="text-[11px] font-black text-gray-900">{{ selectedWithdrawal.bankAccountNumber || '—' }}</span>
                </div>
                <div v-if="selectedWithdrawal.adminNote" class="pt-3 border-t border-gray-100">
                  <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">Audit Memo</span>
                  <span class="text-[10px] font-medium text-gray-600 leading-relaxed italic">"{{ selectedWithdrawal.adminNote }}"</span>
                </div>
              </div>

              <button @click="downloadReceipt(selectedWithdrawal)" class="w-full py-3 rounded-xl border border-gray-100 text-[10px] font-black text-gray-600 hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
                <Download class="w-3.5 h-3.5" />
                Export Receipt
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
import { ArrowUpRight, ArrowDownLeft, Plus, Pencil, Landmark, AlertTriangle, Info, Eye, Download, X, Loader2, Receipt, Wallet, DollarSign, Store } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { useFetchWithdrawals } from '@/composables/modules/withdrawals/useFetchWithdrawals'
import { useFetchEarningsSummary } from '@/composables/modules/withdrawals/useFetchEarningsSummary'
import { useCreateWithdrawal } from '@/composables/modules/withdrawals/useCreateWithdrawal'
import { useUpdateBankDetails } from '@/composables/modules/withdrawals/useUpdateBankDetails'
import { useFetchBanks } from '@/composables/modules/payments/useFetchBanks'
import { useWallet } from '@/composables/modules/wallets/useWallet'
import { useFetchUser } from '@/composables/modules/auth/useFetchUser'
import { useUser } from '@/composables/modules/auth/user'
import { useConfirmDialog } from '@/composables/core/useConfirmDialog'
import { useCustomToast } from '@/composables/core/useCustomToast'

const { user } = useUser()
const config = useRuntimeConfig()
const { fetchUser } = useFetchUser()
const { withdrawals, loading: withdrawalsLoading, fetchWithdrawals } = useFetchWithdrawals()
const { summary, loading: summaryLoading, fetchSummary } = useFetchEarningsSummary()
const { createWithdrawal, loading: withdrawLoading } = useCreateWithdrawal()
const { updateBankDetails, loading: bankLoading } = useUpdateBankDetails()
const { banks, fetchBanks, resolveAccount } = useFetchBanks()
const { wallet, transactions, loading: walletLoading, transactionLoading, fetchWallet, fetchTransactions, initializeFunding, syncEarnings, verifyPayment } = useWallet()
const { showToast } = useCustomToast()
const { confirm } = useConfirmDialog()

const resolvingAccount = ref(false)

const verifyingRef = ref('')

const handleVerifyPayment = async (reference: string) => {
  verifyingRef.value = reference
  try {
    const res = await verifyPayment(reference)
    if (res && res.status === 'success') {
      showToast({ title: 'Payment Verified', message: 'Your wallet has been credited.', toastType: 'success' })
    } else {
      showToast({ title: 'Still Pending', message: 'No successful payment found for this reference.', toastType: 'info' })
    }
  } catch (error) {
    showToast({ title: 'Verification Error', message: 'Failed to verify payment with Paystack.', toastType: 'error' })
  } finally {
    verifyingRef.value = ''
  }
}

const showWithdrawModal = ref(false)
const showFundModal = ref(false)
const fundAmount = ref('')
const fundLoading = ref(false)
const showBankModal = ref(false)
const showDetailsModal = ref(false)
const selectedWithdrawal = ref<any>(null)
const withdrawAmount = ref('')

const handleFundWallet = async () => {
  if (!fundAmount.value || Number(fundAmount.value) < 100) {
    showToast({ title: 'Invalid Amount', message: 'Minimum funding amount is ₦100', toastType: 'warning' })
    return
  }

  fundLoading.value = true
  try {
    const callbackUrl = `${window.location.origin}/dashboard/payouts`
    const res = await initializeFunding(Number(fundAmount.value), callbackUrl)
    
    if (res && res.checkoutUrl) {
      showToast({ title: 'Redirecting...', message: 'Opening secure payment gateway', toastType: 'info' })
      window.location.href = res.checkoutUrl
    } else {
      throw new Error('No checkout URL returned')
    }
  } catch (error) {
    showToast({ title: 'Error', message: 'Failed to initialize payment gateway', toastType: 'error' })
  } finally {
    fundLoading.value = false
  }
}

const withdrawBank = reactive({
  bankName: '',
  bankAccountNumber: '',
  bankAccountName: '',
  bankCode: '',
})

const bankForm = reactive({
  bankName: '',
  bankAccountNumber: '',
  bankAccountName: '',
  bankCode: '',
})

const onBankChange = (e: any) => {
  const bank = banks.value.find(b => b.code === bankForm.bankCode)
  if (bank) bankForm.bankName = bank.name
  if (bankForm.bankAccountNumber.length === 10) {
    handleResolveAccount()
  }
}

const handleResolveAccount = async () => {
  if (!bankForm.bankAccountNumber || bankForm.bankAccountNumber.length !== 10 || !bankForm.bankCode) return

  resolvingAccount.value = true
  bankForm.bankAccountName = ''
  try {
    const data = await resolveAccount(bankForm.bankAccountNumber, bankForm.bankCode)
    bankForm.bankAccountName = data.account_name
    showToast({ title: 'Account Verified', message: `Confirmed: ${data.account_name}`, toastType: 'success' })
  } catch (error) {
    showToast({ title: 'Resolution Failed', message: 'Could not verify account details. Please check the number and bank.', toastType: 'error' })
  } finally {
    resolvingAccount.value = false
  }
}

watch(() => bankForm.bankAccountNumber, (val) => {
  if (val && val.length === 10 && bankForm.bankCode) {
    handleResolveAccount()
  }
})

const openWithdrawModal = () => {
  withdrawAmount.value = ''
  withdrawBank.bankName = user.value?.bankName || ''
  withdrawBank.bankAccountNumber = user.value?.bankAccountNumber || ''
  withdrawBank.bankAccountName = user.value?.bankAccountName || ''
  withdrawBank.bankCode = user.value?.bankCode || ''
  showWithdrawModal.value = true
}

const openBankModal = () => {
  bankForm.bankName = user.value?.bankName || ''
  bankForm.bankAccountNumber = user.value?.bankAccountNumber || ''
  bankForm.bankAccountName = user.value?.bankAccountName || ''
  bankForm.bankCode = user.value?.bankCode || ''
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
    bankCode: withdrawBank.bankCode || undefined,
  })

  if (result) {
    showWithdrawModal.value = false
    fetchWithdrawals()
    fetchSummary()
    showToast({ title: 'Request Logged', message: 'Withdrawal sequence initialized. Audit pending.', toastType: 'success' })
  }
}

const handleBankUpdate = async () => {
  if (!bankForm.bankName || !bankForm.bankAccountNumber || !bankForm.bankAccountName || !bankForm.bankCode) {
    showToast({ title: 'Missing Data', message: 'All settlement parameters are mandatory.', toastType: 'warning' })
    return
  }

  const result = await updateBankDetails({
    bankName: bankForm.bankName,
    bankAccountNumber: bankForm.bankAccountNumber,
    bankAccountName: bankForm.bankAccountName,
    bankCode: bankForm.bankCode,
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
    fetchBanks(),
    fetchWallet(),
    fetchTransactions(),
    syncEarnings()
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
