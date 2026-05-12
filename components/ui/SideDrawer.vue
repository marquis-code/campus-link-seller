<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 overflow-hidden">
      <!-- Backdrop -->
      <Transition
        enter-active-class="transition-opacity duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-300 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div 
          v-if="isOpen" 
          class="absolute inset-0 bg-black/60 backdrop-blur-sm" 
          @click="close"
        ></div>
      </Transition>

      <!-- Panel -->
      <div class="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <Transition
          enter-active-class="transform transition duration-500 ease-in-out sm:duration-700"
          enter-from-class="translate-x-full"
          enter-to-class="translate-x-0"
          leave-active-class="transform transition duration-500 ease-in-out sm:duration-700"
          leave-from-class="translate-x-0"
          leave-to-class="translate-x-full"
        >
          <div v-if="isOpen" class="w-screen" :class="maxWidthClass">
            <div class="flex h-full flex-col overflow-y-auto bg-white shadow-2xl border-l border-gray-100 no-scrollbar">
              <!-- Header -->
              <div class="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-6 py-4 border-b border-gray-50 flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div v-if="icon" class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                    <component :is="icon" class="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h2 class="text-base font-black text-gray-900 tracking-tight leading-none">{{ title }}</h2>
                    <p v-if="subtitle" class="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider opacity-60">{{ subtitle }}</p>
                  </div>
                </div>
                <button 
                  @click="close"
                  class="w-8 h-8 rounded-lg bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all flex items-center justify-center"
                >
                  <X class="w-4 h-4" />
                </button>
              </div>

              <!-- Content -->
              <div class="flex-1 p-6">
                <slot />
              </div>

              <!-- Footer -->
              <div v-if="$slots.footer" class="sticky bottom-0 z-10 bg-white/80 backdrop-blur-md px-6 py-4 border-t border-gray-50">
                <slot name="footer" />
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  icon: { type: [Object, Function], default: null },
  size: { type: String, default: 'md' }
})

const emit = defineEmits(['close'])

const close = () => emit('close')

const maxWidthClass = computed(() => {
  switch (props.size) {
    case 'sm': return 'max-w-sm'
    case 'md': return 'max-w-md'
    case 'lg': return 'max-w-xl'
    case 'xl': return 'max-w-2xl'
    case 'full': return 'max-w-full'
    default: return 'max-w-md'
  }
})

// Prevent body scroll when open
watch(() => props.isOpen, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
