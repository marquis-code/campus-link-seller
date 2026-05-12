<template>
  <div class="max-w-5xl mx-auto pb-20">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
          <UserCircle class="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 class="text-xl font-black text-gray-900">Account Settings</h1>
          <p class="text-sm text-gray-500 mt-1 font-medium">Manage your identity and security across CampusLink.</p>
        </div>
      </div>
      <div class="flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl border border-gray-100">
        <div class="w-2 h-2 rounded-full" :class="user?.isActive ? 'bg-green-500' : 'bg-red-500'"></div>
        <span class="text-[10px] font-black text-gray-400 tracking-widest">{{ user?.isActive ? 'Active' : 'Inactive' }}</span>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <!-- Left Column: Identity & Security -->
      <div class="lg:col-span-4 space-y-8">
        <!-- Profile Card -->
        <div class="bg-white rounded-3xl border border-gray-200 overflow-hidden group">
          <div class="h-28 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative">
            <div class="absolute inset-0 opacity-20 bg-white/10"></div>
          </div>
          <div class="px-8 pb-8 -mt-12 text-center relative z-10">
            <div class="relative w-24 h-24 rounded-3xl bg-white p-1 border border-gray-100 mx-auto overflow-hidden cursor-pointer hover:scale-105 transition-transform" @click="$refs.fileInput.click()">
              <img 
                :src="user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Seller'}`" 
                class="w-full h-full object-cover rounded-2xl"
              />
              <div class="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                <Loader2 v-if="uploadingAvatar" class="animate-spin text-white w-6 h-6" />
                <Camera v-else class="text-white w-6 h-6" />
              </div>
              <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleAvatarUpload" />
            </div>
            <h3 class="text-xl font-black text-gray-900 mt-4 tracking-tight">{{ user?.name }}</h3>
            <div class="flex items-center justify-center gap-2 mt-1">
              <span class="text-[10px] font-bold text-gray-400 px-2 py-0.5 border border-gray-100 rounded-lg bg-gray-50">Verified Merchant</span>
            </div>

            <div class="mt-8 pt-6 border-t border-gray-50 grid grid-cols-2 gap-4">
              <div class="text-center p-3 rounded-2xl bg-gray-50/50">
                <p class="text-[10px] text-gray-400 font-bold">Since</p>
                <p class="text-sm font-black text-gray-900 mt-1">{{ formatDate(user?.createdAt) }}</p>
              </div>
              <div class="text-center p-3 rounded-2xl bg-gray-50/50">
                <p class="text-[10px] text-gray-400 font-bold">Campus</p>
                <p class="text-sm font-black text-gray-900 mt-1 truncate">{{ user?.campus?.name || 'N/A' }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Security Quick Actions -->
        <div class="bg-white rounded-3xl border border-gray-200 p-8 space-y-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
              <ShieldCheck class="w-5 h-5 text-gray-600" />
            </div>
            <h4 class="text-sm font-bold text-gray-900">Security</h4>
          </div>
          
          <p class="text-xs text-gray-500 leading-relaxed font-medium">
            Maintain account safety by periodically refreshing your access credentials.
          </p>

          <button @click="showPasswordModal = true" class="w-full py-4 rounded-2xl border border-gray-100 text-[10px] font-black text-gray-400 hover:bg-black hover:text-white transition-all tracking-widest">
            Update Security Credentials
          </button>
        </div>
      </div>

      <!-- Right Column: Account Details Form -->
      <div class="lg:col-span-8">
        <form @submit.prevent="handleProfileUpdate" class="bg-white rounded-[2rem] border border-gray-200 p-8 lg:p-10 space-y-10 h-full flex flex-col">
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <UserCog class="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-900 tracking-tight">Personal & Store Details</h3>
                <p class="text-[11px] text-gray-400 font-bold mt-1">Global Information</p>
              </div>
            </div>
            <button type="submit" :disabled="updatingProfile" class="hidden sm:flex items-center gap-2 px-6 py-3 rounded-2xl bg-black text-white text-xs font-bold hover:bg-gray-800 transition-all disabled:opacity-50">
              <Loader2 v-if="updatingProfile" class="animate-spin w-4 h-4" />
              <Save v-else class="w-4 h-4" />
              Save Changes
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
            <div class="space-y-8">
              <AnimatedInput 
                label="Store Representative Name"
                v-model="profileForm.name"
                required
              />
              <div class="relative">
                <AnimatedInput 
                  label="Registered Email Address"
                  :model-value="user?.email"
                  disabled
                />
                <Lock class="absolute right-3 top-10 w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div class="space-y-8">
              <AnimatedInput 
                label="Contact Phone Number"
                v-model="profileForm.phone"
                required
              />
              <div class="relative">
                <AnimatedInput 
                  label="Assigned Campus"
                  :model-value="user?.campus?.name"
                  disabled
                />
                <Lock class="absolute right-3 top-10 w-4 h-4 text-gray-300" />
              </div>
            </div>
          </div>

          <div class="pt-10 border-t border-gray-50 flex flex-col lg:flex-row items-center justify-between gap-6 mt-auto">
            <div class="flex items-center gap-3 text-gray-400 p-4 bg-gray-50 rounded-2xl border border-gray-100 max-w-lg">
              <AlertCircle class="w-5 h-5 text-amber-500 shrink-0" />
              <span class="text-[10px] font-bold">Email and Campus associations are fixed. Please contact support for administrative transfers.</span>
            </div>
            
            <div class="flex items-center gap-4 w-full lg:w-auto">
              <button @click="logout" type="button" class="flex-1 lg:flex-none flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-red-100 bg-red-50 text-red-600 text-xs font-bold hover:bg-red-100 transition-all">
                <LogOut class="w-4 h-4" />
                Sign Out
              </button>
              <button type="submit" :disabled="updatingProfile" class="flex-[2] lg:hidden flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-black text-white text-xs font-black hover:bg-gray-800 transition-all disabled:opacity-50">
                <Loader2 v-if="updatingProfile" class="animate-spin w-4 h-4" />
                <Save v-else class="w-4 h-4" />
                Commit Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Change Password Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showPasswordModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" @click="showPasswordModal = false">
          <Transition name="scale">
            <div v-if="showPasswordModal" class="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden border border-gray-200" @click.stop>
              <div class="p-8 lg:p-10 space-y-8">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                      <Lock class="w-5 h-5 text-gray-600" />
                    </div>
                    <h3 class="text-xl font-black text-gray-900 tracking-tight">Update Password</h3>
                  </div>
                  <button @click="showPasswordModal = false" class="w-10 h-10 rounded-xl hover:bg-gray-50 flex items-center justify-center text-gray-400 transition-colors">
                    <X class="w-5 h-5" />
                  </button>
                </div>

                <p class="text-sm text-gray-500 leading-relaxed font-medium">
                  Ensure your account remains secure by choosing a strong, unique password.
                </p>

                <form @submit.prevent="handlePasswordChange" class="space-y-6">
                  <AnimatedInput 
                    label="Current Password"
                    v-model="passwordForm.oldPassword"
                    type="password"
                    required
                  />
                  <AnimatedInput 
                    label="New Password"
                    v-model="passwordForm.newPassword"
                    type="password"
                    required
                  />
                  <AnimatedInput 
                    label="Confirm New Password"
                    v-model="passwordForm.confirmPassword"
                    type="password"
                    required
                  />
                  
                  <div class="grid grid-cols-2 gap-4 pt-4">
                    <button type="button" @click="showPasswordModal = false" class="py-4 rounded-2xl border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all">
                      Cancel
                    </button>
                    <button type="submit" :disabled="changingPassword" class="py-4 rounded-2xl bg-black text-white text-xs font-bold hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                      <Loader2 v-if="changingPassword" class="animate-spin w-4 h-4" />
                      <template v-else>Confirm Update</template>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { UserCircle, UserCog, ShieldCheck, Save, LogOut, Camera, Loader2, Lock, AlertCircle, X } from 'lucide-vue-next'
import AnimatedInput from '@/components/ui/AnimatedInput.vue'
import { useUser } from '@/composables/modules/auth/user'
import { useConfirmDialog } from '@/composables/core/useConfirmDialog'
import { useUpdateProfile } from '@/composables/modules/auth/useUpdateProfile'
import { useChangePassword } from '@/composables/modules/auth/useChangePassword'
import { useUploadImage } from '@/composables/modules/products/useUploadImage'
import { useCustomToast } from '@/composables/core/useCustomToast'

const { user, logOut } = useUser()
const { confirm } = useConfirmDialog()
const { updateProfile, loading: updatingProfile } = useUpdateProfile()
const { changePassword, loading: changingPassword } = useChangePassword()
const { uploadAvatar, loading: uploadingAvatar } = useUploadImage()
const { showToast } = useCustomToast()

const showPasswordModal = ref(false)

const profileForm = reactive({
  name: user.value?.name || '',
  phone: user.value?.phone || ''
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const fileInput = ref(null)

const formatDate = (date: string) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric'
  })
}

const logout = async () => {
  const isConfirmed = await confirm({
    title: 'Confirm Sign Out',
    message: 'Are you sure you want to end your session? You will need to re-authenticate to manage your store.',
    confirmText: 'Yes, Sign Out',
    cancelText: 'Stay Logged In',
    variant: 'danger'
  })
  if (isConfirmed) {
    logOut()
  }
}

const handleProfileUpdate = async () => {
  if (!profileForm.name) {
    showToast({ title: 'Validation Error', message: 'Legal name is required for account verification.', toastType: 'warning' })
    return
  }
  const result = await updateProfile({ name: profileForm.name, phone: profileForm.phone })
  if (result) {
    showToast({ title: 'Success', message: 'Profile details synchronized successfully.', toastType: 'success' })
  }
}

const handlePasswordChange = async () => {
  if (!passwordForm.oldPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
    showToast({ title: 'Missing Fields', message: 'Please complete all password fields to proceed.', toastType: 'warning' })
    return
  }
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    showToast({ title: 'Mismatch', message: 'The new passwords provided do not match.', toastType: 'error' })
    return
  }
  const success = await changePassword({ 
    currentPassword: passwordForm.oldPassword, 
    newPassword: passwordForm.newPassword 
  })
  if (success) {
    showPasswordModal.value = false
    logOut() // Force re-login after password change
  }
}

const handleAvatarUpload = async (event: any) => {
  const file = event.target.files[0]
  if (!file) return
  
  const data = await uploadAvatar(file)
  if (data?.url) {
    await updateProfile({ avatar: data.url })
    showToast({ title: 'Avatar Updated', message: 'Your profile picture has been updated.', toastType: 'success' })
  }
  if (event.target) event.target.value = ''
}

definePageMeta({ layout: 'default' })
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}
</style>
