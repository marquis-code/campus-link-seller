<template>
  <div class="w-full">
    <!-- Loading -->
    <div v-if="loading" class="p-8">
      <div class="space-y-4">
        <div v-for="i in 4" :key="i" class="flex items-center gap-4 animate-pulse">
          <div class="h-4 bg-gray-100 rounded w-1/4"></div>
          <div class="h-4 bg-gray-100 rounded w-1/3"></div>
          <div class="h-4 bg-gray-100 rounded w-1/5"></div>
          <div class="h-4 bg-gray-100 rounded w-1/6"></div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!data || data.length === 0" class="py-16 text-center">
      <div class="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-4 border border-gray-100">
        <Icon name="Search" class="w-8 h-8 text-gray-300" />
      </div>
      <h4 class="text-base font-semibold text-gray-900 mb-1">{{ emptyTitle || 'No data found' }}</h4>
      <p class="text-sm text-gray-500 max-w-xs mx-auto">{{ emptyDescription || 'There is nothing to show here yet.' }}</p>
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto">
      <table class="w-full text-left">
        <thead>
          <tr class="border-b border-gray-100">
            <th 
              v-for="col in columns" 
              :key="col.key" 
              class="text-xs font-medium text-gray-500 whitespace-nowrap"
              :class="[col.class, compact ? 'px-4 py-2' : 'px-6 py-3']"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr 
            v-for="(item, idx) in data" 
            :key="idx" 
            class="hover:bg-gray-50 transition-colors"
          >
            <td 
              v-for="col in columns" 
              :key="col.key" 
              class="text-sm whitespace-nowrap"
              :class="[col.class, compact ? 'px-4 py-2.5' : 'px-6 py-4']"
            >
              <slot :name="col.key" :item="item">
                <span class="text-gray-700">{{ item[col.key] }}</span>
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  columns: { type: Array, default: () => [] },
  data: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  emptyTitle: { type: String, default: '' },
  emptyDescription: { type: String, default: '' },
  compact: { type: Boolean, default: false },
})
</script>
