<template>
  <div class="flex flex-col items-center justify-center p-16 text-center bg-white rounded-3xl border border-gray-100">
    <div class="w-20 h-20 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center mb-8 border border-gray-100">
      <component :is="iconComponent" class="w-10 h-10" />
    </div>
    <h3 class="text-2xl font-black text-gray-900 tracking-tight">{{ title }}</h3>
    <p class="text-gray-500 mt-2 max-w-sm font-medium leading-relaxed">{{ description }}</p>
    <div class="mt-8">
      <slot name="action"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as Icons from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps<{
  icon: string;
  title: string;
  description: string;
}>();

const iconComponent = computed(() => {
  return Icons[props.icon as keyof typeof Icons] || Icons.Package
})
</script>
