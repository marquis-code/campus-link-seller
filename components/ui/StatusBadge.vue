<template>
  <span 
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
    :class="badgeClasses"
  >
    {{ displayLabel }}
  </span>
</template>

<script setup>
const props = defineProps({
  status: { type: String, required: true }
})

const badgeClasses = computed(() => {
  const s = props.status?.toLowerCase()
  switch (s) {
    case 'active':
    case 'confirmed':
    case 'completed':
      return 'bg-green-50 text-green-700 border-green-100'
    case 'pending':
    case 'processing':
      return 'bg-amber-50 text-amber-700 border-amber-100'
    case 'cancelled':
    case 'rejected':
    case 'inactive':
      return 'bg-red-50 text-red-700 border-red-100'
    default:
      return 'bg-gray-50 text-gray-700 border-gray-100'
  }
})

const displayLabel = computed(() => {
  const s = props.status
  if (!s) return 'Unknown'
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
})
</script>
